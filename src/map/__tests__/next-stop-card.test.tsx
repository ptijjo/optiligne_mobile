import { NextStopCard } from '@/map/NextStopCard';
import { render } from '@testing-library/react-native';

describe('NextStopCard', () => {
  it('affiche le nom complet et l’horaire sur la même ligne', () => {
    const view = render(<NextStopCard name="FORBACH - Gare Routiere" arrivalSec={26100} />);
    expect(view.getByText('Prochain arrêt')).toBeTruthy();
    expect(view.getByText('FORBACH - Gare Routiere')).toBeTruthy();
    expect(view.getByText('07:15')).toBeTruthy();
    expect(view.getByTestId('next-stop-card')).toBeTruthy();
  });
});
