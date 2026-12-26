import { Link } from 'wouter-preact';
import { useEffect } from 'preact/hooks';
import { sagas } from '../core/data';
import { fullArtFor } from '../core/art';
import { readProgress } from '../core/storage';
import { t } from '../i18n/en';
import { sagaLooks } from '../sagas';
import { Icon } from '../components/Icon';

export function SagaPicker() {
  useEffect(() => {
    document.documentElement.dataset.saga = 'none';
  }, []);
  return (
    <main class="page picker">
      <header class="picker-head">
        <img class="picker-logo" src={`${import.meta.env.BASE_URL}icons/logo-320.webp`} alt="" width={72} height={72} />
        <div>
          <h1 class="picker-title">{t.appName}</h1>
          <p class="picker-sub">{t.appTagline}</p>
        </div>
      </header>
      <ul class="picker-list">
        {[...sagas]
          .sort((a, b) => Number(b.enabled) - Number(a.enabled))
          .map((s) => {
            const cover = sagaLooks[s.id]?.scene ?? (s.cover && fullArtFor(s.id, 'works', s.cover));
            const seen = Object.keys(readProgress(s.id).seen).length;
            const body = (
              <>
                {cover && <img class="picker-cover" src={cover} alt="" />}
                <span class="picker-text">
                  <span class="picker-name">{s.name}</span>
                  {s.enabled && <span class="picker-note">{seen ? t.picker.done(seen) : s.tagline}</span>}
                </span>
                {s.enabled ? <Icon name="chevron" /> : <span class="badge badge-dim">{t.soon}</span>}
              </>
            );
            return (
              <li>
                {s.enabled ? (
                  <Link href={`/${s.id}`} class={`picker-card picker-${s.id}`}>
                    {body}
                  </Link>
                ) : (
                  <div class={`picker-card is-disabled picker-${s.id}`} aria-disabled="true">
                    {body}
                  </div>
                )}
              </li>
            );
          })}
      </ul>
    </main>
  );
}
