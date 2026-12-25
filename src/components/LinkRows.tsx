import { Link } from 'wouter-preact';
import type { ArtFolder } from '../core/art';
import { Icon } from './Icon';
import { Thumb } from './Thumb';

export interface RowItem {
  href: string;
  title: string;
  extra?: string;
  /** Miniatura; sin ella la fila es solo texto. */
  art?: { folder: ArtFolder; id: string };
}

/** Lista de enlaces con miniatura, para las secciones "relacionados" de las fichas. */
export function LinkRows({ items }: { items: RowItem[] }) {
  return (
    <ul class="link-rows">
      {items.map((i) => (
        <li key={i.href}>
          <Link href={i.href} class="link-row">
            {i.art && <Thumb folder={i.art.folder} id={i.art.id} />}
            <span class="link-row-text">
              <span class="link-row-title">{i.title}</span>
              {i.extra && <span class="link-row-extra">{i.extra}</span>}
            </span>
            <Icon name="chevron" size={16} class="row-link-chevron" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
