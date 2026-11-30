import { formatDeparture } from '@/lib/format-departure';
import { colors, fonts, radius, spacing } from '@/theme';
import { AppText } from '@/ui/AppText';
import { StyleSheet, View } from 'react-native';

type NextStopCardProps = {
  name: string;
  arrivalSec: number;
};

/** Carte prochain arrêt — hors Marker (lisible sur Android). */
export function NextStopCard({ name, arrivalSec }: NextStopCardProps) {
  const time = formatDeparture(arrivalSec);
  return (
    <View
      style={styles.card}
      accessibilityLabel={`Prochain arrêt ${name} ${time}`}
      testID="next-stop-card"
    >
      <AppText style={styles.eyebrow}>Prochain arrêt</AppText>
      <View style={styles.row}>
        <AppText style={styles.name} numberOfLines={2}>
          {name}
        </AppText>
        <AppText style={styles.time}>{time}</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: colors.brand,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.xs,
    alignSelf: 'stretch',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  eyebrow: {
    fontFamily: fonts.medium,
    fontSize: 11,
    lineHeight: 14,
    color: colors.muted,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  name: {
    flex: 1,
    fontFamily: fonts.bold,
    fontSize: 16,
    lineHeight: 20,
    color: colors.brand,
  },
  time: {
    fontFamily: fonts.bold,
    fontSize: 18,
    lineHeight: 22,
    color: colors.slate,
    minWidth: 56,
    textAlign: 'right',
  },
});
