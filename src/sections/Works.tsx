import { useMemo } from 'preact/hooks';
import { useSaga } from '../app/saga-context';
import { Chips, Header, Select } from '../components/ui';
import { WorkCard } from '../components/WorkCard';
import { t } from '../i18n/en';
import { compareInUniverse } from '../core/orders';
import type { Continuity, WorkType } from '../core/schema';
import { useSessionState } from '../core/session-state';

export function Works() {
  const { data, progress } = useSaga();
  const { saga, works, eras, calendar } = data;
  const [type, setType] = useSessionState<WorkType | 'all'>(`${saga.id}:works:type`, 'all');
  const [cont, setCont] = useSessionState<Continuity | 'all'>(`${saga.id}:works:cont`, 'canon');
  const [era, setEra] = useSessionState<string>(`${saga.id}:works:era`, 'all');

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
        (eraValue === 'all' || w.era === eraValue),
    )
    .sort(compareInUniverse);

  return (
    <main class="page">
      <Header title={t.works.title} back={`/${saga.id}`} />
      <div class="filters">
        <Chips label={t.labels.type} options={typeOptions} value={type} onChange={setType} />
        <div class="filter-row">
          <Select label={t.labels.continuity} options={contOptions} value={cont} onChange={setCont} />
          <Select label={t.labels.era} options={eraOptions} value={eraValue} onChange={setEra} />
        </div>
        <p class="count mono">{t.works.count(list.length)}</p>
      </div>
      <div class="list">
        {list.map((w) => (
          <WorkCard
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
