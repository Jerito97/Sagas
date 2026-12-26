import type { ComponentChildren } from 'preact';
import { useSaga } from '../app/saga-context';
import { Badge, Header, Panel } from '../components/ui';
import { Icon } from '../components/Icon';
import { EntryGlyph } from '../components/EntryGlyph';
import { FavButton } from '../components/FavButton';
import { LinkRows, type RowItem } from '../components/LinkRows';
import { Backdrop, FullArt } from '../components/FullArt';
import { fullArtFor } from '../core/art';
import { SpoilerToggle } from '../components/SpoilerToggle';
import { backlinks, resolveRef, shown, type EncyclopediaKind } from '../core/entities';
import { compareInUniverse } from '../core/orders';
import { t } from '../i18n/en';
import { vocab } from '../i18n/vocab';

export function EntryDetail({ kind, id }: { kind: EncyclopediaKind; id: string }) {
  const { data, progress } = useSaga();
  const spoilers = !!progress.spoilers;
  const base = `/${data.saga.id}`;
  const back = `${base}/explore/${kind}`;
  const e = data[kind].find((x) => x.id === id);
  const v = vocab(data.saga);
  const enc = v.encyclopedia;

  if (!e) {
    return (
      <main class="page">
        <Header title={enc.kinds[kind]} back={back} />
        <p class="empty">{enc.notFound}</p>
      </main>
    );
  }

  if (!shown(e, spoilers)) {
    return (
      <main class="page detail">
      <Backdrop folder={kind} id={e.id} />
        <Header title={enc.singular[kind]} back={back} />
        <Panel>
          <p class="dim">{enc.spoilerEntry}</p>
          <div class="spoiler-bar">
            <SpoilerToggle sagaId={data.saga.id} on={spoilers} />
          </div>
        </Panel>
      </main>
    );
  }

  const labels = { ...t.typeSingular, ...v.refKinds };
  const cal = data.calendar;
  const char = (cid: string) => data.charactersById.get(cid);
  const linkList = (items: RowItem[]) => <LinkRows items={items} />;
  const people = (ids: string[]) =>
    linkList(ids.map(char).filter((c) => !!c).map((c) => ({ href: `${base}/characters/${c!.id}`, title: c!.name, art: { folder: 'characters' as const, id: c!.id } })));

  const facts: [string, ComponentChildren][] = [];
  if ('region' in e && e.region) facts.push([enc.region, e.region]);
  if ('terrain' in e && e.terrain) facts.push([enc.terrain, e.terrain]);
  if (kind === 'factions' && 'kind' in e) facts.push([enc.kind, enc.factionKinds[e.kind as keyof typeof enc.factionKinds]]);
  if (kind === 'ships' && 'kind' in e) facts.push([enc.kind, enc.shipKinds[e.kind as keyof typeof enc.shipKinds]]);
  if ('category' in e) facts.push([enc.category, enc.categories[e.category]]);
  if ('founded' in e && e.founded !== undefined) facts.push([enc.founded, <span class="mono">{cal.year(e.founded)}</span>]);
  if ('dissolved' in e && e.dissolved !== undefined) facts.push([enc.dissolved, <span class="mono">{cal.year(e.dissolved)}</span>]);
  if ('model' in e && e.model) facts.push([enc.model, e.model]);
  if ('manufacturer' in e && e.manufacturer) facts.push([enc.manufacturer, e.manufacturer]);

  const leaders = 'leaders' in e ? e.leaders ?? [] : [];
  const owners = 'owners' in e ? e.owners ?? [] : [];
  const usedBy = ('factions' in e ? e.factions ?? [] : []).map((f) => resolveRef(data, f, labels)).filter((r) => !!r);
  const natives = kind === 'planets' ? data.characters.filter((c) => c.homeworld === e.id) : [];
  const members = kind === 'factions' ? data.characters.filter((c) => c.affiliations?.includes(e.id)) : [];
  const works = (e.appearsIn ?? []).map((w) => data.worksById.get(w)!).filter(Boolean).sort(compareInUniverse);
  const related = (e.related ?? []).map((r) => resolveRef(data, r, labels)).filter((r) => !!r && (spoilers || !r.spoiler));
  const relatedIds = new Set([...(e.related ?? []), ...leaders, ...owners]);
  const mentioned = backlinks(data, e.id).filter((b) => shown(b.entry, spoilers) && !relatedIds.has(b.entry.id));

  const full = fullArtFor(data.saga.id, kind, e.id, spoilers);

  return (
    <main class="page detail">
      <Header title={enc.kinds[kind]} back={back} right={<FavButton id={e.id} name={e.name} />} />
      {full && <FullArt src={full} alt={e.name} />}
      <div class={full ? 'detail-hero no-thumb' : 'detail-hero'}>
        {!full && <EntryGlyph kind={kind} id={e.id} terrain={'terrain' in e ? e.terrain : undefined} size={104} />}
        <div class="detail-head">
          <p class="detail-kicker mono">{enc.singular[kind]}</p>
          <h2 class="detail-title">{e.name}</h2>
          <div class="badges-row">
            <Badge tone={e.continuity === 'canon' ? 'accent' : 'dim'}>{e.continuity === 'both' ? `${t.continuity.canon} · ${t.continuity.legends}` : t.continuity[e.continuity]}</Badge>
          </div>
        </div>
      </div>

      {e.spoilerSummary && (
        <div class="spoiler-bar">
          <SpoilerToggle sagaId={data.saga.id} on={spoilers} />
        </div>
      )}

      {facts.length > 0 && (
        <Panel>
          <dl class="facts">
            {facts.map(([k, v]) => (
              <div>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </Panel>
      )}

      <Panel>
        <p class="summary">{e.summary}</p>
        {spoilers && e.spoilerSummary && <p class="summary spoiler-text">{e.spoilerSummary}</p>}
      </Panel>

      {e.authorNote?.text && (
        <Panel class="author-note" title={t.works.authorNote}>
          <p>{e.authorNote.text}</p>
        </Panel>
      )}

      {leaders.length > 0 && <Panel title={enc.leaders}>{people(leaders)}</Panel>}
      {owners.length > 0 && <Panel title={enc.owners}>{people(owners)}</Panel>}
      {usedBy.length > 0 && <Panel title={enc.usedBy}>{linkList(usedBy.map((r) => ({ href: r!.href, title: r!.title, art: r!.folder && { folder: r!.folder, id: r!.id } })))}</Panel>}
      {natives.length > 0 && <Panel title={enc.natives}>{people(natives.map((c) => c.id))}</Panel>}
      {members.length > 0 && <Panel title={enc.members}>{people(members.map((c) => c.id))}</Panel>}

      {works.length > 0 && (
        <Panel title={enc.seenIn}>{linkList(works.map((w) => ({ href: `${base}/works/${w.id}`, title: w.title, extra: t.typeSingular[w.type], art: { folder: 'works', id: w.id } })))}</Panel>
      )}

      {related.length > 0 && <Panel title={enc.related}>{linkList(related.map((r) => ({ href: r!.href, title: r!.title, extra: r!.kind, art: r!.folder && { folder: r!.folder, id: r!.id } })))}</Panel>}

      {mentioned.length > 0 && (
        <Panel title={enc.mentionedIn}>
          {linkList(mentioned.map((b) => ({ href: `${base}/explore/${b.kind}/${b.entry.id}`, title: b.entry.name, extra: enc.singular[b.kind], art: { folder: b.kind, id: b.entry.id } })))}
        </Panel>
      )}

      {(e.needsReview || e.reviewNote) && (
        <Panel class={e.needsReview ? 'review-panel' : 'note-panel'}>
          {e.needsReview && (
            <p class="review-title">
              <Icon name="alert" size={16} /> {t.works.needsReview}
            </p>
          )}
          {e.reviewNote && <p class="dim">{e.reviewNote}</p>}
        </Panel>
      )}
    </main>
  );
}
