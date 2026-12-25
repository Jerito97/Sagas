import { useSaga } from '../app/saga-context';
import { setNote, setRating } from '../core/storage';
import { t } from '../i18n/en';
import { Panel } from './ui';

export function Stars({ value }: { value: number }) {
  return (
    <span class="stars" role="img" aria-label={t.take.outOf(value)}>
      {'★'.repeat(value)}
      <span class="stars-off">{'★'.repeat(5 - value)}</span>
    </span>
  );
}

/** Puntaje y nota personales de una obra. Quedan solo en el dispositivo (y en el respaldo). */
export function YourTake({ workId }: { workId: string }) {
  const { data, progress } = useSaga();
  const rating = progress.ratings?.[workId] ?? 0;
  return (
    <Panel title={t.take.title}>
      <div class="rate" role="group" aria-label={t.take.rating}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button class={n <= rating ? 'is-on' : ''} aria-pressed={n === rating} aria-label={t.take.outOf(n)} onClick={() => setRating(data.saga.id, workId, n === rating ? 0 : n)}>
            ★
          </button>
        ))}
      </div>
      <textarea
        class="note-input"
        rows={2}
        maxLength={2000}
        placeholder={t.take.placeholder}
        aria-label={t.take.note}
        defaultValue={progress.notes?.[workId] ?? ''}
        onChange={(e) => setNote(data.saga.id, workId, (e.target as HTMLTextAreaElement).value)}
      />
      <p class="dim small-note">{t.take.private}</p>
    </Panel>
  );
}
