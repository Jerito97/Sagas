import { Link } from 'wouter-preact';
import { useEffect } from 'preact/hooks';
import { sagas } from '../core/data';
import { t } from '../i18n/es-AR';
import { Icon } from '../components/Icon';

export function SagaPicker() {
  useEffect(() => {
    document.documentElement.dataset.saga = 'none';
  }, []);
  return (
    <main class="page picker">
      <header class="picker-head">
        <h1 class="picker-title">{t.appName}</h1>
        <p class="picker-sub">{t.appTagline}</p>
      </header>
      <ul class="picker-list">
        {sagas.map((s) =>
          s.enabled ? (
            <li>
              <Link href={`/${s.id}`} class={`picker-card picker-${s.id}`}>
                <span class="picker-name">{s.name}</span>
                <Icon name="chevron" />
              </Link>
            </li>
          ) : (
            <li>
              <div class={`picker-card is-disabled picker-${s.id}`} aria-disabled="true">
                <span class="picker-name">{s.name}</span>
                <span class="badge badge-dim">{t.soon}</span>
              </div>
            </li>
          ),
        )}
      </ul>
    </main>
  );
}
