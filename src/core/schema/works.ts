import { z } from 'zod';
import { Continuity, Id, RealDate, ReviewFields, UniverseYear } from './common';
import { WorkType } from './saga';

export const Season = z
  .object({
    n: z.number().int().positive(),
    title: z.string().optional(),
    releaseDate: RealDate,
    inUniverseStart: UniverseYear.optional(),
    inUniverseEnd: UniverseYear.optional(),
    needsReview: z.boolean().optional(),
    reviewNote: z.string().optional(),
  })
  .strict();

export const Work = z
  .object({
    id: Id,
    title: z.string().min(1),
    type: WorkType,
    continuity: Continuity,
    era: Id.nullable(),
    /** Número de episodio de la saga principal (1..9), si aplica. */
    episode: z.number().int().positive().optional(),
    /** null si la obra no tiene un lugar fijo en la cronología (antologías). */
    inUniverseStart: UniverseYear.nullable(),
    inUniverseEnd: UniverseYear.nullable(),
    /** Desempata obras que empiezan el mismo año (menor = antes). */
    chronoOrder: z.number().optional(),
    releaseDate: RealDate,
    releaseEnd: RealDate.optional(),
    seasons: z.array(Season).optional(),
    creators: z.array(z.string()).optional(),
    summary: z.string().min(1),
    spoilerSummary: z.string().optional(),
    essential: z.boolean(),
    /** Obra al margen (infantil, cortos, antología no canónica). */
    fringe: z.boolean().optional(),
    /** Legends: punta de entrada recomendada para su era. */
    entryPoint: z.boolean().optional(),
    related: z.array(Id).optional(),
    ...ReviewFields,
  })
  .strict()
  .refine(
    (w) => (w.inUniverseStart === null) === (w.inUniverseEnd === null),
    'inUniverseStart e inUniverseEnd van los dos con número o los dos en null',
  )
  .refine(
    (w) => w.inUniverseStart === null || w.inUniverseEnd === null || w.inUniverseStart <= w.inUniverseEnd,
    'inUniverseStart tiene que ser menor o igual que inUniverseEnd',
  )
  .refine((w) => !w.releaseEnd || w.releaseEnd >= w.releaseDate, 'releaseEnd no puede ser anterior a releaseDate');

export const WorksFile = z.array(Work);
