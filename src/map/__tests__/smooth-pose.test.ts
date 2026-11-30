import {
  easeOutProgress,
  headingDeltaDeg,
  lerpHeading,
  lerpPose,
  shouldUpdateFollowCamera,
} from '@/map/smooth-pose';

describe('lerpHeading', () => {
  it('prend le plus court chemin (350 → 10)', () => {
    expect(lerpHeading(350, 10, 0.5)).toBeCloseTo(0, 5);
  });

  it('reste stable à t=0 / t=1', () => {
    expect(lerpHeading(90, 180, 0)).toBe(90);
    expect(lerpHeading(90, 180, 1)).toBe(180);
  });
});

describe('lerpPose', () => {
  it('interpole lat/lon/heading', () => {
    const got = lerpPose(
      { latitude: 49, longitude: 6, heading: 0 },
      { latitude: 50, longitude: 7, heading: 90 },
      0.5,
    );
    expect(got.latitude).toBeCloseTo(49.5);
    expect(got.longitude).toBeCloseTo(6.5);
    expect(got.heading).toBeCloseTo(45);
  });
});

describe('easeOutProgress', () => {
  it('démarre vite et finit à 1', () => {
    expect(easeOutProgress(0, 500)).toBe(0);
    expect(easeOutProgress(500, 500)).toBe(1);
    expect(easeOutProgress(100, 500)).toBeGreaterThan(0.4);
  });
});

describe('shouldUpdateFollowCamera', () => {
  it('met à jour au premier fix et après un virage', () => {
    expect(
      shouldUpdateFollowCamera(null, { lat: 49.1, lon: 6.1, heading: 0 }),
    ).toBe(true);
    expect(
      shouldUpdateFollowCamera(
        { lat: 49.1, lon: 6.1, heading: 10 },
        { lat: 49.1, lon: 6.1, heading: 40 },
      ),
    ).toBe(true);
    expect(
      shouldUpdateFollowCamera(
        { lat: 49.1, lon: 6.1, heading: 10 },
        { lat: 49.1, lon: 6.1, heading: 11 },
      ),
    ).toBe(false);
  });

  it('headingDeltaDeg prend le plus court chemin', () => {
    expect(headingDeltaDeg(350, 10)).toBeCloseTo(20);
  });
});
