import { Link, useLocation } from 'wouter-preact';
import { Icon } from '../components/Icon';
import { t } from '../i18n/es-AR';

export function TabBar({ sagaId }: { sagaId: string }) {
  const [loc] = useLocation();
  const base = `/${sagaId}`;
  const tabs = [
    { href: base, icon: 'home', label: t.tabs.home, match: (p: string) => p === base },
    { href: `${base}/obras`, icon: 'works', label: t.tabs.works, match: (p: string) => p.startsWith(`${base}/obras`) },
    { href: `${base}/empezar`, icon: 'start', label: t.tabs.start, match: (p: string) => p.startsWith(`${base}/empezar`) },
    { href: `${base}/progreso`, icon: 'progress', label: t.tabs.progress, match: (p: string) => p.startsWith(`${base}/progreso`) },
  ];
  return (
    <nav class="tabbar" aria-label="Secciones">
      {tabs.map((tab) => {
        const active = tab.match(loc);
        return (
          <Link href={tab.href} class={`tab ${active ? 'is-active' : ''}`} aria-current={active ? 'page' : undefined}>
            <Icon name={tab.icon} size={24} />
            <span>{tab.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
