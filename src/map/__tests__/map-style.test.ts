import { optiligneMapStyle } from '@/map/map-style';

describe('optiligneMapStyle', () => {
  it('masque les POI et le transit pour laisser le tracé ressortir', () => {
    expect(optiligneMapStyle.length).toBeGreaterThan(5);
    expect(optiligneMapStyle.some((r) => r.featureType === 'poi')).toBe(true);
    expect(optiligneMapStyle.some((r) => r.featureType === 'transit')).toBe(true);
  });
});
