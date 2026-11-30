import { formatDeparture } from '@/lib/format-departure';
import { colors } from '@/theme';
import { StyleSheet, View } from 'react-native';

type StopScheduleMarkerProps = {
  name: string;
  arrivalSec: number;
  isNext: boolean;
};

/**
 * Pastille arrêt seule dans le Marker (Android tronque / masque le texte custom).
 * Le nom + horaire du prochain arrêt sont en overlay RN hors Marker.
 */
export function StopScheduleMarker({ name, arrivalSec, isNext }: StopScheduleMarkerProps) {
  const time = formatDeparture(arrivalSec);
  return (
    <View
      collapsable={false}
      style={styles.box}
      accessibilityLabel={`Arrêt ${name} ${time}${isNext ? ' prochain' : ''}`}
    >
      <View style={[styles.dot, isNext ? styles.dotNext : null]} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.white,
    borderWidth: 2.5,
    borderColor: colors.brand,
  },
  dotNext: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 3,
    borderColor: colors.brand,
    backgroundColor: colors.brandTint,
  },
});
