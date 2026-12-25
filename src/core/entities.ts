import type { ArtFolder } from './art';
import type { SagaData } from './data';
import type { Faction, GlossaryTerm, Planet, Ship } from './schema';

/** Las cuatro colecciones de la enciclopedia, con su ruta (`/:saga/explore/:kind`). */
export const encyclopediaKinds = ['planets', 'factions', 'ships', 'glossary'] as const;
export type EncyclopediaKind = (typeof encyclopediaKinds)[number];
export type EncyclopediaEntry = Planet | Faction | Ship | GlossaryTerm;

export const isEncyclopediaKind = (k: string): k is EncyclopediaKind => (encyclopediaKinds as readonly string[]).includes(k);

export function entriesOf(data: SagaData, kind: EncyclopediaKind): EncyclopediaEntry[] {
  return data[kind];
}

/** Una entrada se ve sin spoilers salvo que toda ella sea una revelación. */
export const shown = (e: { spoiler?: boolean }, spoilers: boolean) => spoilers || !e.spoiler;

export interface EntityRef {
  id: string;
  title: string;
  href: string;
  /** Tipo legible ("Planet", "Film"...), para mostrar al lado. */
  kind: string;
  /** Carpeta de su imagen, si es algo que se ilustra. */
  folder?: ArtFolder;
  spoiler?: boolean;
}

/**
 * Resuelve cualquier id de la saga a un enlace. Los ids son únicos en toda la saga,
 * así que alcanza con buscar en cada colección.
 */
export function resolveRef(data: SagaData, id: string, labels: Record<string, string>): EntityRef | null {
  const base = `/${data.saga.id}`;
  const w = data.worksById.get(id);
  if (w) return { id, title: w.title, href: `${base}/works/${id}`, kind: labels[w.type] ?? w.type, folder: 'works' };
  const c = data.charactersById.get(id);
  if (c) return { id, title: c.name, href: `${base}/characters/${id}`, kind: labels.character, folder: 'characters' };
  for (const kind of encyclopediaKinds) {
    const e = data[kind].find((x) => x.id === id);
    if (e) return { id, title: e.name, href: `${base}/explore/${kind}/${id}`, kind: labels[kind], folder: kind, spoiler: e.spoiler };
  }
  const ev = data.timeline.find((x) => x.id === id);
  if (ev) return { id, title: ev.title, href: `${base}/timeline`, kind: labels.event, spoiler: ev.spoiler };
  const tr = data.trees.find((x) => x.id === id);
  if (tr) return { id, title: tr.name, href: `${base}/trees/${id}`, kind: labels.tree };
  const era = data.erasById.get(id);
  if (era) return { id, title: era.name, href: `${base}/timeline`, kind: labels.era };
  return null;
}

/** Todo lo que menciona a `id` desde la enciclopedia (inverso de related/leaders/owners/factions). */
export function backlinks(data: SagaData, id: string): { kind: EncyclopediaKind; entry: EncyclopediaEntry }[] {
  const out: { kind: EncyclopediaKind; entry: EncyclopediaEntry }[] = [];
  for (const kind of encyclopediaKinds) {
    for (const e of data[kind]) {
      if (e.id === id) continue;
      const refs = [
        ...(e.related ?? []),
        ...('leaders' in e ? e.leaders ?? [] : []),
        ...('owners' in e ? e.owners ?? [] : []),
        ...('factions' in e ? e.factions ?? [] : []),
      ];
      if (refs.includes(id)) out.push({ kind, entry: e });
    }
  }
  return out;
}
