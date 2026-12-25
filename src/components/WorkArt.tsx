import { artFor } from '../core/art';
import { useSaga } from '../app/saga-context';
import type { Work } from '../core/schema';
import { Icon } from './Icon';

/** Ilustración de la obra; una obra recién cargada, sin ilustración todavía, muestra el ícono de su tipo. */
export function WorkArt({ work, size = 88 }: { work: Work; size?: number }) {
  const art = artFor(useSaga().data.saga.id, 'works', work.id);
  if (art) return <img class="work-art art-img" src={art} width={size} height={size} alt="" loading="lazy" decoding="async" />;
  return (
    <span class="work-art work-art-empty" style={{ width: `${size}px`, height: `${size}px` }} aria-hidden="true">
      <Icon name={work.type === 'book' ? 'glossary' : work.type} size={Math.round(size * 0.4)} />
    </span>
  );
}
