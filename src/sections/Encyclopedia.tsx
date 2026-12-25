import { Link } from 'wouter-preact';
import { useSaga } from '../app/saga-context';
import { Chips, Header, Panel } from '../components/ui';
import { LinkRows } from '../components/LinkRows';
import { EntryGlyph } from '../components/EntryGlyph';
import { SpoilerToggle } from '../components/SpoilerToggle';
import { useSessionState } from '../core/session-state';
import { encyclopediaKinds, shown, type EncyclopediaEntry, type EncyclopediaKind } from '../core/entities';
import { dailyPick } from '../core/daily';
import type { SagaData } from '../core/data';
import { Region } from '../core/schema/encyclopedia';
import { t } from '../i18n/en';
import { vocab, type Vocab } from '../i18n/vocab';

const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/** Portada: las cuatro colecciones con su cantidad. */
export function EncyclopediaHub() {
  const { data, progress } = useSaga();
  const v = vocab(data.saga);
  const count = (k: EncyclopediaKind) => data[k].filter((x) => shown(x, !!progress.spoilers)).length;
  const base = `/${data.saga.id}`;
  return (
    <main class="page">
      <Header title={t.encyclopedia.title} back={base} />
      <Panel>
        <LinkRows
          items={encyclopediaKinds
            .filter((k) => data[k].length > 0)
            .map((k) => ({
              href: `${base}/explore/${k}`,
              title: `${v.encyclopedia.kinds[k]} · ${count(k)}`,
              extra: v.encyclopedia.kindSub[k],
              art: { folder: k, id: dailyPick(data[k].filter((x) => shown(x, !!progress.spoilers)), new Date())?.id ?? '' },
            }))}
        />
      </Panel>
    </main>
  );
}

/** Grupo de una entrada en la lista, en el orden en que se muestran los grupos. */
function grouping(kind: EncyclopediaKind, e: Vocab['encyclopedia'], present: string[]): { groups: string[]; of: (e: EncyclopediaEntry) => string; label: (g: string) => string } {
  switch (kind) {
    case 'planets':
      return {
        groups: [...Region.options, ...present.filter((r) => !(Region.options as readonly string[]).includes(r) && r), ''],
        of: (x) => ('region' in x && x.region) || '',
        label: (g) => g || e.unknownRegion,
      };
    case 'factions':
      return { groups: Object.keys(e.factionKinds), of: (x) => ('kind' in x ? x.kind : 'other'), label: (g) => e.factionKinds[g as keyof typeof e.factionKinds] };
    case 'ships':
      return { groups: Object.keys(e.shipKinds), of: (x) => ('kind' in x ? x.kind : 'other'), label: (g) => e.shipKinds[g as keyof typeof e.shipKinds] };
    case 'glossary':
      return { groups: Object.keys(e.categories), of: (x) => ('category' in x ? x.category : 'other'), label: (g) => e.categories[g as keyof typeof e.categories] };
  }
}

/** Línea secundaria de cada fila. */
export function entrySub(data: SagaData, kind: EncyclopediaKind, x: EncyclopediaEntry): string {
  const cal = data.calendar;
  if (kind === 'planets') return ('terrain' in x && x.terrain) || '';
  if (kind === 'factions' && 'founded' in x) {
    if (x.founded !== undefined && x.dissolved !== undefined) return cal.range(x.founded, x.dissolved);
    if (x.founded !== undefined) return `${t.encyclopedia.founded} ${cal.year(x.founded)}`;
    if (x.dissolved !== undefined) return `${t.encyclopedia.dissolved} ${cal.year(x.dissolved)}`;
    return '';
  }
  if (kind === 'ships' && 'model' in x) return x.model ?? '';
  return '';
}

export function EncyclopediaList({ kind }: { kind: EncyclopediaKind }) {
  const { data, progress } = useSaga();
  const spoilers = !!progress.spoilers;
  const base = `/${data.saga.id}`;
  const [q, setQ] = useSessionState(`${data.saga.id}:enc:${kind}:q`, '');
  const [group, setGroup] = useSessionState(`${data.saga.id}:enc:${kind}:group`, 'all');
  const v = vocab(data.saga);
  const all = data[kind];
  const g = grouping(kind, v.encyclopedia, [...new Set(all.map((x) => ('region' in x && x.region) || ''))]);
  const visibleAll = all.filter((x) => shown(x, spoilers));
  const hidden = all.length - visibleAll.length;
  const needle = norm(q.trim());
  const list = visibleAll.filter((x) => (group === 'all' || g.of(x) === group) && (!needle || norm(x.name).includes(needle)));
  const present = g.groups.filter((k) => visibleAll.some((x) => g.of(x) === k));

  return (
    <main class="page">
      <Header title={v.encyclopedia.kinds[kind]} back={`${base}/explore`} />
      <div class="filters">
        <input
          class="search-input"
          type="search"
          placeholder={t.encyclopedia.search}
          aria-label={t.encyclopedia.search}
          value={q}
          onInput={(e) => setQ((e.target as HTMLInputElement).value)}
        />
        {present.length > 1 && (
          <Chips label={v.encyclopedia.kinds[kind]} value={group} onChange={setGroup} options={[{ value: 'all', label: t.encyclopedia.all }, ...present.map((k) => ({ value: k, label: g.label(k) }))]} />
        )}
        <p class="count mono">{t.encyclopedia.count(list.length)}</p>
      </div>
      {present
        .filter((k) => list.some((x) => g.of(x) === k))
        .map((k) => (
          <section class="entry-group">
            <h2 class="era-head-title entry-group-title">{g.label(k)}</h2>
            <div class="list">
              {list
                .filter((x) => g.of(x) === k)
                .sort((a, b) => a.name.localeCompare(b.name))
                .map((x) => {
                  const sub = entrySub(data, kind, x);
                  return (
                    <Link href={`${base}/explore/${kind}/${x.id}`} class={`entry-row ${kind === 'glossary' ? 'is-term' : ''}`}>
                      <EntryGlyph kind={kind} id={x.id} terrain={'terrain' in x ? x.terrain : undefined} size={56} />
                      <span class="entry-row-text">
                        <span class="entry-row-title">{x.name}</span>
                        {kind === 'glossary' ? <span class="entry-row-def">{x.summary}</span> : sub && <span class="entry-row-sub mono">{sub}</span>}
                      </span>
                    </Link>
                  );
                })}
            </div>
          </section>
        ))}
      {!list.length && <p class="empty">{t.encyclopedia.empty}</p>}
      {hidden > 0 && (
        <div class="spoiler-bar">
          <p class="dim small-note">{t.encyclopedia.hidden(hidden)}</p>
          <SpoilerToggle sagaId={data.saga.id} on={spoilers} />
        </div>
      )}
    </main>
  );
}
