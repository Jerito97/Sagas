import { useMemo, useRef, useEffect } from 'preact/hooks';
import { Link } from 'wouter-preact';
import { useSaga } from '../app/saga-context';
import { Header } from '../components/ui';
import { Icon } from '../components/Icon';
import { SpoilerToggle } from '../components/SpoilerToggle';
import { buildDocs, buildIndex, search, type Hit, type ResultKind } from '../core/search';
import { useSessionState } from '../core/session-state';
import { t } from '../i18n/en';
import { vocab } from '../i18n/vocab';

const ICONS: Record<ResultKind, string> = { work: 'works', character: 'users', event: 'clock', era: 'calendar', tree: 'tree', planet: 'planet', faction: 'shield', ship: 'ship', term: 'glossary' };

export function Search() {
  const { data, progress } = useSaga();
  const spoilers = !!progress.spoilers;
  const [q, setQ] = useSessionState(`${data.saga.id}:search:q`, '');
  const input = useRef<HTMLInputElement>(null);
  const index = useMemo(() => buildIndex(buildDocs(data, spoilers)), [data, spoilers]);
  const hits = useMemo(() => search(index, q), [index, q]);

  useEffect(() => {
    if (!q) input.current?.focus();
  }, []);

  // Agrupar por tipo; los grupos se ordenan por su mejor resultado.
  const groups = new Map<ResultKind, Hit[]>();
  for (const h of hits) groups.set(h.kind, [...(groups.get(h.kind) ?? []), h]);

  return (
    <main class="page">
      <Header title={t.search.title} back={`/${data.saga.id}`} />
      <div class="filters">
        <input
          ref={input}
          class="search-input"
          type="search"
          enterKeyHint="search"
          placeholder={vocab(data.saga).search.placeholder}
          aria-label={t.search.title}
          value={q}
          onInput={(e) => setQ((e.target as HTMLInputElement).value)}
        />
        <div class="tree-toolbar">
          <p class="dim small-note">{q ? `${hits.length} results` : vocab(data.saga).search.hint}</p>
          <SpoilerToggle sagaId={data.saga.id} on={spoilers} />
        </div>
      </div>

      {q.trim() && !hits.length && <p class="empty">{t.search.empty(q.trim())}</p>}

      {[...groups.entries()].map(([kind, list]) => (
        <section class="search-group">
          <h2 class="kin-title">{vocab(data.saga).search.kinds[kind]}</h2>
          <div class="list compact">
            {list.slice(0, 12).map((h) => (
              <Link href={h.href} class="search-hit">
                <span class="search-hit-icon">
                  <Icon name={ICONS[h.kind]} size={20} />
                </span>
                <span class="char-row-text">
                  <span class="char-row-name">{h.title}</span>
                  {h.sub && <span class="char-row-sub">{h.sub}</span>}
                </span>
                <Icon name="chevron" size={18} class="row-link-chevron" />
              </Link>
            ))}
          </div>
        </section>
      ))}

      {!spoilers && q.trim() && <p class="dim small-note">{t.search.spoilerHint}</p>}
    </main>
  );
}
