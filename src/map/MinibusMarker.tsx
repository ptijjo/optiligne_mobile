import { BUS_MARKER_SIZE } from '@/map/bus-asset';
import { headingRotation } from '@/map/pointer';
import { colors } from '@/theme';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

type MinibusMarkerProps = {
  /** Couleur carrosserie (état guidage). */
  color?: string;
};

/**
 * Bus de face stylisé (pictogramme seul), cap = haut du SVG.
 * Contour blanc + ombre douce pour ressortir sur la carte épurée.
 */
export function MinibusMarker({ color = colors.brand }: MinibusMarkerProps) {
  const s = BUS_MARKER_SIZE;
  return (
    <View collapsable={false} style={styles.wrap} accessibilityLabel="Position du bus">
      <Svg width={s} height={s} viewBox="0 0 48 48">
        {/* Soft shadow */}
        <Circle cx="24" cy="26" r="16" fill="rgba(0,0,0,0.12)" />
        {/* Halo blanc */}
        <Path
          fill={colors.white}
          d="M14 10.5c0-2 1.6-3.5 3.5-3.5h13c1.9 0 3.5 1.5 3.5 3.5V30c0 1.4-1.1 2.5-2.5 2.5h-1.2v1.8c0 .8-.7 1.5-1.5 1.5h-1.6c-.8 0-1.5-.7-1.5-1.5V32.5h-5.4v1.8c0 .8-.7 1.5-1.5 1.5h-1.6c-.8 0-1.5-.7-1.5-1.5V32.5h-1.2C15.1 32.5 14 31.4 14 30V10.5z"
        />
        {/* Carrosserie */}
        <Path
          fill={color}
          d="M15.8 11.2c0-1.3 1.1-2.4 2.4-2.4h11.6c1.3 0 2.4 1.1 2.4 2.4V29c0 .9-.7 1.6-1.6 1.6h-1v1.4c0 .6-.5 1.1-1.1 1.1h-1.4c-.6 0-1.1-.5-1.1-1.1V30.6h-4.4v1.4c0 .6-.5 1.1-1.1 1.1h-1.4c-.6 0-1.1-.5-1.1-1.1V30.6h-1c-.9 0-1.6-.7-1.6-1.6V11.2z"
        />
        {/* Pare-brise */}
        <Rect x="18.2" y="13.2" width="11.6" height="7.2" rx="1.2" fill={colors.white} opacity={0.95} />
        {/* Grille / phares */}
        <Rect x="18.6" y="22.2" width="4.2" height="2.2" rx="0.6" fill={colors.white} opacity={0.85} />
        <Rect x="25.2" y="22.2" width="4.2" height="2.2" rx="0.6" fill={colors.white} opacity={0.85} />
        {/* Rétroviseurs */}
        <Rect x="13.2" y="15.4" width="2.2" height="5.2" rx="0.8" fill={color} />
        <Rect x="32.6" y="15.4" width="2.2" height="5.2" rx="0.8" fill={color} />
        <Rect x="12.6" y="15" width="1.4" height="6" rx="0.6" fill={colors.white} />
        <Rect x="34" y="15" width="1.4" height="6" rx="0.6" fill={colors.white} />
        {/* Roues */}
        <Circle cx="18.8" cy="28.2" r="1.7" fill={colors.white} />
        <Circle cx="29.2" cy="28.2" r="1.7" fill={colors.white} />
      </Svg>
    </View>
  );
}

export function busMarkerRotation(heading: number): number {
  return headingRotation(heading);
}

export function minibusMarkerBoxSize(): number {
  return BUS_MARKER_SIZE;
}

const styles = StyleSheet.create({
  wrap: {
    width: BUS_MARKER_SIZE,
    height: BUS_MARKER_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
