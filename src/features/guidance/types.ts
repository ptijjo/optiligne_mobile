import { z } from 'zod';

export const guidanceStateSchema = z.enum(['on_route', 'off_route', 'ambiguous', 'arrived']);

export type GuidanceState = z.infer<typeof guidanceStateSchema>;

/** Lon/lat ; ignore altitude GeoJSON éventuelle (3e composante). */
const lonLatSchema = z
  .array(z.number())
  .min(2)
  .transform((c) => [c[0], c[1]] as [number, number]);

export const lineStringSchema = z.object({
  type: z.literal('LineString'),
  coordinates: z.array(lonLatSchema),
});

export const mapStopSchema = z.object({
  name: z.string(),
  lon: z.number(),
  lat: z.number(),
  arrivalSec: z.number().int().nonnegative().optional().default(0),
  sequence: z.number().int().nonnegative().optional().default(0),
  /** Progression 0–1 sur le shape (tronçon bleu → prochain arrêt). */
  frac: z.number().min(0).max(1).optional(),
});

export const startSessionSchema = z.object({
  sessionId: z.string(),
  tripId: z.string(),
  shape: lineStringSchema.optional(),
  stops: z.array(mapStopSchema).optional().default([]),
});

export type StartSession = z.infer<typeof startSessionSchema>;
