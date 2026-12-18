import { useSaga } from '../app/saga-context';
import { Chips, Header } from '../components/ui';
import { CharacterRow } from '../components/CharacterRow';
import { t } from '../i18n/en';
import { vocab } from '../i18n/vocab';
import { useSessionState } from '../core/session-state';

const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export function Characters() {
  const { data, progress } = useSaga();
  const { saga, characters } = data;
  const [q, setQ] = useSessionState(`${saga.id}:chars:q`, '');
  const [group, setGroup] = useSessionState<'all' | 'force' | 'others'>(`${saga.id}:chars:group`, 'all');
  const needle = norm(q.trim());
  const list = characters
    .filter((c) => group === 'all' || (group === 'force') === !!c.forceSensitive)
    .filter((c) => {
      if (!needle) return true;
      const names = [c.name, ...(c.aliases ?? []), ...(progress.spoilers ? c.spoilerAliases ?? [] : [])];
      return names.some((n) => norm(n).includes(needle));
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <main class="page">
      <Header title={t.characters.title} back={`/${saga.id}`} />
      <div class="filters">
        <input
          class="search-input"
          type="search"
          placeholder={t.characters.search}
          aria-label={t.characters.search}
          value={q}
          onInput={(e) => setQ((e.target as HTMLInputElement).value)}
        />
        <Chips
          label={t.characters.title}
          value={group}
          onChange={setGroup}
          options={[
            { value: 'all', label: t.characters.all },
            { value: 'force', label: vocab(saga).forceUsers },
            { value: 'others', label: t.characters.others },
          ]}
        />
        <p class="count mono">{t.characters.count(list.length)}</p>
      </div>
      <div class="list">
        {list.map((c) => (
          <CharacterRow character={c} href={`/${saga.id}/characters/${c.id}`} />
        ))}
        {!list.length && <p class="empty">{t.characters.empty}</p>}
      </div>
    </main>
  );
}
