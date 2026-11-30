import { isSameStopName } from '@/map/stop-match';

describe('isSameStopName', () => {
  it('accepte égalité et inclusion', () => {
    expect(isSameStopName('FORBACH', 'FORBACH')).toBe(true);
    expect(isSameStopName('FORBACH - Gare Routiere', 'FORBACH')).toBe(true);
    expect(isSameStopName('FORBACH', 'FORBACH - Gare Routiere')).toBe(true);
  });

  it('refuse les noms sans rapport', () => {
    expect(isSameStopName('Stiring', 'FORBACH')).toBe(false);
    expect(isSameStopName('', 'FORBACH')).toBe(false);
  });
});
