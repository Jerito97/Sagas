/** Cabecera de El Señor de los Anillos: arte 100% propio (cordilleras al atardecer, un volcán lejano y una estrella). */
export function LotrHero({ name, tagline }: { name: string; tagline?: string }) {
  return (
    <div class="hero">
      <svg class="hero-art" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="me-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#14161f" />
            <stop offset="0.55" stop-color="#3a2a2a" />
            <stop offset="0.85" stop-color="#7a3f26" />
          </linearGradient>
          <radialGradient id="me-ember" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stop-color="#ff8a3d" stop-opacity="0.9" />
            <stop offset="1" stop-color="#ff8a3d" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="me-star" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stop-color="#fff6d8" />
            <stop offset="1" stop-color="#fff6d8" stop-opacity="0" />
          </radialGradient>
          <linearGradient id="me-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.62" stop-color="var(--bg)" stop-opacity="0" />
            <stop offset="1" stop-color="var(--bg)" stop-opacity="1" />
          </linearGradient>
        </defs>
        <rect width="400" height="260" fill="url(#me-sky)" />
        <circle cx="318" cy="46" r="16" fill="url(#me-star)" />
        <path d="M318 32v28M304 46h28" stroke="#fff6d8" stroke-width="0.8" opacity="0.8" />
        {/* volcán lejano con resplandor */}
        <circle cx="300" cy="168" r="60" fill="url(#me-ember)" opacity="0.55" />
        <path d="M250 200 L292 150 L300 146 L308 150 L350 200 Z" fill="#2a1a17" />
        <path d="M296 148 q4 -14 -2 -26 q8 10 6 26z" fill="#ff8a3d" opacity="0.7" />
        {/* cordilleras en capas, más nítidas cuanto más cerca */}
        <path d="M0 190 L40 160 L70 175 L110 140 L150 172 L190 150 L230 182 L260 170 L400 200 L400 260 L0 260 Z" fill="#3b3a4a" opacity="0.75" />
        <path d="M0 205 L50 178 L95 196 L140 170 L185 198 L235 184 L285 204 L340 186 L400 208 L400 260 L0 260 Z" fill="#26302a" />
        <path d="M0 230 Q60 205 120 222 T240 218 T400 226 L400 260 L0 260 Z" fill="#1a2419" />
        {/* sendero sinuoso */}
        <path d="M200 260 Q186 244 204 236 Q224 228 210 220 Q200 214 214 210" stroke="#d9b35a" stroke-width="2" fill="none" opacity="0.45" stroke-linecap="round" />
        <rect width="400" height="260" fill="url(#me-fade)" />
      </svg>
      <div class="hero-text">
        <h1 class="hero-title">{name}</h1>
        {tagline && <p class="hero-tagline">{tagline}</p>}
      </div>
    </div>
  );
}
