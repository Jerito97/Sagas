import { z } from 'zod';
import { Continuity, Id, ReviewFields, UniverseYear } from './common';

export const TimelineEvent = z
  .object({
    id: Id,
    year: UniverseYear,
    /** Si el suceso dura varios años. */
    yearEnd: UniverseYear.optional(),
    /** Desempata sucesos del mismo año (menor = antes). */
    order: z.number().optional(),
    title: z.string().min(1),
    description: z.string().min(1),
    continuity: Continuity,
    /** Opcional: si falta, se deduce por el año. */
    era: Id.optional(),
    /** major = hito de la saga; minor = detalle. */
    importance: z.enum(['major', 'minor']),
    /** Revelación de la trama: se oculta sin "Spoilers on". */
    spoiler: z.boolean().optional(),
    works: z.array(Id).optional(),
    characters: z.array(Id).optional(),
    ...ReviewFields,
  })
  .strict()
  .refine((e) => e.yearEnd === undefined || e.year <= e.yearEnd, 'year tiene que ser menor o igual que yearEnd');

export const TimelineFile = z.array(TimelineEvent);
