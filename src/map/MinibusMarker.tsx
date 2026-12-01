import { BUS_MARKER_SIZE } from '@/map/bus-asset';
import { headingRotation } from '@/map/pointer';
import { colors } from '@/theme';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

type MinibusMarkerProps = {
  /** Couleur goutte (état guidage). Défaut = brand OptiLigne. */
  color?: string;
  /** Cône semi-transparent devant le véhicule (lisibilité du cap). */
  showCone?: boolean;
};

/**
 * Bus directionnel hybride (modèle 4) : goutte GPS + pictogramme bus blanc.
 * Cap = haut du SVG ; rotation via Marker.flat + heading.
 */
export function MinibusMarker({
  color = colors.brand,
  showCone = true,
}: MinibusMarkerProps) {
  const s = BUS_MARKER_SIZE;
  return (
    <View collapsable={false} style={styles.wrap} accessibilityLabel="Position du bus">
      <Svg width={s} height={s} viewBox="0 0 64 64">
        {/* Halo précision */}
        <Circle cx="32" cy="36" r="21" fill={color} opacity={0.14} />
        {/* Cône directionnel (dans le viewBox) */}
        {showCone ? (
          <Path d="M32 36 L18 2 Q32 -2 46 2 Z" fill={color} opacity={0.16} />
        ) : null}
        {/* Ombre douce */}
        <Path
          d="M33.5 12 Q37.5 12 40.5 18 L51.5 35 A23 23 0 1 1 16.5 35 L27.5 18 Q30.5 12 33.5 12Z"
          fill="rgba(0,0,0,0.14)"
        />
        {/* Goutte directionnelle */}
        <Path
          d="M32 10 Q36 10 39 16 L50 34 A23 23 0 1 1 14 34 L25 16 Q28 10 32 10Z"
          fill={color}
          stroke={colors.white}
          strokeWidth={2.5}
        />
        {/* Pictogramme bus (vue de dessus, blanc) */}
        <Rect x="21" y="28" width="22" height="25" rx="5.5" fill={colors.white} />
        <Rect x="24.5" y="31" width="15" height="9.5" rx="2" fill={color} />
        <Circle cx="25.5" cy="46.5" r="2.2" fill={color} />
        <Circle cx="38.5" cy="46.5" r="2.2" fill={color} />
        <Path
          d="M24.5 50.5 V54 M39.5 50.5 V54"
          stroke={colors.white}
          strokeWidth={3.5}
          strokeLinecap="round"
        />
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
