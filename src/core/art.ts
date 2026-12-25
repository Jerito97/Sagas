import { pickArt } from './art-pick';

/**
 * Arte propio en `data/<saga>/art/<carpeta>/` (.svg, .webp o .png). Ver art-pick.ts para los nombres.
 * Solo se cargan las URLs; cada archivo baja cuando se muestra.
 */
const files = import.meta.glob<string>('/data/*/art/*/*.{svg,webp,png}', { query: '?url', import: 'default', eager: true });

export type ArtFolder = 'characters' | 'planets' | 'ships' | 'factions' | 'glossary' | 'works';

const index = new Map<string, string>();
for (const [path, url] of Object.entries(files)) {
  const m = path.match(/^\/data\/([^/]+)\/art\/([^/]+)\/([^/]+)\.(svg|webp|png)$/);
  if (m) index.set(`${m[1]}/${m[2]}/${m[3]}`, url);
}

const pick = (sagaId: string, folder: ArtFolder, id: string, spoilers: boolean) =>
  pickArt((k) => index.has(k), `${sagaId}/${folder}/${id}`, spoilers);

/** Miniatura para listas y tarjetas. */
export function artFor(sagaId: string, folder: ArtFolder, id: string, spoilers = false): string | undefined {
  const key = pick(sagaId, folder, id, spoilers);
  return key && index.get(key);
}

/** Imagen grande de la misma variante que muestra la miniatura; undefined si no existe. */
export function fullArtFor(sagaId: string, folder: ArtFolder, id: string, spoilers = false): string | undefined {
  const key = pick(sagaId, folder, id, spoilers);
  return key && index.get(`${key}--full`);
}
