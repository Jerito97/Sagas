import type { Order, Work } from './schema';

/** Compara por ubicación en el universo; las obras sin año fijo van al final. */
export function compareInUniverse(a: Work, b: Work): number {
  if (a.inUniverseStart === null || b.inUniverseStart === null) {
    if (a.inUniverseStart === b.inUniverseStart) return compareRelease(a, b);
    return a.inUniverseStart === null ? 1 : -1;
  }
  return (
    a.inUniverseStart - b.inUniverseStart ||
    (a.chronoOrder ?? 0) - (b.chronoOrder ?? 0) ||
    (a.inUniverseEnd ?? 0) - (b.inUniverseEnd ?? 0) ||
    compareRelease(a, b)
  );
}

export function compareRelease(a: Work, b: Work): number {
  return a.releaseDate.localeCompare(b.releaseDate) || a.title.localeCompare(b.title);
}

/** Devuelve las obras de un orden, ya ordenadas. */
export function resolveOrder(order: Order, works: Work[]): Work[] {
  if (order.kind === 'curated') {
    const byId = new Map(works.map((w) => [w.id, w]));
    return order.items.map((id) => byId.get(id)).filter((w): w is Work => !!w);
  }
  const f = order.filter ?? {};
  const list = works.filter(
    (w) =>
      (!f.continuity || f.continuity.includes(w.continuity)) &&
      (!f.types || f.types.includes(w.type)) &&
      (!f.essentialOnly || w.essential) &&
      (f.includeFringe || !w.fringe),
  );
  return list.sort(order.sortBy === 'release' ? compareRelease : compareInUniverse);
}

/** Primera obra no vista del orden; null si está todo visto. */
export function nextUp(items: Work[], seen: Record<string, unknown>): Work | null {
  return items.find((w) => !seen[w.id]) ?? null;
}
