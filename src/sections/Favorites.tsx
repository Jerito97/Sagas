import { useSaga } from '../app/saga-context';
import { Header, Panel } from '../components/ui';
import { LinkRows } from '../components/LinkRows';
import { resolveRef } from '../core/entities';
import { t } from '../i18n/en';
import { vocab } from '../i18n/vocab';

export function Favorites() {
  const { data, progress } = useSaga();
  const labels = { ...t.typeSingular, ...vocab(data.saga).refKinds };
  const refs = Object.entries(progress.favorites ?? {})
    .sort((a, b) => b[1].localeCompare(a[1]))
    .map(([id]) => resolveRef(data, id, labels))
    .filter((r) => !!r)
    .filter((r) => progress.spoilers || !r.spoiler);
  return (
    <main class="page">
      <Header title={t.favorites.title} back={`/${data.saga.id}`} />
      {refs.length ? (
        <Panel>
          <LinkRows items={refs.map((r) => ({ href: r.href, title: r.title, extra: r.kind, art: r.folder && { folder: r.folder, id: r.id } }))} />
        </Panel>
      ) : (
        <p class="empty">{t.favorites.empty}</p>
      )}
    </main>
  );
}
