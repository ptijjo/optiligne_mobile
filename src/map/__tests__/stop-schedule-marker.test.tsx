import { StopScheduleMarker } from '@/map/StopScheduleMarker';
import { render } from '@testing-library/react-native';

describe('StopScheduleMarker', () => {
  it('n’affiche plus le texte dans le Marker (pastille seule)', () => {
    const next = render(
      <StopScheduleMarker name="FORBACH - Gare Routiere" arrivalSec={26100} isNext />,
    );
    expect(next.queryByText('FORBACH - Gare Routiere')).toBeNull();
    expect(next.queryByText('07:15')).toBeNull();
    expect(next.getByLabelText('Arrêt FORBACH - Gare Routiere 07:15 prochain')).toBeTruthy();
  });

  it('pastille simple pour les autres arrêts', () => {
    const other = render(
      <StopScheduleMarker name="Stiring" arrivalSec={27000} isNext={false} />,
    );
    expect(other.getByLabelText('Arrêt Stiring 07:30')).toBeTruthy();
  });
});
