import {
  legFracsBetweenStops,
  pointAtFrac,
  resolveNextStopIndex,
  sliceLineByFrac,
  stopFracAt,
} from '@/map/route-slice';

const line: [number, number][] = [
  [6.0, 49.0],
  [6.1, 49.0],
  [6.2, 49.0],
];

const fracs = [0, 0.35, 0.7, 1];

const stops = [
  { name: 'Depart', frac: 0 },
  { name: 'Centre', frac: 0.35 },
  { name: 'Lycee Centre', frac: 0.7 },
  { name: 'Terminus', frac: 1 },
];

describe('route-slice', () => {
  it('pointAtFrac aux extrémités', () => {
    expect(pointAtFrac(line, 0)).toEqual([6.0, 49.0]);
    expect(pointAtFrac(line, 1)).toEqual([6.2, 49.0]);
  });

  it('sliceLineByFrac extrait le tronçon milieu', () => {
    const mid = sliceLineByFrac(line, 0.25, 0.75);
    expect(mid.length).toBeGreaterThanOrEqual(2);
    expect(mid[0][0]).toBeGreaterThan(6.0);
    expect(mid[mid.length - 1][0]).toBeLessThan(6.2);
  });

  it('stopFracAt préfère la valeur API', () => {
    expect(stopFracAt(0.4, 0, 3)).toBeCloseTo(0.4);
    expect(stopFracAt(undefined, 1, 3)).toBeCloseTo(0.5);
  });

  it('legFracsBetweenStops = chemin complet entre deux arrêts', () => {
    expect(legFracsBetweenStops(4, 2, (i) => fracs[i])).toEqual({ from: 0.35, to: 0.7 });
    expect(legFracsBetweenStops(4, 0, (i) => fracs[i])).toEqual({ from: 0, to: 0 });
    expect(legFracsBetweenStops(4, 1, (i) => fracs[i])).toEqual({ from: 0, to: 0.35 });
  });

  it('tronçon actif = tout le paté entre deux arrêts (pas seulement la sortie)', () => {
    // Tour de quartier : tout droit puis virage — le bleu doit couvrir tout le tour.
    const block: [number, number][] = [
      [6.0, 49.0],
      [6.02, 49.0],
      [6.02, 49.02],
      [6.0, 49.02],
      [6.0, 49.0],
      [6.04, 49.0],
    ];
    const leg = legFracsBetweenStops(3, 1, () => undefined);
    const active = sliceLineByFrac(block, leg.from, leg.to);
    expect(active.length).toBeGreaterThanOrEqual(3);
    expect(active[0][0]).toBeCloseTo(6.0);
  });

  it('resolveNextStopIndex ignore un soft-match déjà passé (pas le 1er arrêt)', () => {
    // "Centre" matcherait Depart? non — mais "Centre" match soft index 1 ET "Lycee Centre" index 2.
    // À frac 0.5 on doit prendre Lycee Centre (devant), pas le premier soft.
    expect(resolveNextStopIndex(stops, 'Centre', 0.5)).toBe(2);
  });

  it('resolveNextStopIndex infère depuis frac si next_stop absent (réseau coupé)', () => {
    expect(resolveNextStopIndex(stops, '', 0.5)).toBe(2);
    expect(resolveNextStopIndex(stops, undefined, 0.1)).toBe(1);
  });

  it('resolveNextStopIndex ne retombe pas sur tout le tracé en milieu de course', () => {
    const idx = resolveNextStopIndex(stops, 'INCONNU', 0.4);
    const leg = legFracsBetweenStops(stops.length, idx, (i) => stops[i]?.frac);
    expect(leg.from).toBeGreaterThan(0);
    expect(leg.to).toBeLessThan(1);
  });
});
