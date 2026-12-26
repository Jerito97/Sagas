import { useMemo, useState } from 'preact/hooks';
import { Link } from 'wouter-preact';
import { useSaga } from '../app/saga-context';
import { Bar, Panel, ProgressRing, RowLink } from '../components/ui';
import { Icon } from '../components/Icon';
import { SeenButton } from '../components/SeenButton';
import { Backdrop } from '../components/FullArt';
import { Thumb } from '../components/Thumb';
import { WorkArt } from '../components/WorkArt';
import { workYears } from '../components/WorkCard';
import { t } from '../i18n/en';
import { vocab } from '../i18n/vocab';
import { mainStat, pct } from '../core/stats';
import { nextUp, resolveOrder } from '../core/orders';
import { encyclopediaKinds } from '../core/entities';
import { dailyPick, discoverPool } from '../core/daily';
import type { ArtFolder } from '../core/art';
import { Hero } from '../components/Hero';
import { fullArtFor } from '../core/art';

export function Home() {
  const { data, progress } = useSaga();
  const { saga, works, orders } = data;
  const v = vocab(saga);
  const stat = mainStat(works, progress.seen);
  const order = orders.find((o) => o.id === progress.order) ?? null;
  const items = order ? resolveOrder(order, works) : [];
  const next = order ? nextUp(items, progress.seen) : null;
  const doneInOrder = items.filter((w) => progress.seen[w.id]).length;
  const base = `/${saga.id}`;
  const bestQuiz = Object.values(progress.quiz).sort((a, b) => b.correct / b.total - a.correct / a.total || b.total - a.total)[0];
  const favorites = Object.keys(progress.favorites ?? {}).length;

  const pool = useMemo(() => discoverPool(data, !!progress.spoilers), [data, progress.spoilers]);
  const [step, setStep] = useState(0);
  const pick = dailyPick(pool, new Date(), step);
  const pickArt = pick && fullArtFor(saga.id, pick.folder, pick.id, !!progress.spoilers);
  const kindLabel = (f: ArtFolder) => (f === 'characters' ? v.refKinds.character : v.refKinds[f as keyof typeof v.refKinds]);
  // Cada colección se ilustra con una entrada distinta cada día.
  const cover = (folder: ArtFolder) => dailyPick(pool.filter((p) => p.folder === folder), new Date())?.id ?? '';
  const tiles: { href: string; label: string; folder: ArtFolder }[] = [
    { href: `${base}/characters`, label: t.characters.title, folder: 'characters' },
    ...encyclopediaKinds.filter((k) => data[k].length > 0).map((k) => ({ href: `${base}/explore/${k}`, label: v.encyclopedia.kinds[k], folder: k as ArtFolder })),
  ];

  const startPanel = (
    <section class="start-panel">
      <div class="start-head">
        <h2 class="panel-title">{order ? t.home.watchOrders : t.home.whereToStart}</h2>
        <p class="panel-sub">{t.home.whereToStartSub}</p>
      </div>
      <div class="rows">
        {orders.map((o) => (
          <RowLink href={`${base}/start/${o.id}`} icon={o.icon ?? 'star'} title={o.name} subtitle={o.description} />
        ))}
      </div>
    </section>
  );

  return (
    <main class="page home">
      <Link href="/" class="saga-switch">
        <Icon name="sagas" size={16} />
        {t.allSagas}
      </Link>
      <Hero sagaId={saga.id} name={saga.name} tagline={saga.tagline} />

      {order && next && (
        <section class="panel next-panel" aria-label={t.home.whatsNext}>
          <Backdrop folder="works" id={next.id} />
          <Link href={`${base}/works/${next.id}`} class="next-link">
            <WorkArt work={next} size={104} />
            <span class="next-body">
              <span class="next-kicker">{t.home.whatsNext}</span>
              <span class="next-title">{next.title}</span>
              <span class="next-meta mono">
                {t.typeSingular[next.type]}
                {workYears(next, data.calendar) && ` · ${workYears(next, data.calendar)}`}
              </span>
            </span>
          </Link>
          <Link href={`${base}/start/${order.id}`} class="next-order mono">
            <span>{order.name}</span>
            <span>
              {doneInOrder}/{items.length}
            </span>
          </Link>
          <Bar value={items.length ? doneInOrder / items.length : 0} />
          <SeenButton sagaId={saga.id} work={next} seen={false} />
        </section>
      )}
      {order && !next && <Panel class="next-panel"><p class="next-title">{t.home.allDone}</p><p class="next-meta mono">{order.name}</p></Panel>}
      {!order && startPanel}

      <Link href={`${base}/progress`} class="panel progress-panel">
        <ProgressRing value={pct(stat)} size={76} />
        <span class="progress-facts">
          <span class="panel-title">{t.home.yourProgress}</span>
          <span class="fact-label">
            {t.home.seenOrRead}: <span class="mono">{stat.done} {t.home.of} {stat.total}</span>
          </span>
          {bestQuiz && (
            <span class="fact-label">
              {t.home.quizRecord}: <span class="mono">{bestQuiz.correct}/{bestQuiz.total}</span>
            </span>
          )}
        </span>
        <Icon name="chevron" size={18} class="row-link-chevron" />
      </Link>

      {pick && (
        <section class="discover" aria-label={t.home.discover}>
          <div class="discover-head">
            <h2 class="panel-title">{t.home.discover}</h2>
            <button class="link-btn" onClick={() => setStep(step + 1)}>
              <Icon name="shuffle" size={16} /> {t.home.another}
            </button>
          </div>
          <Link href={pick.href} class="discover-link" key={pick.id}>
            {pickArt ? <img class="thumb discover-art" src={pickArt} alt="" loading="lazy" decoding="async" /> : <Thumb folder={pick.folder} id={pick.id} size={104} />}
            <span class="discover-text">
              <span class="discover-kind mono">{kindLabel(pick.folder)}</span>
              <span class="discover-title">{pick.title}</span>
              <span class="discover-sum">{pick.summary}</span>
            </span>
          </Link>
        </section>
      )}

      <section class="explore">
        <h2 class="panel-title">{t.explore.title}</h2>
        <div class="tiles">
          {tiles.map((x) => (
            <Link href={x.href} class="tile">
              <Thumb folder={x.folder} id={cover(x.folder)} size={180} />
              <span class="tile-label">{x.label}</span>
            </Link>
          ))}
        </div>
        <div class="rows">
          {data.trees.length > 0 && (
            <RowLink href={`${base}/trees`} icon="tree" title={t.explore.trees} subtitle={data.trees.slice(0, 3).map((x) => x.name).join(' · ')} />
          )}
          {data.quiz.length > 0 && <RowLink href={`${base}/quiz`} icon="trophy" title={t.explore.quiz} subtitle={t.explore.quizSub} />}
          <RowLink href={`${base}/favorites`} icon="heart" title={t.favorites.title} subtitle={favorites ? t.favorites.count(favorites) : t.favorites.sub} />
        </div>
      </section>

      {order && startPanel}
    </main>
  );
}
