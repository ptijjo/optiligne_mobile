import type { GuidanceState } from '@/features/guidance/types';
import { pointerColor } from '@/map/pointer';
import { colors, fonts, radius, spacing } from '@/theme';
import { AppText } from '@/ui/AppText';
import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  Easing,
  ReduceMotion,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

type GuidanceBannerProps = {
  title: string;
  label: string;
  state: GuidanceState;
};

export function GuidanceBanner({ title, label, state }: GuidanceBannerProps) {
  const opacity = useSharedValue(1);
  const enter = useSharedValue(0);

  useEffect(() => {
    enter.set(
      withTiming(1, {
        duration: 220,
        easing: Easing.bezier(0.23, 1, 0.32, 1),
        reduceMotion: ReduceMotion.System,
      }),
    );
  }, [enter]);

  useEffect(() => {
    if (state === 'off_route') {
      opacity.set(withRepeat(withTiming(0.4, { duration: 420 }), -1, true));
      return () => {
        cancelAnimation(opacity);
        opacity.set(1);
      };
    }
    cancelAnimation(opacity);
    opacity.set(1);
    return undefined;
  }, [opacity, state]);

  const animated = useAnimatedStyle(() => ({
    opacity: opacity.get() * (0.92 + 0.08 * enter.get()),
    transform: [{ translateY: (1 - enter.get()) * 8 }, { scale: 0.97 + 0.03 * enter.get() }],
  }));

  return (
    <Animated.View
      accessibilityLiveRegion="polite"
      style={[styles.banner, { backgroundColor: pointerColor(state) }, animated]}
    >
      <AppText style={styles.title}>{title}</AppText>
      <AppText style={styles.label}>{label}</AppText>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  banner: {
    borderRadius: radius.xl,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    gap: spacing.xs,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 6,
  },
  title: {
    color: colors.white,
    fontFamily: fonts.bold,
    fontSize: 18,
    lineHeight: 24,
  },
  label: {
    color: colors.white,
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 20,
  },
});
