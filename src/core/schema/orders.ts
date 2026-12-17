import { z } from 'zod';
import { Continuity, Id } from './common';
import { WorkType } from './saga';

const Base = {
  id: Id,
  name: z.string().min(1),
  description: z.string().optional(),
  icon: z.enum(['calendar', 'clapper', 'star', 'trophy', 'book']).optional(),
};

export const OrderFilter = z
  .object({
    continuity: z.array(Continuity).optional(),
    types: z.array(WorkType).optional(),
    essentialOnly: z.boolean().optional(),
    includeFringe: z.boolean().optional(),
  })
  .strict();

export const ComputedOrder = z
  .object({ ...Base, kind: z.literal('computed'), sortBy: z.enum(['inUniverse', 'release']), filter: OrderFilter.optional() })
  .strict();

export const CuratedOrder = z.object({ ...Base, kind: z.literal('curated'), items: z.array(Id).min(1) }).strict();

export const Order = z.discriminatedUnion('kind', [ComputedOrder, CuratedOrder]);
export const OrdersFile = z.array(Order);
