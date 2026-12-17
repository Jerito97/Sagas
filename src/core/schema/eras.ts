import { z } from 'zod';
import { Continuity, Id, ReviewFields, UniverseYear } from './common';

export const Era = z
  .object({
    id: Id,
    name: z.string().min(1),
    continuity: Continuity,
    start: UniverseYear,
    end: UniverseYear,
    description: z.string().optional(),
    ...ReviewFields,
  })
  .strict()
  .refine((e) => e.start <= e.end, 'start tiene que ser menor o igual que end');

export const ErasFile = z.array(Era);
