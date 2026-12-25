import { useMemo, useState } from 'preact/hooks';
import { Link } from 'wouter-preact';
import { useSaga } from '../app/saga-context';
import { Header } from '../components/ui';
import { Icon } from '../components/Icon';
import { SpoilerToggle } from '../components/SpoilerToggle';
import { buildDocs, buildIndex, search, type Hit, type ResultKind, type SearchDoc } from '../core/search';
import { dailyPick } from '../core/daily';
import type { ArtFolder } from '../core/art';
import { Thumb } from '../components/Thumb';
import { useSessionState } from '../core/session-state';
import { t } from '../i18n/en';
import { vocab } from '../i18n/vocab';

const ICONS: Record<ResultKind, string> = { work: 'works', character: 'users', event: 'clock', era: 'calendar', tree: 'tree', planet: 'planet', faction: 'shield', ship: 'ship', term: 'glossary' };

const FOLDERS: Partial<Record<ResultKind, ArtFolder>> = { work: 'works', character: 'characters', planet: 'planets', faction: 'factions', ship: 'ships', term: 'glossary' };

function readList(key: string): string[] {
  try {
    const x = JSON.parse(localStorage.getItem(key) ?? '[]');
    return Array.isArray(x) ? x.filter((v) => typeof v === 'string') : [];
  } catch {
    return [];
  }
}

function HitArt({ doc }: { doc: { id: string; kind: ResultKind } }) {
  const folder = FOLDERS[doc.kind];
  if (folder) return <Thumb folder={folder} id={doc.id.slice(doc.id.indexOf(':') + 1)} size={44} />;
  return (
    <span class="search-hit-icon">
      <Icon name={ICONS[doc.kind]} size={22} />
    </span>
  );
}

export function Search() {
  const { data, progress } = useSaga();
  const spoilers = !!progress.spoilers;
  const [q, setQ] = useSessionState(`${data.saga.id}:search:q`, '');
  const docs = useMemo(() => buildDocs(data, spoilers), [data, spoilers]);
  const index = useMemo(() => buildIndex(docs), [docs]);
  // Lo último que se abrió desde acá. Se guardan ids: lo que hoy es spoiler no aparece.
  const recentKey = `sagas:recent:${data.saga.id}`;
  const [recent, setRecent] = useState<string[]>(() => readList(recentKey));
  const save = (ids: string[]) => {
    setRecent(ids);
    try {
      localStorage.setItem(recentKey, JSON.stringify(ids));
    } catch {
      /* sin espacio o modo privado: no pasa nada */
    }
  };
  const remember = (id: string) => save([id, ...recent.filter((x) => x !== id)].slice(0, 8));
  const byId = new Map(docs.map((d) => [d.id, d]));
  const recentDocs = recent.map((id) => byId.get(id)).filter((d) => !!d);
  const ideas = useMemo(() => {
    const pool = docs.filter((d) => FOLDERS[d.kind] && d.kind !== 'work');
    return Array.from({ length: 6 }, (_, i) => dailyPick(pool, new Date(), i * 13)).filter((d, i, all) => !!d && all.indexOf(d) === i) as SearchDoc[];
  }, [docs]);
  const row = (d: SearchDoc) => (
    <Link href={d.href} class="search-hit" onClick={() => remember(d.id)} key={d.id}>
      <HitArt doc={d} />
      <span class="char-row-text">
        <span class="char-row-name">{d.title}</span>
        {d.sub && <span class="char-row-sub">{d.sub}</span>}
      </span>
      <Icon name="chevron" size={18} class="row-link-chevron" />
    </Link>
  );
  const hits = useMemo(() => search(index, q), [index, q]);


  // Agrupar por tipo; los grupos se ordenan por su mejor resultado.
  const groups = new Map<ResultKind, Hit[]>();
  for (const h of hits) groups.set(h.kind, [...(groups.get(h.kind) ?? []), h]);

  return (
    <main class="page">
      <Header title={t.search.title} back={`/${data.saga.id}`} />
      <div class="filters">
        <input
          class="search-input"
          type="search"
          enterKeyHint="search"
          placeholder={vocab(data.saga).search.placeholder}
          aria-label={t.search.title}
          value={q}
          onInput={(e) => setQ((e.target as HTMLInputElement).value)}
        />
        <div class="tree-toolbar">
          <p class="dim small-note">{q.trim() ? t.search.results(hits.length) : vocab(data.saga).search.hint}</p>
          <SpoilerToggle sagaId={data.saga.id} on={spoilers} />
        </div>
      </div>

      {!q.trim() && recentDocs.length > 0 && (
        <section class="search-group">
          <div class="count-row">
            <h2 class="kin-title">{t.search.recent}</h2>
            <button class="link-btn" onClick={() => save([])}>{t.search.clear}</button>
          </div>
          <div class="list compact">{recentDocs.map(row)}</div>
        </section>
      )}
      {!q.trim() && ideas.length > 0 && (
        <section class="search-group">
          <h2 class="kin-title">{t.search.ideas}</h2>
          <div class="list compact">{ideas.map(row)}</div>
        </section>
      )}

      {q.trim() && !hits.length && <p class="empty">{t.search.empty(q.trim())}</p>}

      {[...groups.entries()].map(([kind, list]) => (
        <section class="search-group">
          <h2 class="kin-title">{vocab(data.saga).search.kinds[kind]}</h2>
          <div class="list compact">
            {list.slice(0, 12).map((h) => row(byId.get(h.id)!))}
          </div>
        </section>
      ))}

      {!spoilers && q.trim() && <p class="dim small-note">{t.search.spoilerHint}</p>}
    </main>
  );
}
