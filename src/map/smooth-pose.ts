/** Interpolation visuelle GPS → carte (pas de snap métier). */

export type MapPose = {
  latitude: number;
  longitude: number;
  heading: number;
};

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** Plus court chemin angulaire 0–360. */
export function lerpHeading(from: number, to: number, t: number): number {
  const a = ((from % 360) + 360) % 360;
  const b = ((to % 360) + 360) % 360;
  let delta = b - a;
  if (delta > 180) {
    delta -= 360;
  } else if (delta < -180) {
    delta += 360;
  }
  return ((a + delta * t) % 360 + 360) % 360;
}

export function lerpPose(from: MapPose, to: MapPose, t: number): MapPose {
  const clamped = Math.min(1, Math.max(0, t));
  return {
    latitude: lerp(from.latitude, to.latitude, clamped),
    longitude: lerp(from.longitude, to.longitude, clamped),
    heading: lerpHeading(from.heading, to.heading, clamped),
  };
}

/** Ease-out fort (UI) — courbe 0.23, 1, 0.32, 1 approximée. */
export function easeOutProgress(elapsedMs: number, durationMs: number): number {
  if (durationMs <= 0) {
    return 1;
  }
  const x = Math.min(1, Math.max(0, elapsedMs / durationMs));
  return 1 - Math.pow(1 - x, 3);
}

/** Écart angulaire absolu le plus court (0–180). */
export function headingDeltaDeg(from: number, to: number): number {
  const a = ((from % 360) + 360) % 360;
  const b = ((to % 360) + 360) % 360;
  let delta = Math.abs(b - a);
  if (delta > 180) {
    delta = 360 - delta;
  }
  return delta;
}

const MOVE_EPS = 0.00004;
const HEADING_EPS = 2.5;

/** Suivi caméra navigation : recentrer / tourner dès qu’on avance ou qu’on vire. */
export function shouldUpdateFollowCamera(
  prev: { lat: number; lon: number; heading: number } | null,
  next: { lat: number; lon: number; heading: number },
): boolean {
  if (!prev) {
    return true;
  }
  if (Math.abs(prev.lat - next.lat) > MOVE_EPS || Math.abs(prev.lon - next.lon) > MOVE_EPS) {
    return true;
  }
  return headingDeltaDeg(prev.heading, next.heading) > HEADING_EPS;
}
