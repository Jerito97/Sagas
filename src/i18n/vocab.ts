import type { Saga } from '../core/schema';
import { t } from './en';

/**
 * Textos que dependen de la saga. Por defecto son los de Star Wars (en.ts);
 * cada saga puede reemplazarlos con "labels" en data/sagas.json.
 */
export function vocab(saga: Saga) {
  const l = saga.labels ?? {};
  const e = t.encyclopedia;
  const encyclopedia = {
    ...e,
    sub: l.encyclopediaSub ?? e.sub,
    kinds: { ...e.kinds, ...l.kinds } as typeof e.kinds,
    kindSub: { ...e.kindSub, ...l.kindSub } as typeof e.kindSub,
    singular: { ...e.singular, ...l.singular } as typeof e.singular,
    factionKinds: { ...e.factionKinds, ...l.factionKinds } as typeof e.factionKinds,
    shipKinds: { ...e.shipKinds, ...l.shipKinds } as typeof e.shipKinds,
    categories: { ...e.categories, ...l.categories } as typeof e.categories,
  };
  return {
    forceUsers: l.forceUsers ?? t.characters.force,
    homeworld: l.homeworld ?? t.characters.homeworld,
    placeGlyph: l.placeGlyph ?? 'planet',
    encyclopedia,
    search: {
      ...t.search,
      placeholder: l.searchPlaceholder ?? t.search.placeholder,
      hint: l.searchHint ?? t.search.hint,
      kinds: { ...t.search.kinds, planet: encyclopedia.kinds.planets, faction: encyclopedia.kinds.factions, ship: encyclopedia.kinds.ships, term: encyclopedia.kinds.glossary },
    },
    refKinds: { ...t.refKinds, planets: encyclopedia.singular.planets, factions: encyclopedia.singular.factions, ships: encyclopedia.singular.ships, glossary: encyclopedia.singular.glossary },
  };
}

export type Vocab = ReturnType<typeof vocab>;
