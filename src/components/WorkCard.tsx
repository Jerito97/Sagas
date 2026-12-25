import { Link } from 'wouter-preact';
import type { Work } from '../core/schema';
import type { Calendar } from '../core/calendar';
import { t, formatDate } from '../i18n/en';
import { WorkArt } from './WorkArt';
import { Badge } from './ui';
import { Icon } from './Icon';
import { SeenButton } from './SeenButton';
import { Stars } from './YourTake';
import { useSaga } from '../app/saga-context';

export function workYears(w: Work, cal: Calendar): string | null {
  return w.inUniverseStart === null || w.inUniverseEnd === null ? null : cal.range(w.inUniverseStart, w.inUniverseEnd);
}

export function VerdictBadge({ work }: { work: Work }) {
  if (work.authorNote?.verdict) {
    const v = work.authorNote.verdict;
    return <Badge tone={v === 'essential' || v === 'recommended' ? 'amber' : 'dim'}>{t.verdict[v]}</Badge>;
  }
  if (work.entryPoint) return <Badge tone="accent">{t.works.entryPoint}</Badge>;
  return null;
}

export function WorkCard({
  work,
  href,
  cal,
  seen,
  sagaId,
  index,
}: {
  work: Work;
  href: string;
  cal: Calendar;
  seen: boolean;
  sagaId: string;
  index?: number;
}) {
  const years = workYears(work, cal);
  const rating = useSaga().progress.ratings?.[work.id];
  return (
    <article class={`work-card ${seen ? 'is-seen' : ''}`}>
      <Link href={href} class="work-card-link">
        <div class="work-card-art">
          <WorkArt work={work} />
          {index !== undefined && <span class="work-card-index mono">{String(index).padStart(2, '0')}</span>}
        </div>
        <div class="work-card-body">
          <div class="work-card-top">
            <h3 class="work-card-title">{work.title}</h3>
            <VerdictBadge work={work} />
          </div>
          <p class="work-card-meta">
            {t.typeSingular[work.type]} · {t.continuity[work.continuity]}
            {work.needsReview && (
              <span class="review-dot" title={t.works.needsReview}>
                <Icon name="alert" size={13} />
              </span>
            )}
          </p>
          <p class="work-card-meta mono">{years ?? t.works.noFixedPlace}</p>
          <p class="work-card-meta mono dim">
            <Icon name="calendar" size={13} /> {formatDate(work.releaseDate)}
          </p>
          {rating ? <Stars value={rating} /> : null}
        </div>
      </Link>
      <SeenButton sagaId={sagaId} work={work} seen={seen} compact />
    </article>
  );
}
