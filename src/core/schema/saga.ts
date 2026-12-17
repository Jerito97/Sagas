import { z } from 'zod';
import { Id } from './common';

export const WorkType = z.enum(['film', 'series', 'animated', 'book', 'comic', 'game', 'special']);

export const SagaEntry = z
  .object({
    id: Id,
    name: z.string().min(1),
    tagline: z.string().optional(),
    enabled: z.boolean(),
    /** Id del formateador de años (ver src/core/calendar). */
    calendar: z.enum(['bby-aby', 'gregorian', 'ages']),
    /** Tipos de obra válidos en esta saga, en el orden en que aparecen los filtros. */
    workTypes: z.array(WorkType).min(1),
  })
  .strict();

export const SagasFile = z.array(SagaEntry);
