import { Link } from 'wouter-preact';
import { useSaga } from '../app/saga-context';
import { Chips, Header } from '../components/ui';
import { SpoilerToggle } from '../components/SpoilerToggle';
import { EventCard } from '../components/EventCard';
import { Icon } from '../components/Icon';
import { useSessionState } from '../core/session-state';
import type { Continuity, TimelineEvent, Work } from '../core/schema';
import { t } from '../i18n/en';

type Item =
  | { kind: 'event'; year: number; order: number; eraId: string | null; ev: TimelineEvent }
  | { kind: 'work'; year: number; order: number; eraId: string | null; w: Work };

export function Timeline() {
  const { data, progress } = useSaga();
  const { saga, timeline, works, eras, calendar } = data;
  const spoilers = !!progress.spoilers;
  const [mode, setMode] = useSessionState<'events' | 'both'>(`${saga.id}:tl:mode`, 'events');
  const [scope, setScope] = useSessionState<'all' | 'major'>(`${saga.id}:tl:scope`, 'all');
  const [cont, setCont] = useSessionState<Continuity>(`${saga.id}:tl:cont`, 'canon');

  const continuities = (['canon', 'legends'] as const).filter(
    (c) => timeline.some((e) => e.continuity === c) || (mode === 'both' && works.some((w) => w.continuity === c)),
  );

  const items: Item[] = [
    ...timeline
      .filter((ev) => ev.continuity === cont && (scope === 'all' || ev.importance === 'major'))
      .map((ev) => ({ kind: 'event' as const, year: ev.year, order: ev.order ?? 0, eraId: ev.eraId, ev })),
    ...(mode === 'both'
      ? works
          .filter((w) => w.continuity === cont && w.inUniverseStart !== null && !w.fringe && (scope === 'all' || w.essential))
          .map((w) => ({ kind: 'work' as const, year: w.inUniverseStart!, order: (w.chronoOrder ?? 0) + 0.01, eraId: w.era, w }))
      : []),
  ].sort((a, b) => a.year - b.year || a.order - b.order);

  const sections = [
    ...eras.filter((e) => e.continuity === cont).sort((a, b) => a.start - b.start).map((era) => ({ era, list: items.filter((i) => i.eraId === era.id) })),
    { era: null, list: items.filter((i) => !i.eraId || !eras.some((e) => e.id === i.eraId)) },
  ].filter((s) => s.list.length);

  const jump = (id: string) => document.getElementById(`era-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <main class="page">
      <Header title={t.timeline.title} back={`/${saga.id}`} />
      <div class="filters">
        {continuities.length > 1 && (
          <Chips
            label={t.timeline.continuity}
            value={cont}
            onChange={setCont}
            options={continuities.map((c) => ({ value: c, label: t.continuity[c] }))}
          />
        )}
        <Chips
          label={t.timeline.title}
          value={mode}
          onChange={setMode}
          options={[
            { value: 'events', label: t.timeline.events },
            { value: 'both', label: t.timeline.eventsAndWorks },
          ]}
        />
        <div class="tree-toolbar">
          <Chips
            label={t.timeline.major}
            value={scope}
            onChange={setScope}
            options={[
              { value: 'all', label: t.timeline.all },
              { value: 'major', label: t.timeline.major },
            ]}
          />
          <SpoilerToggle sagaId={saga.id} on={spoilers} />
        </div>
        {sections.length > 1 && (
          <div class="chips era-jump" role="navigation" aria-label={t.timeline.jumpTo}>
            {sections.map((s) => (
              <button class="chip" onClick={() => jump(s.era?.id ?? 'none')}>
                {s.era?.name ?? t.timeline.noEra}
              </button>
            ))}
          </div>
        )}
      </div>

      {!sections.length && <p class="empty">{t.timeline.empty}</p>}

      {sections.map(({ era, list }) => {
        const years = [...new Set(list.map((i) => i.year))];
        return (
          <section class="tl-era" id={`era-${era?.id ?? 'none'}`}>
            <header class="tl-era-head">
              <h2 class="era-title">{era?.name ?? t.timeline.noEra}</h2>
              {era && <span class="mono dim">{calendar.range(era.start, era.end)}</span>}
            </header>
            {era?.description && <p class="era-desc dim">{era.description}</p>}
            <ol class="tl">
              {years.map((y) => (
                <li class="tl-year">
                  <span class="tl-year-label mono">{calendar.year(y)}</span>
                  <div class="tl-items">
                    {list
                      .filter((i) => i.year === y)
                      .map((i) =>
                        i.kind === 'event' ? (
                          <EventCard ev={i.ev} data={data} spoilers={spoilers} />
                        ) : (
                          <Link href={`/${saga.id}/works/${i.w.id}`} class="tl-work">
                            <Icon name={i.w.type} size={16} />
                            <span>
                              <span class="tl-work-type">{t.typeSingular[i.w.type]}</span> {i.w.title}
                            </span>
                            {progress.seen[i.w.id] && <Icon name="check" size={14} class="tl-work-seen" />}
                          </Link>
                        ),
                      )}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        );
      })}
    </main>
  );
}
