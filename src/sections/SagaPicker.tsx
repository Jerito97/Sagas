import { Link } from 'wouter-preact';
import { useEffect } from 'preact/hooks';
import { sagas } from '../core/data';
import { t } from '../i18n/en';
import { Icon } from '../components/Icon';

export function SagaPicker() {
  useEffect(() => {
    document.documentElement.dataset.saga = 'none';
  }, []);
  return (
    <main class="page picker">
      <header class="picker-head">
        <img class="picker-logo" src={`${import.meta.env.BASE_URL}icons/logo-320.webp`} alt="" width={160} height={160} />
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
