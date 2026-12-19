import { Link } from 'wouter-preact';
import { useSaga } from '../app/saga-context';
import { Panel, ProgressRing, RowLink } from '../components/ui';
import { Icon } from '../components/Icon';
import { t } from '../i18n/en';
import { vocab } from '../i18n/vocab';
import { mainStat, pct } from '../core/stats';
import { nextUp, resolveOrder } from '../core/orders';
import { sagaHeroes } from '../sagas';

export function Home() {
  const { data, progress } = useSaga();
  const { saga, works, orders } = data;
  const Hero = sagaHeroes[saga.id];
  const stat = mainStat(works, progress.seen);
  const order = orders.find((o) => o.id === progress.order) ?? null;
  const next = order ? nextUp(resolveOrder(order, works), progress.seen) : null;
  const base = `/${saga.id}`;
  const bestQuiz = Object.values(progress.quiz).sort((a, b) => b.correct / b.total - a.correct / a.total || b.total - a.total)[0];

  return (
    <main class="page home">
      <Link href="/" class="saga-switch">
        <Icon name="sagas" size={16} />
        {t.allSagas}
      </Link>
      {Hero ? <Hero name={saga.name} tagline={saga.tagline} /> : <h1>{saga.name}</h1>}

      <Panel class="start-panel">
        <div class="start-head">
          <span class="start-icon">
            <Icon name="start" size={26} />
          </span>
          <div>
            <h2 class="panel-title">{t.home.whereToStart}</h2>
            <p class="panel-sub">{t.home.whereToStartSub}</p>
          </div>
        </div>
        <div class="rows">
          {orders.map((o) => (
            <RowLink href={`${base}/start/${o.id}`} icon={o.icon ?? 'star'} title={o.name} subtitle={o.description} />
          ))}
        </div>
      </Panel>

      <div class="home-grid">
        <Link href={`${base}/progress`} class="panel progress-panel">
          <h2 class="panel-title">{t.home.yourProgress}</h2>
          <div class="progress-body">
            <ProgressRing value={pct(stat)} />
            <div class="progress-facts">
              <span class="fact-label">{t.home.seenOrRead}</span>
              <span class="fact-value mono">
                {stat.done} {t.home.of} {stat.total}
              </span>
              {bestQuiz && (
                <>
                  <span class="fact-label">{t.home.quizRecord}</span>
                  <span class="fact-value mono">
                    {bestQuiz.correct}/{bestQuiz.total}
                  </span>
                </>
              )}
            </div>
          </div>
        </Link>

        <Link
          href={next ? `${base}/works/${next.id}` : order ? `${base}/start/${order.id}` : `${base}/start`}
          class="panel next-panel"
        >
          <h2 class="panel-title amber">{t.home.whatsNext}</h2>
          {next ? (
            <p class="next-title">
              {next.title}
              <Icon name="chevron" size={18} />
            </p>
          ) : (
            <p class="next-hint">{order ? t.home.allDone : t.home.pickOrder}</p>
          )}
          {order && <p class="next-order mono">{order.name}</p>}
        </Link>
      </div>

      <Panel title={t.explore.title}>
        <div class="rows">
          {data.planets.length + data.factions.length + data.ships.length + data.glossary.length > 0 && (
            <RowLink href={`${base}/explore`} icon="planet" title={t.encyclopedia.title} subtitle={vocab(data.saga).encyclopedia.sub} />
          )}
          {data.trees.length > 0 && <RowLink href={`${base}/trees`} icon="tree" title={t.explore.trees} subtitle={t.explore.treesSub} />}
          {data.quiz.length > 0 && <RowLink href={`${base}/quiz`} icon="trophy" title={t.explore.quiz} subtitle={t.explore.quizSub} />}
          <RowLink href={`${base}/progress`} icon="progress" title={t.explore.progress} subtitle={t.explore.progressSub} />
        </div>
      </Panel>
    </main>
  );
}
