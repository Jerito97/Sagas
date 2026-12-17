import { z } from 'zod';

/** Slug: minúsculas, números y guiones. Único en toda la saga. */
export const Id = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'el id tiene que ser un slug: minúsculas, números y guiones (ej: "a-new-hope")');

/** Fecha real: "AAAA", "AAAA-MM" o "AAAA-MM-DD". */
export const RealDate = z
  .string()
  .regex(/^\d{4}(-\d{2}(-\d{2})?)?$/, 'la fecha tiene que ser AAAA-MM-DD (o AAAA-MM / AAAA si no se sabe el día)')
  .refine((s) => {
    const [y, m = 1, d = 1] = s.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
  }, 'la fecha no existe');

/** Año dentro del universo, como número. El significado lo define el calendario de la saga. */
export const UniverseYear = z.number().finite();

export const Verdict = z.enum(['essential', 'recommended', 'optional', 'skippable']);

export const AuthorNote = z
  .object({
    verdict: Verdict.optional(),
    text: z.string().min(1).optional(),
  })
  .strict()
  .refine((n) => n.verdict || n.text, 'authorNote necesita "verdict", "text" o ambos');

/** Campos que puede tener cualquier entidad. */
export const ReviewFields = {
  needsReview: z.boolean().optional(),
  reviewNote: z.string().optional(),
  authorNote: AuthorNote.optional(),
};

export const Continuity = z.enum(['canon', 'legends', 'non-canon']);
