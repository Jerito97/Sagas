import { Link } from 'wouter-preact';
import { useSaga } from '../app/saga-context';
import { Header } from '../components/ui';
import { Icon } from '../components/Icon';
import { t } from '../i18n/en';

export function Trees() {
  const { data } = useSaga();
  const { saga, trees } = data;
  return (
    <main class="page">
      <Header title={t.trees.title} back={`/${saga.id}`} />
      <div class="list">
        {trees.map((tr) => (
          <Link href={`/${saga.id}/trees/${tr.id}`} class="panel tree-card">
            <span class="tree-card-kind mono">{tr.kind === 'family' ? t.trees.family : t.trees.lineage}</span>
            <span class="tree-card-name">{tr.name}</span>
            {tr.description && <span class="dim tree-card-desc">{tr.description}</span>}
            <span class="tree-card-count mono dim">
              {tr.members.length} · <Icon name="chevron" size={14} />
            </span>
          </Link>
        ))}
      </div>
    </main>
  );
}
