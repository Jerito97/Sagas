import sagasJson from '../../data/sagas.json';
import type { Character, Era, Faction, GlossaryTerm, Order, Planet, Question, Relation, Saga, Ship, TimelineEvent, Tree, Work } from './schema';
import { eraForYear } from './eras';
import { getCalendar, type Calendar } from './calendar';

export const sagas = sagasJson as Saga[];

export interface SagaData {
  saga: Saga;
  calendar: Calendar;
  works: Work[];
  worksById: Map<string, Work>;
  eras: Era[];
  erasById: Map<string, Era>;
  orders: Order[];
  characters: Character[];
  charactersById: Map<string, Character>;
  /** Índice inverso: obra → personajes que aparecen. */
  charactersByWork: Map<string, Character[]>;
  relations: Relation[];
  trees: Tree[];
  /** Sucesos ordenados, con la era ya resuelta. */
  timeline: (TimelineEvent & { eraId: string | null })[];
  quiz: Question[];
  planets: Planet[];
  factions: Faction[];
  ships: Ship[];
  glossary: GlossaryTerm[];
}

// Cada JSON queda en su propio chunk: una saga no carga los datos de otra.
const files = import.meta.glob<unknown>('/data/*/*.json', { import: 'default' });

async function load<T>(sagaId: string, name: string): Promise<T[]> {
  const loader = files[`/data/${sagaId}/${name}`];
  return loader ? ((await loader()) as T[]) : [];
}

const cache = new Map<string, Promise<SagaData>>();

export function loadSaga(sagaId: string): Promise<SagaData> {
  let p = cache.get(sagaId);
  if (!p) {
    p = (async () => {
      const saga = sagas.find((s) => s.id === sagaId);
      if (!saga) throw new Error(`Saga desconocida: ${sagaId}`);
      const [works, eras, orders, characters, relations, trees] = await Promise.all([
        load<Work>(sagaId, 'works.json'),
        load<Era>(sagaId, 'eras.json'),
        load<Order>(sagaId, 'orders.json'),
        load<Character>(sagaId, 'characters.json'),
        load<Relation>(sagaId, 'relations.json'),
        load<Tree>(sagaId, 'trees.json'),
      ]);
      const [timelineRaw, quiz, planets, factions, ships, glossary] = await Promise.all([
        load<TimelineEvent>(sagaId, 'timeline.json'),
        load<Question>(sagaId, 'quiz.json'),
        load<Planet>(sagaId, 'planets.json'),
        load<Faction>(sagaId, 'factions.json'),
        load<Ship>(sagaId, 'ships.json'),
        load<GlossaryTerm>(sagaId, 'glossary.json'),
      ]);
      const byName = <T extends { name: string }>(l: T[]) => l.sort((a, b) => a.name.localeCompare(b.name));
      const timeline = timelineRaw
        .map((ev) => ({ ...ev, eraId: ev.era ?? eraForYear(ev.year, ev.continuity, eras)?.id ?? null }))
        .sort((a, b) => a.year - b.year || (a.order ?? 0) - (b.order ?? 0));
      const charactersByWork = new Map<string, Character[]>();
      for (const c of characters) {
        for (const w of c.appearsIn) charactersByWork.set(w, [...(charactersByWork.get(w) ?? []), c]);
      }
      return {
        saga,
        calendar: getCalendar(saga.calendar),
        works,
        worksById: new Map(works.map((w) => [w.id, w])),
        eras,
        erasById: new Map(eras.map((e) => [e.id, e])),
        orders,
        characters,
        charactersById: new Map(characters.map((c) => [c.id, c])),
        charactersByWork,
        relations,
        trees,
        timeline,
        quiz,
        // Los lugares conservan el orden del archivo: define el orden de las regiones.
        planets,
        factions: byName(factions),
        ships: byName(ships),
        glossary: byName(glossary),
      };
    })();
    cache.set(sagaId, p);
  }
  return p;
}
