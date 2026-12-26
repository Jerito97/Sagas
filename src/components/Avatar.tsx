import type { Character } from '../core/schema';
import { artFor } from '../core/art';
import { useSaga } from '../app/saga-context';
import { sagaLooks } from '../sagas';

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** Avatar propio: iniciales sobre un emblema de color; los sensibles a la Fuerza llevan un anillo. */
export function Avatar({ character, size = 48 }: { character: Character; size?: number }) {
  const h = hash(character.id);
  const hue = h % 360;
  const initials = character.name
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join('') || character.name[0];
  const gid = `av-${character.id}`;
  const { data, progress } = useSaga();
  const art = artFor(data.saga.id, 'characters', character.id, !!progress.spoilers);
  const shape = sagaLooks[data.saga.id]?.avatar === 'hex' ? 'M50 3 91 26V74L50 97 9 74V26Z' : 'M50 3a47 47 0 1 1 0 94 47 47 0 0 1 0-94Z';
  return (
    <svg class="avatar" width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id={gid} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stop-color={`hsl(${hue} 55% 38%)`} />
          <stop offset="1" stop-color={`hsl(${(hue + 30) % 360} 60% 10%)`} />
        </radialGradient>
        <clipPath id={`${gid}-clip`}>
          <path d={shape} />
        </clipPath>
      </defs>
      <path d={shape} fill={`url(#${gid})`} stroke="var(--panel-border)" stroke-width="2" />
      {art && <image href={art} x="0" y="0" width="100" height="100" preserveAspectRatio="xMidYMid slice" clip-path={`url(#${gid}-clip)`} />}
      {character.forceSensitive && (
        <path d={shape} fill="none" stroke="var(--accent)" stroke-width="3" opacity="0.85" />
      )}
      {!art && (
        <text x="50" y="52" text-anchor="middle" dominant-baseline="central" class="avatar-label">
          {initials}
        </text>
      )}
    </svg>
  );
}
