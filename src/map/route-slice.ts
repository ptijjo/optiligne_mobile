/** Découpe visuelle d’un LineString lon/lat par progression 0–1 (frac API). */

export type LonLat = [number, number];

function clamp01(v: number): number {
  if (!Number.isFinite(v)) {
    return 0;
  }
  return Math.min(1, Math.max(0, v));
}

/** Distance approximative en mètres (équateur) pour cumuler le shape. */
function distM(a: LonLat, b: LonLat): number {
  const latMid = ((a[1] + b[1]) / 2) * (Math.PI / 180);
  const dx = (b[0] - a[0]) * Math.cos(latMid) * 111_320;
  const dy = (b[1] - a[1]) * 110_540;
  return Math.hypot(dx, dy);
}

type Cumul = { lengths: number[]; total: number };

function cumulative(coords: LonLat[]): Cumul {
  const lengths = [0];
  let total = 0;
  for (let i = 1; i < coords.length; i += 1) {
    total += distM(coords[i - 1], coords[i]);
    lengths.push(total);
  }
  return { lengths, total };
}

function lerpLonLat(a: LonLat, b: LonLat, t: number): LonLat {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}

/** Point sur le tracé à la fraction `frac` (0 = début, 1 = fin). */
export function pointAtFrac(coords: LonLat[], frac: number): LonLat | null {
  if (coords.length === 0) {
    return null;
  }
  if (coords.length === 1) {
    return coords[0];
  }
  const f = clamp01(frac);
  const { lengths, total } = cumulative(coords);
  if (total <= 0) {
    return coords[0];
  }
  const target = f * total;
  for (let i = 1; i < lengths.length; i += 1) {
    if (target <= lengths[i]) {
      const seg = lengths[i] - lengths[i - 1];
      const t = seg > 0 ? (target - lengths[i - 1]) / seg : 0;
      return lerpLonLat(coords[i - 1], coords[i], t);
    }
  }
  return coords[coords.length - 1];
}

/**
 * Sous-tracé entre fromFrac et toFrac (inclus).
 * Sert au tronçon bleu « vers le prochain arrêt ».
 */
export function sliceLineByFrac(coords: LonLat[], fromFrac: number, toFrac: number): LonLat[] {
  if (coords.length < 2) {
    return coords.slice();
  }
  let from = clamp01(fromFrac);
  let to = clamp01(toFrac);
  if (to < from) {
    const tmp = from;
    from = to;
    to = tmp;
  }
  if (to - from < 1e-6) {
    const p = pointAtFrac(coords, from);
    return p ? [p, p] : [];
  }

  const { lengths, total } = cumulative(coords);
  if (total <= 0) {
    return coords.slice();
  }

  const startD = from * total;
  const endD = to * total;
  const out: LonLat[] = [];

  const startPt = pointAtFrac(coords, from);
  if (startPt) {
    out.push(startPt);
  }

  for (let i = 1; i < coords.length - 1; i += 1) {
    if (lengths[i] > startD && lengths[i] < endD) {
      out.push(coords[i]);
    }
  }

  const endPt = pointAtFrac(coords, to);
  if (endPt) {
    const last = out[out.length - 1];
    if (!last || last[0] !== endPt[0] || last[1] !== endPt[1]) {
      out.push(endPt);
    }
  }

  return out.length >= 2 ? out : startPt && endPt ? [startPt, endPt] : coords.slice();
}

/** Frac d’arrêt : valeur API ou estimation linéaire par index. */
export function stopFracAt(
  frac: number | undefined,
  index: number,
  stopCount: number,
): number {
  if (typeof frac === 'number' && Number.isFinite(frac)) {
    return clamp01(frac);
  }
  if (stopCount <= 1) {
    return 1;
  }
  return clamp01(index / (stopCount - 1));
}

/**
 * Bornes du chemin entre l’arrêt précédent et le prochain (tronçon bleu).
 * `nextIndex` = index du prochain arrêt dans la liste ordonnée.
 */
export function legFracsBetweenStops(
  stopCount: number,
  nextIndex: number,
  getFrac: (index: number) => number | undefined,
): { from: number; to: number } {
  if (stopCount <= 0 || nextIndex < 0) {
    return { from: 0, to: 1 };
  }
  const capped = Math.min(nextIndex, stopCount - 1);
  const to = stopFracAt(getFrac(capped), capped, stopCount);
  if (capped <= 0) {
    return { from: 0, to };
  }
  const prev = capped - 1;
  const from = stopFracAt(getFrac(prev), prev, stopCount);
  return from <= to ? { from, to } : { from: to, to: from };
}
