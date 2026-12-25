import { z } from 'zod';
import { Id } from './common';

export const WorkType = z.enum(['film', 'series', 'animated', 'book', 'comic', 'game', 'special']);

export const SagaEntry = z
  .object({
    id: Id,
    name: z.string().min(1),
    tagline: z.string().optional(),
    enabled: z.boolean(),
    /** Obra cuya ilustración se usa de portada en el selector de sagas. */
    cover: Id.optional(),
    /** Id del formateador de años (ver src/core/calendar). */
    calendar: z.enum(['bby-aby', 'gregorian', 'ages']),
    /** Tipos de obra válidos en esta saga, en el orden en que aparecen los filtros. */
    workTypes: z.array(WorkType).min(1),
    /** Textos propios de la saga que reemplazan a los de Star Wars (ver src/i18n/vocab.ts). */
    labels: z
      .object({
        forceUsers: z.string().optional(),
        homeworld: z.string().optional(),
        encyclopediaSub: z.string().optional(),
        searchPlaceholder: z.string().optional(),
        searchHint: z.string().optional(),
        /** Cómo se dibujan los lugares: esferas (planetas) o un ícono de mapa. */
        placeGlyph: z.enum(['planet', 'map']).optional(),
        kinds: z.record(z.string(), z.string()).optional(),
        kindSub: z.record(z.string(), z.string()).optional(),
        singular: z.record(z.string(), z.string()).optional(),
        shipKinds: z.record(z.string(), z.string()).optional(),
        factionKinds: z.record(z.string(), z.string()).optional(),
        categories: z.record(z.string(), z.string()).optional(),
      })
      .strict()
      .optional(),
  })
  .strict();

export const SagasFile = z.array(SagaEntry);
