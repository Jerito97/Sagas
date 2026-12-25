/** Ventanas encendidas del castillo: [x, y]. */
const windows = [
  [118, 150], [118, 166], [146, 128], [146, 146], [172, 158], [184, 158], [196, 158], [208, 158], [220, 158],
  [236, 104], [236, 122], [236, 140], [262, 138], [262, 154], [286, 160], [92, 172],
];
/** Velas flotantes: [x, y, escala]. */
const candles = [[36, 58, 1], [78, 30, 0.7], [330, 70, 1], [366, 36, 0.75], [300, 28, 0.55], [122, 60, 0.55]];
const tower = (x: number, w: number, top: number) => `M${x - w / 2} 200 V${top} L${x - w / 2 - 4} ${top} L${x} ${top - w * 1.9} L${x + w / 2 + 4} ${top} L${x + w / 2} ${top} V200 Z`;

/** Cabecera de Harry Potter: arte 100% propio (un castillo de muchas torres junto al agua, velas y luna). */
export function HpHero({ name, tagline }: { name: string; tagline?: string }) {
  return (
    <div class="hero">
      <svg class="hero-art" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="hp-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#0f1330" />
            <stop offset="0.6" stop-color="#33305c" />
            <stop offset="0.9" stop-color="#7a4a62" />
          </linearGradient>
          <radialGradient id="hp-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stop-color="#ffcf7a" stop-opacity="0.95" />
            <stop offset="1" stop-color="#ffb347" stop-opacity="0" />
          </radialGradient>
          <linearGradient id="hp-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.66" stop-color="var(--bg)" stop-opacity="0" />
            <stop offset="1" stop-color="var(--bg)" stop-opacity="1" />
          </linearGradient>
        </defs>
        <rect width="400" height="260" fill="url(#hp-sky)" />
        <circle cx="196" cy="70" r="84" fill="#f4e6c0" opacity="0.1" />
        <circle cx="196" cy="70" r="40" fill="#f4e6c0" opacity="0.9" />
        <g fill="#fff4d8">
          {[[20, 20], [60, 90], [104, 24], [150, 14], [260, 20], [276, 66], [344, 110], [386, 84], [14, 120]].map(([x, y]) => <circle cx={x} cy={y} r="1.1" opacity="0.8" />)}
        </g>
        <path d="M0 176 L44 130 L80 160 L120 122 L170 168 L240 130 L290 164 L336 124 L400 172 V260 H0Z" fill="#2c2d54" />
        {/* castillo */}
        <g fill="#15152b">
          <path d={[tower(92, 16, 164), tower(118, 20, 140), tower(146, 22, 118), tower(236, 24, 94), tower(262, 18, 130), tower(286, 20, 152), tower(180, 12, 134)].join(' ')} />
          <path d="M140 200 V152 L152 138 H224 L232 152 V200 Z M84 200 V180 H300 V200 Z" />
          <path d="M56 214 Q74 188 104 186 H290 Q318 190 336 214 Z" />
        </g>
        {windows.map(([x, y]) => (
          <>
            <circle cx={x} cy={y} r="7" fill="url(#hp-glow)" opacity="0.6" />
            <rect x={x - 1.8} y={y - 4} width="3.6" height="8" rx="1.8" fill="#ffd98a" />
          </>
        ))}
        {/* agua y reflejos */}
        <path d="M0 210 H400 V260 H0Z" fill="#1c2244" />
        <path d="M150 220h40M206 228h54M120 234h36M176 242h30M244 216h26" stroke="#ffcf7a" stroke-width="1.6" opacity="0.4" stroke-linecap="round" />
        {/* velas flotantes */}
        {candles.map(([x, y, s]) => (
          <g transform={`translate(${x} ${y}) scale(${s})`}>
            <circle r="17" cy="-4" fill="url(#hp-glow)" />
            <path d="M0 -13 q5 8 0 12 q-5 -4 0 -12Z" fill="#fff0b8" />
            <rect x="-3" y="0" width="6" height="22" rx="1.4" fill="#f1e6cc" />
          </g>
        ))}
        <rect width="400" height="260" fill="url(#hp-fade)" />
      </svg>
      <div class="hero-text">
        <h1 class="hero-title">{name}</h1>
        {tagline && <p class="hero-tagline">{tagline}</p>}
      </div>
    </div>
  );
}
