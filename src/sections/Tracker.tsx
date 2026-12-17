import { useState } from 'preact/hooks';
import { useSaga } from '../app/saga-context';
import { Bar, Header, Panel, ProgressRing } from '../components/ui';
import { Icon } from '../components/Icon';
import { t } from '../i18n/es-AR';
import { mainStat, pct, statsByContinuity, statsByType } from '../core/stats';
import { exportAll, importAll, resetProgress } from '../core/storage';

export function Tracker() {
  const { data, progress } = useSaga();
  const { saga, works } = data;
  const [msg, setMsg] = useState<string | null>(null);
  const stat = mainStat(works, progress.seen);
  const byType = statsByType(works, progress.seen, saga.workTypes);
  const byCont = statsByContinuity(works, progress.seen);

  function download() {
    const blob = new Blob([exportAll()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `sagas-progreso-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  async function upload(e: Event) {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file) return;
    setMsg(importAll(await file.text()) ? t.progress.imported : t.progress.importError);
    (e.target as HTMLInputElement).value = '';
  }

  return (
    <main class="page">
      <Header title={t.progress.title} back={`/${saga.id}`} />
      <Panel class="tracker-main">
        <ProgressRing value={pct(stat)} size={120} />
        <div>
          <p class="fact-label">{t.home.seenOrRead} · Canon</p>
          <p class="fact-value mono big">
            {stat.done} {t.home.of} {stat.total}
          </p>
        </div>
      </Panel>

      <Panel title={t.progress.byType}>
        <ul class="stat-list">
          {byType.map((s) => (
            <li>
              <div class="stat-row">
                <span>{t.typePlural[s.type]}</span>
                <span class="mono">
                  {s.done}/{s.total}
                </span>
              </div>
              <Bar value={pct(s)} />
            </li>
          ))}
        </ul>
      </Panel>

      <Panel title={t.progress.byContinuity}>
        <ul class="stat-list">
          {byCont.map((s) => (
            <li>
              <div class="stat-row">
                <span>{t.continuity[s.continuity]}</span>
                <span class="mono">
                  {s.done}/{s.total}
                </span>
              </div>
              <Bar value={pct(s)} />
            </li>
          ))}
        </ul>
      </Panel>

      <Panel title={t.progress.backup}>
        <p class="dim">{t.progress.backupText}</p>
        <div class="btn-row">
          <button class="btn btn-primary" onClick={download}>
            <Icon name="download" size={18} /> {t.progress.export}
          </button>
          <label class="btn btn-ghost">
            <Icon name="upload" size={18} /> {t.progress.import}
            <input type="file" accept="application/json,.json" class="sr-only" onChange={upload} />
          </label>
        </div>
        {msg && <p class="mono" role="status">{msg}</p>}
        <button
          class="link-btn danger"
          onClick={() => confirm(t.progress.resetConfirm) && resetProgress(saga.id)}
        >
          <Icon name="trash" size={16} /> {t.progress.reset}
        </button>
      </Panel>
    </main>
  );
}
