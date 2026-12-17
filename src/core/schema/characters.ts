import { z } from 'zod';
import { Continuity, Id, ReviewFields, UniverseYear } from './common';

export const Character = z
  .object({
    id: Id,
    name: z.string().min(1),
    aliases: z.array(z.string().min(1)).optional(),
    /** Alias que revelan la trama (ej: la identidad Sith): se ocultan sin spoilers. */
    spoilerAliases: z.array(z.string().min(1)).optional(),
    species: z.string().optional(),
    /** Texto libre por ahora; en la fase 5 pasa a ser un id de planets.json. */
    homeworld: z.string().optional(),
    /** Texto libre por ahora; en la fase 5 pasan a ser ids de factions.json. */
    affiliations: z.array(z.string().min(1)).optional(),
    /** Rol o título corto ("Jedi Master", "Smuggler"). */
    role: z.string().optional(),
    forceSensitive: z.boolean().optional(),
    born: UniverseYear.optional(),
    died: UniverseYear.optional(),
    continuity: z.union([Continuity, z.literal('both')]),
    summary: z.string().min(1),
    spoilerSummary: z.string().optional(),
    /** Obras donde aparece (ids de works.json). */
    appearsIn: z.array(Id),
    ...ReviewFields,
  })
  .strict()
  .refine((c) => c.born === undefined || c.died === undefined || c.born <= c.died, 'born tiene que ser menor o igual que died');

export const CharactersFile = z.array(Character);

export const RelationType = z.enum(['parent', 'partner', 'master']);

/**
 * parent:  from es padre/madre de to.
 * partner: pareja (simétrica).
 * master:  from es maestro/a de to.
 * Hermanos, abuelos, etc. se deducen.
 */
export const Relation = z
  .object({
    from: Id,
    to: Id,
    type: RelationType,
    /** parent: crianza o adopción, no biológico. */
    adoptive: z.boolean().optional(),
    /** Revelación de la trama: se oculta hasta que el usuario pide ver spoilers. */
    spoiler: z.boolean().optional(),
    continuity: Continuity.optional(),
    note: z.string().optional(),
    needsReview: z.boolean().optional(),
    reviewNote: z.string().optional(),
  })
  .strict()
  .refine((r) => r.from !== r.to, 'from y to no pueden ser el mismo personaje')
  .refine((r) => !r.adoptive || r.type === 'parent', 'adoptive solo aplica a type "parent"');

export const RelationsFile = z.array(Relation);

export const Tree = z
  .object({
    id: Id,
    name: z.string().min(1),
    kind: z.enum(['family', 'lineage']),
    description: z.string().optional(),
    /** Personajes que entran en el árbol; se dibujan las relaciones entre ellos. */
    members: z.array(Id).min(1),
  })
  .strict();

export const TreesFile = z.array(Tree);
