import { setSpoilers } from '../core/storage';
import { t } from '../i18n/en';
import { Icon } from './Icon';

export function SpoilerToggle({ sagaId, on }: { sagaId: string; on: boolean }) {
  return (
    <button class={`spoiler-toggle ${on ? 'is-on' : ''}`} aria-pressed={on} onClick={() => setSpoilers(sagaId, !on)}>
      <Icon name="eye" size={16} /> {on ? t.spoilers.on : t.spoilers.off}
    </button>
  );
}
