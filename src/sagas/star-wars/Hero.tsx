/** Cabecera de Star Wars: arte 100% propio (campo de estrellas, planeta, luna y una nave inventada). */
export function StarWarsHero({ name, tagline }: { name: string; tagline?: string }) {
  const stars = Array.from({ length: 70 }, (_, i) => {
    const x = (i * 137.5) % 400;
    const y = (i * 71.3 + (i % 7) * 13) % 230;
    return <circle cx={x} cy={y} r={i % 9 === 0 ? 1.2 : 0.6} fill="#fff" opacity={0.3 + ((i * 7) % 10) / 15} />;
  });
  return (
    <div class="hero">
      <svg class="hero-art" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="sw-planet" cx="0.5" cy="0" r="1">
            <stop offset="0" stop-color="#3fd4ff" stop-opacity="0.9" />
            <stop offset="0.25" stop-color="#0d5a80" />
            <stop offset="1" stop-color="#02121e" />
          </radialGradient>
          <radialGradient id="sw-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0.85" stop-color="#4fdcff" stop-opacity="0.45" />
            <stop offset="1" stop-color="#4fdcff" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="sw-moon" cx="0.3" cy="0.3" r="0.8">
            <stop offset="0" stop-color="#9fb3c4" />
            <stop offset="1" stop-color="#1b2633" />
          </radialGradient>
          <linearGradient id="sw-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.6" stop-color="var(--bg)" stop-opacity="0" />
            <stop offset="1" stop-color="var(--bg)" stop-opacity="1" />
          </linearGradient>
        </defs>
        {stars}
        <circle cx="322" cy="62" r="44" fill="url(#sw-moon)" />
        <circle cx="306" cy="52" r="6" fill="#000" opacity="0.18" />
        <circle cx="335" cy="80" r="9" fill="#000" opacity="0.14" />
        <circle cx="340" cy="44" r="3.5" fill="#000" opacity="0.2" />
        <circle cx="200" cy="520" r="330" fill="url(#sw-glow)" />
        <circle cx="200" cy="520" r="310" fill="url(#sw-planet)" />
        {/* nave inventada: casco en cuña con dos motores */}
        <g transform="translate(250 175) rotate(-14)" class="hero-ship">
          <path d="M0 0 L62 -6 L70 0 L62 6 Z" fill="#c9d4de" />
          <path d="M18 -4 L30 -16 L40 -16 L36 -4 Z M18 4 L30 16 L40 16 L36 4 Z" fill="#8fa1b2" />
          <rect x="-6" y="-3.5" width="8" height="7" rx="1.5" fill="#6b7b8a" />
          <path d="M-6 -2 L-26 -1 L-26 1 L-6 2 Z" fill="#ffb347" opacity="0.9" />
          <path d="M56 -2 L66 0 L56 2 Z" fill="#3fd4ff" />
        </g>
        <rect width="400" height="260" fill="url(#sw-fade)" />
      </svg>
      <div class="hero-text">
        <h1 class="hero-title">{name}</h1>
        {tagline && <p class="hero-tagline">{tagline}</p>}
      </div>
    </div>
  );
}
