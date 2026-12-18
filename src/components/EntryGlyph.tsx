import type { EncyclopediaKind } from '../core/entities';
import { Icon } from './Icon';
import { artFor, type ArtFolder } from '../core/art';
import { useSaga } from '../app/saga-context';

const icons: Record<EncyclopediaKind, string> = { planets: 'planet', factions: 'shield', ships: 'ship', glossary: 'glossary' };

/** Tono a partir del terreno; si no hay pistas, uno estable derivado del id. */
const terrainHues: [RegExp, number][] = [
  [/volcan|lava/i, 12],
  [/desert|salt|rock|scorch/i, 36],
  [/city|industrial/i, 48],
  [/swamp|marsh/i, 85],
  [/forest|jungle|grass/i, 125],
  [/ocean|lake|island/i, 200],
  [/ice|snow/i, 190],
  [/gas/i, 28],
  [/storm|waste/i, 265],
];
function hue(id: string, terrain?: string) {
  for (const [re, h] of terrainHues) if (terrain && re.test(terrain)) return h;
  let h = 0;
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) % 360;
  return h;
}
function hash(id: string) {
  let h = 7;
  for (const ch of id) h = (h * 17 + ch.charCodeAt(0)) % 997;
  return h;
}

/** Arte propio: los planetas se dibujan como esferas generativas; el resto usa su ícono en un hexágono. */
export function EntryGlyph({ kind, id, terrain, size = 44 }: { kind: EncyclopediaKind; id: string; terrain?: string; size?: number }) {
  const saga = useSaga().data.saga;
  const sagaId = saga.id;
  const art = kind === 'glossary' ? undefined : artFor(sagaId, kind as ArtFolder, id);
  if (art) return <img class="entry-glyph art-img" src={art} width={size} height={size} alt="" loading="lazy" />;
  if (kind === 'planets' && saga.labels?.placeGlyph === 'map') {
    return (
      <span class="entry-glyph hex-glyph glyph-places" style={{ width: `${size}px`, height: `${size}px` }} aria-hidden="true">
        <Icon name={/volcan|mountain|peak/i.test(terrain ?? '') ? 'mountain' : 'map'} size={Math.round(size * 0.5)} />
      </span>
    );
  }
  if (kind === 'planets') {
    const h = hue(id, terrain);
    const ring = hash(id) % 4 === 0;
    const gid = `pg-${id}`;
    return (
      <svg class="entry-glyph planet-glyph" width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
        <defs>
          <radialGradient id={gid} cx="35%" cy="32%" r="75%">
            <stop offset="0%" stop-color={`hsl(${h} 70% 68%)`} />
            <stop offset="55%" stop-color={`hsl(${h} 55% 38%)`} />
            <stop offset="100%" stop-color={`hsl(${h} 60% 12%)`} />
          </radialGradient>
        </defs>
        <circle cx="24" cy="24" r="15" fill={`url(#${gid})`} />
        <path d={`M11 ${20 + (hash(id) % 7)} q13 ${-4 + (hash(id) % 5)} 26 2`} stroke={`hsl(${h} 60% 80% / .35)`} stroke-width="1.4" fill="none" />
        {ring && <ellipse cx="24" cy="24" rx="22" ry="6" transform="rotate(-18 24 24)" fill="none" stroke="var(--amber)" stroke-width="1.6" opacity=".85" />}
      </svg>
    );
  }
  return (
    <span class={`entry-glyph hex-glyph glyph-${kind}`} style={{ width: `${size}px`, height: `${size}px` }} aria-hidden="true">
      <Icon name={icons[kind]} size={Math.round(size * 0.5)} />
    </span>
  );
}

export const kindIcon = icons;
