import { z } from 'zod';
import { Continuity, Id, ReviewFields } from './common';

export const Difficulty = z.enum(['easy', 'medium', 'hard']);

export const Question = z
  .object({
    id: Id,
    difficulty: Difficulty,
    question: z.string().min(1),
    /** Opciones posibles (2 a 6). La app las muestra en orden aleatorio. */
    options: z.array(z.string().min(1)).min(2).max(6),
    /** Índice (desde 0) de la opción correcta dentro de options. */
    answer: z.number().int().min(0),
    explanation: z.string().optional(),
    continuity: Continuity,
    /** La pregunta o la respuesta revela la trama: solo entra con "Spoilers on". */
    spoiler: z.boolean().optional(),
    /** Fichas a las que se puede ir después de responder. */
    related: z.array(Id).optional(),
    ...ReviewFields,
  })
  .strict()
  .refine((q) => q.answer < q.options.length, 'answer tiene que ser un índice válido de options')
  .refine((q) => new Set(q.options).size === q.options.length, 'hay opciones repetidas');

export const QuizFile = z.array(Question);
