import type { Work, WorkType, Continuity } from './schema';

export interface Stat {
  done: number;
  total: number;
}

const pct = (s: Stat) => (s.total ? s.done / s.total : 0);
export { pct };

function count(works: Work[], seen: Record<string, unknown>): Stat {
  return { done: works.filter((w) => seen[w.id]).length, total: works.length };
}

/** Progreso principal: Canon sin lo que está al margen. */
export function mainStat(works: Work[], seen: Record<string, unknown>): Stat {
  return count(works.filter((w) => w.continuity === 'canon' && !w.fringe), seen);
}

export function statsByType(works: Work[], seen: Record<string, unknown>, types: WorkType[]) {
  return types
    .map((type) => ({ type, ...count(works.filter((w) => w.type === type), seen) }))
    .filter((s) => s.total > 0);
}

export function statsByContinuity(works: Work[], seen: Record<string, unknown>) {
  const all: Continuity[] = ['canon', 'legends', 'non-canon'];
  return all
    .map((continuity) => ({ continuity, ...count(works.filter((w) => w.continuity === continuity), seen) }))
    .filter((s) => s.total > 0);
}
