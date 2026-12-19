/**
 * Arte propio opcional: si existe `data/<saga>/art/<carpeta>/<id>.svg` (o .webp/.png),
 * se usa en lugar del dibujo generado. Solo se cargan las URLs; cada archivo baja cuando se muestra.
 */
const files = import.meta.glob<string>('/data/*/art/*/*.{svg,webp,png}', { query: '?url', import: 'default', eager: true });

export type ArtFolder = 'characters' | 'planets' | 'ships' | 'factions' | 'glossary' | 'works';

const index = new Map<string, string>();
for (const [path, url] of Object.entries(files)) {
  const m = path.match(/^\/data\/([^/]+)\/art\/([^/]+)\/([^/]+)\.(svg|webp|png)$/);
  if (m) index.set(`${m[1]}/${m[2]}/${m[3]}`, url);
}

/** Con spoilers activados, `<id>--spoiler.*` tiene prioridad (ej: Anakin → su imagen como Vader). */
export function artFor(sagaId: string, folder: ArtFolder, id: string, spoilers = false): string | undefined {
  return (spoilers && index.get(`${sagaId}/${folder}/${id}--spoiler`)) || index.get(`${sagaId}/${folder}/${id}`);
}

/**
 * Imagen entera para la ficha (`<id>--full.*`), sin el recorte de la miniatura.
 * Con spoilers activados y una variante `--spoiler`, solo vale `<id>--spoiler--full`.
 */
export function fullArtFor(sagaId: string, folder: ArtFolder, id: string, spoilers = false): string | undefined {
  const key = `${sagaId}/${folder}/${id}`;
  if (spoilers && index.has(`${key}--spoiler`)) return index.get(`${key}--spoiler--full`);
  return index.get(`${key}--full`);
}
