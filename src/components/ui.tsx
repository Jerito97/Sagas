import type { ComponentChildren } from 'preact';
import { Link, useLocation } from 'wouter-preact';
import { Icon } from './Icon';
import { t } from '../i18n/en';

/** `title` es la sección; el nombre de la ficha va grande en la página, no acá. */
export function Header({ title, back, right }: { title: string; back?: string; right?: ComponentChildren }) {
  const [, navigate] = useLocation();
  return (
    <header class="topbar">
      {back ? (
        <button
          class="icon-btn"
          aria-label={t.back}
          onClick={() => (history.length > 1 ? history.back() : navigate(back))}
        >
          <Icon name="back" />
        </button>
      ) : (
        <span class="icon-btn-spacer" />
      )}
      <h1 class="topbar-title">{title}</h1>
      <span class="icon-btn-spacer">{right}</span>
    </header>
  );
}

export function Panel({ children, class: cls, title }: { children: ComponentChildren; class?: string; title?: string }) {
  return (
    <section class={`panel ${cls ?? ''}`}>
      {title && <h2 class="panel-title">{title}</h2>}
      {children}
    </section>
  );
}

export function Chips<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <div class="chips" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button
          role="radio"
          aria-checked={o.value === value}
          class={`chip ${o.value === value ? 'is-active' : ''}`}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Select<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <label class="select">
      <span class="sr-only">{label}</span>
      <select value={value} onChange={(e) => onChange((e.target as HTMLSelectElement).value as T)}>
        {options.map((o) => (
          <option value={o.value}>{o.label}</option>
        ))}
      </select>
      <Icon name="chevron" size={16} class="select-caret" />
    </label>
  );
}

export function Badge({ children, tone = 'accent' }: { children: ComponentChildren; tone?: 'accent' | 'amber' | 'dim' | 'warn' }) {
  return <span class={`badge badge-${tone}`}>{children}</span>;
}

export function ProgressRing({ value, size = 84 }: { value: number; size?: number }) {
  const r = 40;
  const c = 2 * Math.PI * r;
  const pct = Math.round(value * 100);
  return (
    <svg class="ring" width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={`${pct}%`}>
      <circle cx="50" cy="50" r={r} class="ring-track" />
      <circle
        cx="50"
        cy="50"
        r={r}
        class="ring-value"
        stroke-dasharray={`${c * value} ${c}`}
        transform="rotate(-90 50 50)"
      />
      <text x="50" y="50" class="ring-label" dominant-baseline="central" text-anchor="middle">
        {pct}%
      </text>
    </svg>
  );
}

export function Bar({ value }: { value: number }) {
  return (
    <div class="bar" role="presentation">
      <div class="bar-fill" style={{ width: `${Math.round(value * 100)}%` }} />
    </div>
  );
}

export function RowLink({ href, icon, title, subtitle }: { href: string; icon: string; title: string; subtitle?: string }) {
  return (
    <Link href={href} class="row-link">
      <span class="row-link-icon">
        <Icon name={icon} size={26} />
      </span>
      <span class="row-link-text">
        <span class="row-link-title">{title}</span>
        {subtitle && <span class="row-link-sub">{subtitle}</span>}
      </span>
      <Icon name="chevron" size={18} class="row-link-chevron" />
    </Link>
  );
}

export function Loading() {
  return <div class="loading" aria-busy="true"><span class="loading-dot" /></div>;
}
