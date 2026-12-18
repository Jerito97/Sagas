import MiniSearch from 'minisearch';
import type { SagaData } from './data';
import { t } from '../i18n/en';
import { vocab } from '../i18n/vocab';
import { encyclopediaKinds, type EncyclopediaKind } from './entities';

const kindOf: Record<EncyclopediaKind, ResultKind> = { planets: 'planet', factions: 'faction', ships: 'ship', glossary: 'term' };

export type ResultKind = 'work' | 'character' | 'event' | 'era' | 'tree' | 'planet' | 'faction' | 'ship' | 'term';

export interface SearchDoc {
  id: string; // `${kind}:${entityId}`
  kind: ResultKind;
  title: string;
  /** Texto secundario que se muestra en el resultado. */
  sub: string;
  href: string;
  names: string; // título + alias (más peso)
  body: string; // resúmenes y descripciones
}

const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/** Documentos buscables de una saga. Sin spoilers no entran alias, resúmenes ni sucesos que revelan la trama. */
export function buildDocs(data: SagaData, spoilers: boolean): SearchDoc[] {
  const base = `/${data.saga.id}`;
  const cal = data.calendar;
  const docs: SearchDoc[] = [];
  const enc = vocab(data.saga).encyclopedia;
  for (const w of data.works) {
    docs.push({
      id: `work:${w.id}`,
      kind: 'work',
      title: w.title,
      sub: `${t.typeSingular[w.type]} · ${t.continuity[w.continuity]}${w.inUniverseStart !== null ? ` · ${cal.range(w.inUniverseStart, w.inUniverseEnd!)}` : ''}`,
      href: `${base}/works/${w.id}`,
      names: w.title,
      body: [w.summary, spoilers ? w.spoilerSummary : '', w.creators?.join(' ')].filter(Boolean).join(' '),
    });
  }
  for (const c of data.characters) {
    const aliases = [...(c.aliases ?? []), ...(spoilers ? c.spoilerAliases ?? [] : [])];
    docs.push({
      id: `character:${c.id}`,
      kind: 'character',
      title: c.name,
      sub: [c.role, c.species, aliases.length ? `aka ${aliases.join(', ')}` : ''].filter(Boolean).join(' · '),
      href: `${base}/characters/${c.id}`,
      names: [c.name, ...aliases].join(' '),
      body: [
        c.summary,
        spoilers ? c.spoilerSummary : '',
        data.planets.find((p) => p.id === c.homeworld)?.name,
        c.species,
        c.affiliations?.map((a) => data.factions.find((f) => f.id === a)?.name ?? a).join(' '),
      ]
        .filter(Boolean)
        .join(' '),
    });
  }
  for (const ev of data.timeline) {
    if (ev.spoiler && !spoilers) continue;
    docs.push({
      id: `event:${ev.id}`,
      kind: 'event',
      title: ev.title,
      sub: cal.year(ev.year),
      href: `${base}/timeline`,
      names: ev.title,
      body: ev.description,
    });
  }
  for (const e of data.eras) {
    docs.push({
      id: `era:${e.id}`,
      kind: 'era',
      title: e.name,
      sub: `${t.continuity[e.continuity]} · ${cal.range(e.start, e.end)}`,
      href: e.continuity === 'legends' ? `${base}/start/legends` : `${base}/timeline`,
      names: e.name,
      body: e.description ?? '',
    });
  }
  for (const tr of data.trees) {
    docs.push({
      id: `tree:${tr.id}`,
      kind: 'tree',
      title: tr.name,
      sub: tr.kind === 'family' ? t.trees.family : t.trees.lineage,
      href: `${base}/trees/${tr.id}`,
      names: tr.name,
      body: tr.description ?? '',
    });
  }
  for (const kind of encyclopediaKinds) {
    for (const e of data[kind]) {
      if (e.spoiler && !spoilers) continue;
      const extra = [
        'region' in e ? e.region : '',
        'terrain' in e ? e.terrain : '',
        'model' in e ? e.model : '',
        'manufacturer' in e ? e.manufacturer : '',
      ];
      docs.push({
        id: `${kindOf[kind]}:${e.id}`,
        kind: kindOf[kind],
        title: e.name,
        sub: [enc.singular[kind], extra[0] || extra[2] || ('category' in e ? enc.categories[e.category] : '')].filter(Boolean).join(' · '),
        href: `${base}/explore/${kind}/${e.id}`,
        names: e.name,
        body: [e.summary, spoilers ? e.spoilerSummary : '', ...extra].filter(Boolean).join(' '),
      });
    }
  }
  return docs;
}

export function buildIndex(docs: SearchDoc[]) {
  const ms = new MiniSearch<SearchDoc>({
    fields: ['names', 'body'],
    storeFields: ['kind', 'title', 'sub', 'href'],
    processTerm: (term) => fold(term),
    searchOptions: { boost: { names: 4 }, prefix: true, fuzzy: 0.2, combineWith: 'AND' },
  });
  ms.addAll(docs);
  return ms;
}

export interface Hit {
  id: string;
  kind: ResultKind;
  title: string;
  sub: string;
  href: string;
  score: number;
}

export function search(index: MiniSearch<SearchDoc>, query: string): Hit[] {
  const q = query.trim();
  if (!q) return [];
  return index.search(q).map((r) => ({
    id: r.id as string,
    kind: r.kind as ResultKind,
    title: r.title as string,
    sub: r.sub as string,
    href: r.href as string,
    score: r.score,
  }));
}
