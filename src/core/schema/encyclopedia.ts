import { z } from 'zod';
import { Continuity, Id, ReviewFields, UniverseYear } from './common';

/** Campos comunes a facciones, planetas, naves y términos del glosario. */
const Base = {
  id: Id,
  name: z.string().min(1),
  continuity: z.union([Continuity, z.literal('both')]),
  summary: z.string().min(1),
  spoilerSummary: z.string().optional(),
  /** Toda la entrada es una revelación de la trama: se oculta sin "Spoilers on". */
  spoiler: z.boolean().optional(),
  appearsIn: z.array(Id).optional(),
  related: z.array(Id).optional(),
  ...ReviewFields,
};

export const Region = z.enum([
  'Deep Core',
  'Core Worlds',
  'Colonies',
  'Inner Rim',
  'Expansion Region',
  'Mid Rim',
  'Outer Rim',
  'Wild Space',
  'Unknown Regions',
]);

export const Planet = z
  .object({
    ...Base,
    /** Región: en Star Wars se usa la lista de Region; otras sagas usan sus propios nombres. */
    region: z.string().min(1).optional(),
    /** Terreno o clima en pocas palabras ("Desert", "Ice", "Forest moon"). */
    terrain: z.string().optional(),
  })
  .strict();

export const Faction = z
  .object({
    ...Base,
    kind: z.enum(['government', 'military', 'order', 'criminal', 'clan', 'other']),
    founded: UniverseYear.optional(),
    dissolved: UniverseYear.optional(),
    leaders: z.array(Id).optional(),
  })
  .strict()
  .refine((f) => f.founded === undefined || f.dissolved === undefined || f.founded <= f.dissolved, 'founded tiene que ser menor o igual que dissolved');

export const Ship = z
  .object({
    ...Base,
    kind: z.enum(['starfighter', 'freighter', 'capital', 'station', 'transport', 'other']),
    /** Modelo o clase ("YT-1300 light freighter"). */
    model: z.string().optional(),
    manufacturer: z.string().optional(),
    owners: z.array(Id).optional(),
    factions: z.array(Id).optional(),
  })
  .strict();

export const GlossaryTerm = z
  .object({
    ...Base,
    category: z.enum(['force', 'technology', 'culture', 'politics', 'military', 'species', 'other']),
  })
  .strict();

export const PlanetsFile = z.array(Planet);
export const FactionsFile = z.array(Faction);
export const ShipsFile = z.array(Ship);
export const GlossaryFile = z.array(GlossaryTerm);
