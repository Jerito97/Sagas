import { Link } from 'wouter-preact';
import type { TimelineEvent } from '../core/schema';
import type { SagaData } from '../core/data';
import { Icon } from './Icon';
import { t } from '../i18n/en';

export function EventCard({ ev, data, spoilers, showYear }: { ev: TimelineEvent; data: SagaData; spoilers: boolean; showYear?: boolean }) {
  const base = `/${data.saga.id}`;
  const years = ev.yearEnd !== undefined && ev.yearEnd !== ev.year ? data.calendar.range(ev.year, ev.yearEnd) : data.calendar.year(ev.year);
  if (ev.spoiler && !spoilers) {
    return (
      <article class="event-card is-hidden">
        {showYear && <p class="mono event-year">{years}</p>}
        <p class="event-title dim">
          <Icon name="eye" size={16} /> {t.timeline.hidden}
        </p>
        <p class="dim small-note">{t.timeline.hiddenHint}</p>
      </article>
    );
  }
  const works = (ev.works ?? []).map((id) => data.worksById.get(id)).filter((w) => !!w);
  const chars = (ev.characters ?? []).map((id) => data.charactersById.get(id)).filter((c) => !!c);
  return (
    <article class={`event-card ${ev.importance === 'major' ? 'is-major' : ''}`}>
      {showYear && <p class="mono event-year">{years}</p>}
      <h3 class="event-title">
        {ev.title}
        {ev.needsReview && <Icon name="alert" size={14} class="review-dot" />}
      </h3>
      <p class="event-desc">{ev.description}</p>
      {(works.length > 0 || chars.length > 0) && (
        <div class="event-links">
          {works.map((w) => (
            <Link href={`${base}/works/${w!.id}`} class="tag tag-work">
              {w!.title}
            </Link>
          ))}
          {chars.map((c) => (
            <Link href={`${base}/characters/${c!.id}`} class="tag">
              {c!.name}
            </Link>
          ))}
        </div>
      )}
      {ev.needsReview && ev.reviewNote && <p class="dim small-note">{ev.reviewNote}</p>}
    </article>
  );
}
