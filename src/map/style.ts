import { colors } from '@/theme';

/** Halo sous le tracé (profondeur). */
export const routeHalo = {
  strokeColor: 'rgba(0, 86, 214, 0.22)',
  strokeWidth: 14,
} as const;

/** Tracé théorique — brand ~88 % d’opacité, largeur lisible tableau de bord. */
export const routeLine = {
  strokeColor: 'rgba(0, 86, 214, 0.88)',
  strokeWidth: 7,
} as const;

export const stopDot = {
  size: 12,
  fill: colors.white,
  border: colors.brand,
  borderWidth: 2,
} as const;
