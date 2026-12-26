import { Link, useLocation } from 'wouter-preact';
import { Icon } from '../components/Icon';
import { t } from '../i18n/en';

export function TabBar({ sagaId }: { sagaId: string }) {
  const [loc] = useLocation();
  const base = `/${sagaId}`;
  const tabs = [
    { href: base, icon: 'home', label: t.tabs.home, match: (p: string) => p === base },
    { href: `${base}/works`, icon: 'works', label: t.tabs.works, match: (p: string) => p.startsWith(`${base}/works`) },
    { href: `${base}/characters`, icon: 'users', label: t.tabs.characters, match: (p: string) => p.startsWith(`${base}/characters`) },
    { href: `${base}/timeline`, icon: 'clock', label: t.tabs.timeline, match: (p: string) => p.startsWith(`${base}/timeline`) },
    { href: `${base}/search`, icon: 'search', label: t.tabs.search, match: (p: string) => p.startsWith(`${base}/search`) },
  ];
  const current = tabs.findIndex((tab) => tab.match(loc));
  return (
    <nav class="tabbar" aria-label={t.labels.sections}>
      <span class={`tab-pill ${current < 0 ? 'is-off' : ''}`} style={{ transform: `translateX(${Math.max(current, 0) * 100}%)` }} />
      {tabs.map((tab, i) => {
        const active = i === current;
        return (
          <Link href={tab.href} class={`tab ${active ? 'is-active' : ''}`} aria-current={active ? 'page' : undefined}>
            <Icon name={tab.icon} size={22} />
            <span>{tab.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
