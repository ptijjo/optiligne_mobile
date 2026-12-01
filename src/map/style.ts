import { colors } from '@/theme';

/** Reste du circuit (déjà fait / plus loin) — gris discret. */
export const routeRest = {
  strokeColor: colors.trail,
  strokeWidth: 5,
} as const;

/** Halo sous le tronçon actif. */
export const routeHalo = {
  strokeColor: 'rgba(0, 86, 214, 0.22)',
  strokeWidth: 14,
} as const;

/** Chemin entre l’arrêt précédent et le prochain — bleu brand. */
export const routeLine = {
  strokeColor: 'rgba(0, 86, 214, 0.92)',
  strokeWidth: 7,
} as const;

export const stopDot = {
  size: 12,
  fill: colors.white,
  border: colors.brand,
  borderWidth: 2,
} as const;
