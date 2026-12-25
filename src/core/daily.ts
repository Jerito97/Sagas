import type { SagaData } from './data';
import type { ArtFolder } from './art';
import { encyclopediaKinds, shown } from './entities';

export interface Pick {
  id: string;
  folder: ArtFolder;
  title: string;
  summary: string;
  href: string;
}

/** Todo lo que puede salir en "Discover": personajes y enciclopedia, sin las entradas que son spoiler. */
export function discoverPool(data: SagaData, spoilers: boolean): Pick[] {
  const base = `/${data.saga.id}`;
  return [
    ...data.characters.map((c): Pick => ({ id: c.id, folder: 'characters', title: c.name, summary: c.summary, href: `${base}/characters/${c.id}` })),
    ...encyclopediaKinds.flatMap((k) =>
      data[k].filter((e) => shown(e, spoilers)).map((e): Pick => ({ id: e.id, folder: k, title: e.name, summary: e.summary, href: `${base}/explore/${k}/${e.id}` })),
    ),
  ];
}

/** Elige uno por día (hora local); `step` avanza al siguiente. Los pasos son primos con casi cualquier largo. */
export function dailyPick<T>(pool: T[], date: Date, step = 0): T | undefined {
  if (!pool.length) return undefined;
  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  return pool[((day + step) * 7919) % pool.length];
}
