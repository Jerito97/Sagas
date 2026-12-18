import type { Continuity, Era } from './schema';

/** Era que contiene un año (la más específica si se superponen). */
export function eraForYear(year: number, continuity: Continuity, eras: Era[]): Era | undefined {
  const c = continuity === 'non-canon' ? 'canon' : continuity;
  return eras
    .filter((e) => e.continuity === c && e.start <= year && year <= e.end)
    .sort((a, b) => a.end - a.start - (b.end - b.start))[0];
}
