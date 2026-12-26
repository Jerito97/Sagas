import { useState } from 'preact/hooks';
import { useSaga } from '../app/saga-context';
import { Badge, Header, Panel } from '../components/ui';
import { WorkArt } from '../components/WorkArt';
import { SeenButton } from '../components/SeenButton';
import { VerdictBadge, workYears } from '../components/WorkCard';
import { FavButton } from '../components/FavButton';
import { LinkRows } from '../components/LinkRows';
import { YourTake } from '../components/YourTake';
import { Backdrop, Zoomable } from '../components/FullArt';
import { fullArtFor } from '../core/art';
import { Icon } from '../components/Icon';
import { CharacterRow } from '../components/CharacterRow';
import { EventCard } from '../components/EventCard';
import { t, formatDate } from '../i18n/en';

export function WorkDetail({ id }: { id: string }) {
  const { data, progress } = useSaga();
  const { saga, worksById, erasById, calendar, charactersByWork } = data;
  const [spoilers, setSpoilers] = useState(false);
  const work = worksById.get(id);
  const back = `/${saga.id}/works`;

  if (!work) {
    return (
      <main class="page">
        <Header title={t.works.title} back={back} />
        <p class="empty">{t.works.notFound}</p>
      </main>
    );
  }

  const era = work.era ? erasById.get(work.era) : null;
  const full = fullArtFor(saga.id, 'works', work.id);
  const years = workYears(work, calendar);
  const related = (work.related ?? []).map((r) => worksById.get(r)).filter((w) => !!w);

  return (
    <main class="page detail">
      <Backdrop folder="works" id={work.id} />
      <Header title={t.works.title} back={back} right={<FavButton id={work.id} name={work.title} />} />
      <div class="detail-hero">
        {full ? (
          <Zoomable class="hero-art" src={full} alt={work.title}>
            <img class="work-art art-img" src={full} width={200} height={200} alt="" decoding="async" />
          </Zoomable>
        ) : (
          <WorkArt work={work} size={128} />
        )}
        <div class="detail-head">
          {work.episode && <p class="mono dim">{t.works.episode(work.episode)}</p>}
          <h2 class="detail-title">{work.title}</h2>
          <p class="detail-meta">
            {t.typeSingular[work.type]} · {t.continuity[work.continuity]}
          </p>
          <div class="detail-badges">
            <VerdictBadge work={work} />
            {work.fringe && <Badge tone="dim">{t.works.fringe}</Badge>}
          </div>
        </div>
      </div>

      <SeenButton sagaId={saga.id} work={work} seen={!!progress.seen[work.id]} />

      <Panel>
        <dl class="facts">
          <div>
            <dt>{t.works.inUniverse}</dt>
            <dd class="mono">{years ?? t.works.noFixedPlace}</dd>
          </div>
          {era && (
            <div>
              <dt>{t.labels.era}</dt>
              <dd>{era.name}</dd>
            </div>
          )}
          <div>
            <dt>{work.releaseEnd ? t.works.releaseRange : t.works.release}</dt>
            <dd class="mono">
              {formatDate(work.releaseDate)}
              {work.releaseEnd && ` → ${formatDate(work.releaseEnd)}`}
            </dd>
          </div>
          {work.creators && (
            <div>
              <dt>{t.labels.creators}</dt>
              <dd>{work.creators.join(', ')}</dd>
            </div>
          )}
        </dl>
      </Panel>

      <Panel>
        <p class="summary">{work.summary}</p>
        {work.spoilerSummary && (
          <div class="spoiler">
            <button class="link-btn" onClick={() => setSpoilers(!spoilers)} aria-expanded={spoilers}>
              <Icon name="eye" size={16} /> {spoilers ? t.works.hideSpoilers : t.works.showSpoilers}
            </button>
            {spoilers && <p class="summary spoiler-text">{work.spoilerSummary}</p>}
          </div>
        )}
      </Panel>

      <YourTake key={work.id} workId={work.id} />

      {work.authorNote?.text && (
        <Panel class="author-note" title={t.works.authorNote}>
          <p>{work.authorNote.text}</p>
        </Panel>
      )}

      {work.seasons && work.seasons.length > 0 && (
        <Panel title={t.works.seasons}>
          <ul class="seasons">
            {work.seasons.map((s) => (
              <li>
                <span>
                  {t.works.season(s.n)}
                  {s.title && <span class="dim"> · {s.title}</span>}
                </span>
                <span class="mono dim">
                  {s.inUniverseStart !== undefined && s.inUniverseEnd !== undefined
                    ? `${calendar.range(s.inUniverseStart, s.inUniverseEnd)} · `
                    : ''}
                  {formatDate(s.releaseDate)}
                </span>
              </li>
            ))}
          </ul>
        </Panel>
      )}

      {(work.needsReview || work.reviewNote) && (
        <Panel class={work.needsReview ? 'review-panel' : 'note-panel'}>
          {work.needsReview && (
            <p class="review-title">
              <Icon name="alert" size={16} /> {t.works.needsReview}
            </p>
          )}
          {work.reviewNote && <p class="dim">{work.reviewNote}</p>}
        </Panel>
      )}

      {data.timeline.some((ev) => ev.works?.includes(work.id)) && (
        <Panel title={t.timeline.keyEvents}>
          <div class="list compact">
            {data.timeline
              .filter((ev) => ev.works?.includes(work.id))
              .map((ev) => (
                <EventCard ev={ev} data={data} spoilers={!!progress.spoilers} showYear />
              ))}
          </div>
        </Panel>
      )}

      {(charactersByWork.get(work.id)?.length ?? 0) > 0 && (
        <Panel title={t.characters.inWork}>
          <div class="list compact">
            {charactersByWork
              .get(work.id)!
              .slice()
              .sort((a, b) => a.name.localeCompare(b.name))
              .map((c) => (
                <CharacterRow character={c} href={`/${saga.id}/characters/${c.id}`} />
              ))}
          </div>
        </Panel>
      )}

      {related.length > 0 && (
        <Panel title={t.works.related}>
          <LinkRows items={related.map((r) => ({ href: `/${saga.id}/works/${r.id}`, title: r.title, extra: t.typeSingular[r.type], art: { folder: 'works', id: r.id } }))} />
        </Panel>
      )}
    </main>
  );
}
