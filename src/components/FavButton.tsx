import { useSaga } from '../app/saga-context';
import { toggleFavorite } from '../core/storage';
import { t } from '../i18n/en';
import { Icon } from './Icon';

/** Corazón de la barra superior de cada ficha. */
export function FavButton({ id, name }: { id: string; name: string }) {
  const { data, progress } = useSaga();
  const on = !!progress.favorites?.[id];
  return (
    <button class={`icon-btn fav-btn ${on ? 'is-on' : ''}`} aria-pressed={on} aria-label={`${t.favorites.toggle}: ${name}`} onClick={() => toggleFavorite(data.saga.id, id)}>
      <Icon name="heart" />
    </button>
  );
}
