import { Link } from 'wouter-preact';
import type { Character } from '../core/schema';
import { Avatar } from './Avatar';
import { Icon } from './Icon';

export function CharacterRow({ character, href, sub }: { character: Character; href: string; sub?: string }) {
  return (
    <Link href={href} class="char-row">
      <Avatar character={character} size={46} />
      <span class="char-row-text">
        <span class="char-row-name">{character.name}</span>
        <span class="char-row-sub">{sub ?? [character.role, character.species].filter(Boolean).join(' · ')}</span>
      </span>
      {character.needsReview && <Icon name="alert" size={14} class="review-dot" />}
      <Icon name="chevron" size={18} class="row-link-chevron" />
    </Link>
  );
}
