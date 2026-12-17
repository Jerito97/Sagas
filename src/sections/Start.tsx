import { Link, useLocation } from 'wouter-preact';
import { useSaga } from '../app/saga-context';
import { Chips, Header, Panel, Bar } from '../components/ui';
import { WorkCard } from '../components/WorkCard';
import { Icon } from '../components/Icon';
import { t } from '../i18n/en';
import { compareInUniverse, resolveOrder } from '../core/orders';
import { setOrder } from '../core/storage';

export function Start({ orderId }: { orderId?: string }) {
  const { data, progress } = useSaga();
  const { saga, orders, works, eras, calendar } = data;
  const [, navigate] = useLocation();
  const base = `/${saga.id}/start`;
  const showLegends = orderId === 'legends';
  const order = showLegends ? null : orders.find((o) => o.id === orderId) ?? orders.find((o) => o.id === progress.order) ?? orders[0];
  const hasLegends = works.some((w) => w.continuity === 'legends');

  return (
    <main class="page">
      <Header title={t.start.title} back={`/${saga.id}`} />
      {hasLegends && (
        <div class="filters">
          <Chips
            label={t.labels.continuity}
            options={[
              { value: 'canon', label: t.start.canon },
              { value: 'legends', label: t.start.legends },
            ]}
            value={showLegends ? 'legends' : 'canon'}
            onChange={(v) => navigate(v === 'legends' ? `${base}/legends` : `${base}/${order?.id ?? orders[0].id}`)}
          />
        </div>
      )}
      {showLegends ? Legends() : order && OrderView({ orderId: order.id })}
    </main>
  );

  function OrderView({ orderId }: { orderId: string }) {
    const o = orders.find((x) => x.id === orderId)!;
    const items = resolveOrder(o, works);
    const seenCount = items.filter((w) => progress.seen[w.id]).length;
    const isChosen = progress.order === o.id;
    return (
      <>
        <div class="order-tabs" role="tablist">
          {orders.map((x) => (
            <Link href={`${base}/${x.id}`} class={`order-tab ${x.id === o.id ? 'is-active' : ''}`} role="tab" aria-selected={x.id === o.id}>
              <Icon name={x.icon ?? 'star'} size={18} />
              <span>{x.name}</span>
            </Link>
          ))}
        </div>
        <Panel class="order-head">
          {o.description && <p class="dim">{o.description}</p>}
          <p class="mono">{t.start.items(items.length, seenCount)}</p>
          <Bar value={items.length ? seenCount / items.length : 0} />
          <button class={`btn ${isChosen ? 'btn-ghost' : 'btn-primary'}`} disabled={isChosen} onClick={() => setOrder(saga.id, o.id)}>
            {isChosen ? (
              <>
                <Icon name="check" size={18} /> {t.start.chosen}
              </>
            ) : (
              t.start.choose
            )}
          </button>
        </Panel>
        <div class="list">
          {items.map((w, i) => (
            <WorkCard
              work={w}
              index={i + 1}
              href={`/${saga.id}/works/${w.id}`}
              cal={calendar}
              seen={!!progress.seen[w.id]}
              sagaId={saga.id}
            />
          ))}
        </div>
      </>
    );
  }

  function Legends() {
    const legendEras = eras.filter((e) => e.continuity === 'legends').sort((a, b) => a.start - b.start);
    return (
      <>
        <Panel>
          <p class="dim">{t.start.legendsIntro}</p>
        </Panel>
        {legendEras.map((era) => {
          const list = works.filter((w) => w.era === era.id).sort(compareInUniverse);
          return (
            <section class="era-block">
              <header class="era-head">
                <h2 class="era-title">{era.name}</h2>
                <span class="mono dim">{calendar.range(era.start, era.end)}</span>
              </header>
              {era.description && <p class="era-desc dim">{era.description}</p>}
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
                {!list.length && <p class="empty small">{t.start.noEntries}</p>}
              </div>
            </section>
          );
        })}
      </>
    );
  }
}
