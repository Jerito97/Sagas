import { useMemo } from 'preact/hooks';
import { useLocation } from 'wouter-preact';
import { useSaga } from '../app/saga-context';
import { Chips, Header, Select } from '../components/ui';
import { Icon } from '../components/Icon';
import { WorkCard } from '../components/WorkCard';
import { t } from '../i18n/en';
import { compareInUniverse, compareRelease } from '../core/orders';
import type { Continuity, Work, WorkType } from '../core/schema';
import { useSessionState } from '../core/session-state';

type Status = 'all' | 'todo' | 'done';
type Sort = 'story' | 'release' | 'newest' | 'title' | 'rating';

export function Works() {
  const [, navigate] = useLocation();
  const { data, progress } = useSaga();
  const { saga, works, eras, calendar } = data;
  const [type, setType] = useSessionState<WorkType | 'all'>(`${saga.id}:works:type`, 'all');
  const [cont, setCont] = useSessionState<Continuity | 'all'>(`${saga.id}:works:cont`, 'canon');
  const [era, setEra] = useSessionState<string>(`${saga.id}:works:era`, 'all');
  const [status, setStatus] = useSessionState<Status>(`${saga.id}:works:status`, 'all');
  const [sort, setSort] = useSessionState<Sort>(`${saga.id}:works:sort`, 'story');
  const stars = (w: Work) => progress.ratings?.[w.id] ?? 0;
  const compare: Record<Sort, (a: Work, b: Work) => number> = {
    story: compareInUniverse,
    release: compareRelease,
    newest: (a, b) => compareRelease(b, a),
    title: (a, b) => a.title.localeCompare(b.title),
    rating: (a, b) => stars(b) - stars(a) || compareInUniverse(a, b),
  };

  const typeOptions = useMemo(
    () => [
      { value: 'all' as const, label: t.works.all },
      ...saga.workTypes.filter((ty) => works.some((w) => w.type === ty)).map((ty) => ({ value: ty, label: t.typePlural[ty] })),
    ],
    [saga, works],
  );
  const contOptions = [
    { value: 'all' as const, label: t.works.allContinuities },
    ...(['canon', 'legends', 'non-canon'] as const)
      .filter((c) => works.some((w) => w.continuity === c))
      .map((c) => ({ value: c, label: t.continuity[c] })),
  ];
  const eraOptions = [
    { value: 'all', label: t.works.allEras },
    ...eras.filter((e) => cont === 'all' || e.continuity === cont).map((e) => ({ value: e.id, label: e.name })),
  ];
  const eraValue = eraOptions.some((o) => o.value === era) ? era : 'all';

  const list = works
    .filter(
      (w) =>
        (type === 'all' || w.type === type) &&
        (cont === 'all' || w.continuity === cont) &&
        (eraValue === 'all' || w.era === eraValue) &&
        (status === 'all' || (status === 'done') === !!progress.seen[w.id]),
    )
    .sort(compare[sort]);
  const unseen = list.filter((w) => !progress.seen[w.id]);
  const surprise = () => navigate(`/${saga.id}/works/${unseen[Math.floor(Math.random() * unseen.length)].id}`);

  return (
    <main class="page">
      <Header title={t.works.title} back={`/${saga.id}`} />
      <div class="filters">
        <Chips label={t.labels.type} options={typeOptions} value={type} onChange={setType} />
        <div class="filter-row">
          <Select label={t.labels.continuity} options={contOptions} value={cont} onChange={setCont} />
          <Select label={t.labels.era} options={eraOptions} value={eraValue} onChange={setEra} />
          <Select label={t.works.status} options={(['all', 'todo', 'done'] as const).map((value) => ({ value, label: t.works.statuses[value] }))} value={status} onChange={setStatus} />
          <Select label={t.works.sort} options={(['story', 'release', 'newest', 'title', 'rating'] as const).map((value) => ({ value, label: t.works.sorts[value] }))} value={sort} onChange={setSort} />
        </div>
        <div class="count-row">
          <p class="count mono">{t.works.count(list.length)}</p>
          {unseen.length > 1 && (
            <button class="link-btn" onClick={surprise}>
              <Icon name="shuffle" size={16} /> {t.works.surprise}
            </button>
          )}
        </div>
      </div>
      <div class="list">
        {list.map((w) => (
          <WorkCard
            key={w.id}
            work={w}
            href={`/${saga.id}/works/${w.id}`}
            cal={calendar}
            seen={!!progress.seen[w.id]}
            sagaId={saga.id}
          />
        ))}
        {!list.length && <p class="empty">{t.works.empty}</p>}
      </div>
    </main>
  );
}
