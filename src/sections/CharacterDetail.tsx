import { Link } from 'wouter-preact';
import { useSaga } from '../app/saga-context';
import { Badge, Header, Panel } from '../components/ui';
import { Avatar } from '../components/Avatar';
import { FavButton } from '../components/FavButton';
import { LinkRows } from '../components/LinkRows';
import { Thumb } from '../components/Thumb';
import { Backdrop, FullArt } from '../components/FullArt';
import { fullArtFor } from '../core/art';
import { Icon } from '../components/Icon';
import { SpoilerToggle } from '../components/SpoilerToggle';
import { EventCard } from '../components/EventCard';
import { hiddenCount, kinOf, visible, type Link as KinLink } from '../core/relations';
import { compareInUniverse } from '../core/orders';
import { t } from '../i18n/en';
import { vocab } from '../i18n/vocab';

export function CharacterDetail({ id }: { id: string }) {
  const { data, progress } = useSaga();
  const { saga, charactersById, worksById, relations, trees, calendar } = data;
  const spoilers = !!progress.spoilers;
  const c = charactersById.get(id);
  const base = `/${saga.id}`;

  if (!c) {
    return (
      <main class="page">
        <Header title={t.characters.title} back={`${base}/characters`} />
        <p class="empty">{t.characters.notFound}</p>
      </main>
    );
  }

  const kin = kinOf(c.id, visible(relations, spoilers));
  const hidden = spoilers ? 0 : hiddenCount(relations.filter((r) => r.from === c.id || r.to === c.id), new Set(charactersById.keys()));
  const aliases = [...(c.aliases ?? []), ...(spoilers ? c.spoilerAliases ?? [] : [])];
  const works = c.appearsIn.map((w) => worksById.get(w)!).filter(Boolean).sort(compareInUniverse);
  const planet = c.homeworld ? data.planets.find((p) => p.id === c.homeworld) : undefined;
  const ships = data.ships.filter((sh) => sh.owners?.includes(c.id) && (spoilers || !sh.spoiler));
  const inTrees = trees.filter((tr) => tr.members.includes(c.id));
  const hasSpoilerContent = !!(c.spoilerAliases?.length || c.spoilerSummary || relations.some((r) => r.spoiler && (r.from === c.id || r.to === c.id)));

  const person = (cid: string, extra?: string) => {
    const p = charactersById.get(cid);
    if (!p) return null;
    return (
      <li>
        <Link href={`${base}/characters/${cid}`}>
          <Thumb folder="characters" id={cid} size={34} />
          {p.name}
        </Link>
        {extra && <span class="dim"> · {extra}</span>}
      </li>
    );
  };
  const links = (title: string, list: KinLink[]) =>
    list.length > 0 && (
      <div class="kin-group">
        <h3 class="kin-title">{title}</h3>
        <ul class="kin-list">{list.map((l) => person(l.id, l.rel.adoptive ? t.characters.adoptive : l.rel.note))}</ul>
      </div>
    );

  const family = [kin.parents, kin.partners, kin.children].some((l) => l.length) || kin.siblings.length > 0;
  const training = kin.masters.length + kin.apprentices.length > 0;

  const full = fullArtFor(saga.id, 'characters', c.id, spoilers);

  return (
    <main class="page detail">
      <Backdrop folder="characters" id={c.id} />
      <Header title={t.characters.title} back={`${base}/characters`} right={<FavButton id={c.id} name={c.name} />} />
      {full && <FullArt src={full} alt={c.name} />}
      <div class={full ? 'detail-hero no-thumb' : 'detail-hero'}>
        {!full && <Avatar character={c} size={112} />}
        <div class="detail-head">
          <h2 class="detail-title">{c.name}</h2>
          {c.role && <p class="detail-meta">{c.role}</p>}
          {aliases.length > 0 && (
            <p class="detail-meta">
              {t.characters.aliases}: {aliases.join(', ')}
            </p>
          )}
        </div>
      </div>

      {hasSpoilerContent && (
        <div class="spoiler-bar">
          <SpoilerToggle sagaId={saga.id} on={spoilers} />
        </div>
      )}

      <Panel>
        <dl class="facts">
          {c.species && (
            <div>
              <dt>{t.characters.species}</dt>
              <dd>{c.species}</dd>
            </div>
          )}
          {c.homeworld && (
            <div>
              <dt>{vocab(saga).homeworld}</dt>
              <dd>
                {planet ? <Link href={`${base}/explore/planets/${planet.id}`}>{planet.name}</Link> : c.homeworld}
              </dd>
            </div>
          )}
          {c.born !== undefined && (
            <div>
              <dt>{t.characters.born}</dt>
              <dd class="mono">{calendar.year(c.born)}</dd>
            </div>
          )}
          {c.died !== undefined && (
            <div>
              <dt>{t.characters.died}</dt>
              <dd class="mono">{calendar.year(c.died)}</dd>
            </div>
          )}
        </dl>
        {c.affiliations && c.affiliations.length > 0 && (
          <div class="badges-row">
            {c.affiliations.map((a) => {
              const f = data.factions.find((x) => x.id === a);
              return f ? (
                <Link href={`${base}/explore/factions/${f.id}`} class="badge-link">
                  <Badge tone="accent">{f.name}</Badge>
                </Link>
              ) : (
                <Badge tone="accent">{a}</Badge>
              );
            })}
          </div>
        )}
      </Panel>

      <Panel>
        <p class="summary">{c.summary}</p>
        {spoilers && c.spoilerSummary && <p class="summary spoiler-text">{c.spoilerSummary}</p>}
      </Panel>

      {c.authorNote?.text && (
        <Panel class="author-note" title={t.works.authorNote}>
          <p>{c.authorNote.text}</p>
        </Panel>
      )}

      {(family || training || hidden > 0) && (
        <Panel>
          {family && (
            <>
              <h2 class="panel-title">{t.characters.family}</h2>
              {links(t.characters.parents, kin.parents)}
              {links(t.characters.partners, kin.partners)}
              {kin.siblings.length > 0 && (
                <div class="kin-group">
                  <h3 class="kin-title">{t.characters.siblings}</h3>
                  <ul class="kin-list">{kin.siblings.map((s) => person(s))}</ul>
                </div>
              )}
              {links(t.characters.children, kin.children)}
            </>
          )}
          {training && (
            <>
              <h2 class="panel-title">{t.characters.training}</h2>
              {links(t.characters.masters, kin.masters)}
              {links(t.characters.apprentices, kin.apprentices)}
            </>
          )}
          {hidden > 0 && <p class="dim small-note">{t.spoilers.hiddenLinks(hidden)}</p>}
        </Panel>
      )}

      {inTrees.length > 0 && (
        <Panel title={t.characters.inTrees}>
          <ul class="related">
            {inTrees.map((tr) => (
              <li>
                <Link href={`${base}/trees/${tr.id}/${c.id}`}>{tr.name}</Link>
              </li>
            ))}
          </ul>
        </Panel>
      )}

      {data.timeline.some((ev) => ev.characters?.includes(c.id)) && (
        <Panel title={t.timeline.keyEvents}>
          <div class="list compact">
            {data.timeline
              .filter((ev) => ev.characters?.includes(c.id))
              .map((ev) => (
                <EventCard ev={ev} data={data} spoilers={spoilers} showYear />
              ))}
          </div>
        </Panel>
      )}

      {ships.length > 0 && (
        <Panel title={t.characters.ships}>
          <LinkRows items={ships.map((sh) => ({ href: `${base}/explore/ships/${sh.id}`, title: sh.name, extra: sh.model, art: { folder: 'ships', id: sh.id } }))} />
        </Panel>
      )}

      {works.length > 0 && (
        <Panel title={t.characters.appearsIn}>
          <LinkRows items={works.map((w) => ({ href: `${base}/works/${w.id}`, title: w.title, extra: t.typeSingular[w.type], art: { folder: 'works', id: w.id } }))} />
        </Panel>
      )}

      {(c.needsReview || c.reviewNote) && (
        <Panel class={c.needsReview ? 'review-panel' : 'note-panel'}>
          {c.needsReview && (
            <p class="review-title">
              <Icon name="alert" size={16} /> {t.works.needsReview}
            </p>
          )}
          {c.reviewNote && <p class="dim">{c.reviewNote}</p>}
        </Panel>
      )}
    </main>
  );
}
