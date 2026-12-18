import MiniSearch from 'minisearch';
import type { SagaData } from './data';
import { t } from '../i18n/en';

export type ResultKind = 'work' | 'character' | 'event' | 'era' | 'tree';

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
      body: [c.summary, spoilers ? c.spoilerSummary : '', c.homeworld, c.species, c.affiliations?.join(' ')].filter(Boolean).join(' '),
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
