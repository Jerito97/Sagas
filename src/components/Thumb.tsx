import { artFor, type ArtFolder } from '../core/art';
import { useSaga } from '../app/saga-context';
import { Icon } from './Icon';

const fallback: Record<ArtFolder, string> = { characters: 'users', works: 'works', planets: 'map', factions: 'shield', ships: 'ship', glossary: 'glossary' };

/** Miniatura redondeada de cualquier entidad; si no hay imagen, su ícono. */
export function Thumb({ folder, id, size = 40 }: { folder: ArtFolder; id: string; size?: number }) {
  const { data, progress } = useSaga();
  const art = artFor(data.saga.id, folder, id, !!progress.spoilers);
  const style = { width: `${size}px`, height: `${size}px` };
  if (art) return <img class="thumb" src={art} style={style} width={size} height={size} alt="" loading="lazy" decoding="async" />;
  return (
    <span class="thumb thumb-icon" style={style} aria-hidden="true">
      <Icon name={fallback[folder]} size={Math.round(size * 0.55)} />
    </span>
  );
}
