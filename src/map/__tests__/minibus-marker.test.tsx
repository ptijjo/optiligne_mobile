import { MinibusMarker, busMarkerRotation } from '@/map/MinibusMarker';
import { render } from '@testing-library/react-native';

describe('MinibusMarker', () => {
  it('affiche le pictogramme bus carte', () => {
    const view = render(<MinibusMarker />);
    expect(view.getByLabelText('Position du bus')).toBeTruthy();
  });

  it('accepte une couleur d’état', () => {
    const view = render(<MinibusMarker color="#E63946" />);
    expect(view.getByLabelText('Position du bus')).toBeTruthy();
  });

  it('peut masquer le cône directionnel', () => {
    const view = render(<MinibusMarker showCone={false} />);
    expect(view.getByLabelText('Position du bus')).toBeTruthy();
  });
});


describe('busMarkerRotation', () => {
  it('suit le cap GPS normalisé', () => {
    expect(busMarkerRotation(0)).toBe(0);
    expect(busMarkerRotation(90)).toBe(90);
    expect(busMarkerRotation(360)).toBe(0);
  });
});
