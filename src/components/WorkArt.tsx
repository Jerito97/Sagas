import { artFor } from '../core/art';
import { useSaga } from '../app/saga-context';
import type { Work } from '../core/schema';

/** Arte propio y generativo para cada obra: un "holograma" con planeta, estrellas y sigla. */
function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'];

function initials(title: string): string {
  const words = title.replace(/[–:-]/g, ' ').split(/\s+/).filter((w) => /^[A-Z0-9]/.test(w) && !['The', 'of', 'A'].includes(w));
  return (words.length ? words : title.split(' ')).slice(0, 2).map((w) => w[0]).join('');
}

export function WorkArt({ work, size = 88 }: { work: Work; size?: number }) {
  const art = artFor(useSaga().data.saga.id, 'works', work.id);
  if (art) return <img class="work-art art-img" src={art} width={size} height={size} alt="" loading="lazy" />;
  const h = hash(work.id);
  const rnd = (n: number) => ((h >>> n) & 255) / 255;
  // Matiz según la ubicación en el universo: precuelas cálidas, era imperial ámbar/rojo, nueva república azul…
  const y = work.inUniverseStart;
  const base = y === null ? 280 : y < -100 ? 45 : y < -18 ? 200 : y < 0 ? 15 : y < 5 ? 210 : y < 29 ? 185 : 0;
  const hue = (base + rnd(0) * 30) % 360;
  const label = work.episode ? ROMAN[work.episode - 1] : initials(work.title);
  const px = 20 + rnd(8) * 60;
  const py = 55 + rnd(16) * 35;
  const pr = 18 + rnd(24) * 22;
  const gid = `g-${work.id}`;
  return (
    <svg class="work-art" width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color={`hsl(${hue} 70% 22%)`} />
          <stop offset="1" stop-color={`hsl(${(hue + 40) % 360} 60% 8%)`} />
        </linearGradient>
        <radialGradient id={`${gid}-p`} cx="0.35" cy="0.35" r="0.7">
          <stop offset="0" stop-color={`hsl(${hue} 80% 70%)`} />
          <stop offset="1" stop-color={`hsl(${hue} 60% 20%)`} />
        </radialGradient>
      </defs>
      <rect width="100" height="100" fill={`url(#${gid})`} />
      {Array.from({ length: 14 }, (_, i) => (
        <circle
          cx={((h >>> (i % 24)) * (i + 7)) % 100}
          cy={((h >>> ((i + 5) % 24)) * (i + 3)) % 100}
          r={i % 4 === 0 ? 0.9 : 0.5}
          fill="#fff"
          opacity={0.4 + (i % 3) * 0.2}
        />
      ))}
      <circle cx={px} cy={py} r={pr} fill={`url(#${gid}-p)`} opacity="0.9" />
      <ellipse cx={px} cy={py} rx={pr * 1.6} ry={pr * 0.28} fill="none" stroke={`hsl(${hue} 90% 75%)`} stroke-width="0.8" opacity={rnd(4) > 0.5 ? 0.6 : 0} />
      <path d="M0 80 H100" stroke="currentColor" stroke-width="0.4" opacity="0.25" />
      <text x="8" y="26" class="work-art-label">{label}</text>
    </svg>
  );
}
