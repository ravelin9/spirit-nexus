import { z } from 'zod';

export const ThreatLevelSchema = z.enum(['low', 'medium', 'high', 'critical']);

export const SpiritStatusSchema = z.enum(['active', 'captured']);

export const SpiritSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).max(100),
  threatLevel: ThreatLevelSchema,
  location: z.string().min(1).max(200),
  status: SpiritStatusSchema,
});

export const SpiritListSchema = z.array(SpiritSchema);

export const SpiritUpdateEventSchema = z.object({
  type: z.literal('THREAT_CHANGE'),
  spiritId: z.string().uuid(),
  newThreatLevel: ThreatLevelSchema,
  timestamp: z.number(),
});

export const CaptureResponseSchema = z.object({
  success: z.boolean(),
  spirit: SpiritSchema.optional(),
  error: z.string().optional(),
});
