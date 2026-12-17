import type { Work } from '../core/schema';
import { toggleSeen } from '../core/storage';
import { t } from '../i18n/es-AR';
import { Icon } from './Icon';

function labels(work: Work) {
  if (work.type === 'book' || work.type === 'comic') return [t.works.markRead, t.works.read];
  if (work.type === 'game') return [t.works.markPlayed, t.works.played];
  return [t.works.markSeen, t.works.seen];
}

export function SeenButton({ sagaId, work, seen, compact }: { sagaId: string; work: Work; seen: boolean; compact?: boolean }) {
  const [mark, done] = labels(work);
  return (
    <button
      class={`seen-btn ${seen ? 'is-seen' : ''} ${compact ? 'is-compact' : ''}`}
      aria-pressed={seen}
      aria-label={`${seen ? done : mark}: ${work.title}`}
      onClick={() => toggleSeen(sagaId, work.id)}
    >
      <Icon name="check" size={compact ? 18 : 20} />
      {!compact && <span>{seen ? done : mark}</span>}
    </button>
  );
}
