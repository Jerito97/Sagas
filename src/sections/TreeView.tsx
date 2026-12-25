import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { useLocation } from 'wouter-preact';
import { useSaga } from '../app/saga-context';
import { Header, Panel } from '../components/ui';
import { SpoilerToggle } from '../components/SpoilerToggle';
import { Icon } from '../components/Icon';
import { hiddenCount, visible, visibleMembers } from '../core/relations';
import { layoutTree, NODE_H, NODE_W } from '../core/tree-layout';
import { t } from '../i18n/en';
import { vocab } from '../i18n/vocab';

/** Parte un nombre en hasta dos líneas para que entre en el nodo. */
function lines(name: string): string[] {
  if (name.length <= 15) return [name];
  const words = name.split(' ');
  let best = [name];
  let bestDiff = Infinity;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(' ');
    const b = words.slice(i).join(' ');
    const diff = Math.abs(a.length - b.length);
    if (diff < bestDiff) {
      best = [a, b];
      bestDiff = diff;
    }
  }
  return best;
}

export function TreeView({ id, focus }: { id: string; focus?: string }) {
  const { data, progress } = useSaga();
  const { saga, trees, relations, charactersById } = data;
  const [, navigate] = useLocation();
  const [zoom, setZoom] = useState(1);
  const scroller = useRef<HTMLDivElement>(null);
  const spoilers = !!progress.spoilers;
  const tree = trees.find((x) => x.id === id);

  const layout = useMemo(() => (tree ? layoutTree({ ...tree, members: visibleMembers(tree, relations, spoilers, focus) }, visible(relations, spoilers)) : null), [tree, relations, spoilers, focus]);

  // Centrar el personaje pedido (o el árbol) al abrir.
  useEffect(() => {
    const el = scroller.current;
    if (!el || !layout) return;
    const target = layout.nodes.find((n) => n.id === focus);
    const cx = target ? (target.x + NODE_W / 2) * zoom : (layout.width * zoom) / 2;
    const cy = target ? (target.y + NODE_H / 2) * zoom : 0;
    el.scrollLeft = cx - el.clientWidth / 2;
    el.scrollTop = target ? cy - el.clientHeight / 2 : 0;
  }, [layout, focus]);

  if (!tree || !layout) {
    return (
      <main class="page">
        <Header title={t.trees.title} back={`/${saga.id}/trees`} />
        <p class="empty">{t.characters.notFound}</p>
      </main>
    );
  }

  const hidden = spoilers ? 0 : hiddenCount(relations, new Set(tree.members));
  const isFamily = tree.kind === 'family';

  return (
    <main class="page">
      <Header title={tree.name} back={`/${saga.id}/trees`} />
      {tree.description && <p class="dim">{tree.description}</p>}
      <div class="tree-toolbar">
        <SpoilerToggle sagaId={saga.id} on={spoilers} />
        <span class="tree-zoom">
          <button class="icon-btn small" aria-label={t.trees.zoomOut} onClick={() => setZoom(Math.max(0.5, zoom - 0.15))}>
            −
          </button>
          <button class="icon-btn small" aria-label={t.trees.zoomIn} onClick={() => setZoom(Math.min(1.6, zoom + 0.15))}>
            +
          </button>
        </span>
      </div>
      {hidden > 0 && <p class="dim small-note">{t.spoilers.hiddenLinks(hidden)}</p>}

      <div class="tree-scroller" ref={scroller}>
        <svg
          class={`tree-svg ${isFamily ? 'is-family' : 'is-lineage'}`}
          width={layout.width * zoom}
          height={layout.height * zoom}
          viewBox={`0 0 ${layout.width} ${layout.height}`}
          role="img"
          aria-label={tree.name}
        >
          {layout.edges.map((e) => (
            <path d={e.d} class={`tree-edge edge-${e.kind} ${e.dashed ? 'is-dashed' : ''}`} />
          ))}
          {layout.nodes.map((n) => {
            const c = charactersById.get(n.id)!;
            const ls = lines(c.name);
            return (
              <g
                class={`tree-node ${n.id === focus ? 'is-focus' : ''} ${c.forceSensitive ? 'is-force' : ''}`}
                transform={`translate(${n.x} ${n.y})`}
                role="link"
                tabIndex={0}
                aria-label={c.name}
                onClick={() => navigate(`/${saga.id}/characters/${n.id}`)}
                onKeyDown={(e) => e.key === 'Enter' && navigate(`/${saga.id}/characters/${n.id}`)}
              >
                <rect width={NODE_W} height={NODE_H} rx="8" />
                {ls.map((l, i) => (
                  <text x={NODE_W / 2} y={NODE_H / 2 + (i - (ls.length - 1) / 2) * 17} text-anchor="middle" dominant-baseline="central">
                    {l}
                  </text>
                ))}
              </g>
            );
          })}
        </svg>
      </div>

      <Panel class="tree-legend">
        <ul>
          {isFamily ? (
            <>
              <li>
                <span class="legend-line" /> {t.trees.legendParent}
              </li>
              <li>
                <span class="legend-line is-dashed" /> {t.trees.legendAdoptive}
              </li>
              <li>
                <span class="legend-line is-partner" /> {t.trees.legendPartner}
              </li>
            </>
          ) : (
            <li>
              <span class="legend-line" /> {t.trees.legendMaster}
            </li>
          )}
          <li>
            <span class="legend-box is-force" /> {vocab(data.saga).forceUsers}
          </li>
        </ul>
        <p class="dim small-note">
          <Icon name="chevron" size={12} /> {t.trees.tapHint}
        </p>
      </Panel>
    </main>
  );
}
