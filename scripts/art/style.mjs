// Estilo común de las ilustraciones propias: tinta y acuarela sobre pergamino, hecho solo con SVG.
export const INK = '#2b1d12';

export function hashStr(s) {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
}
export function rng(seed) {
  let a = hashStr(seed);
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Aclara (k>0) u oscurece (k<0) un color hex. */
export function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v) => Math.round(k >= 0 ? v + (255 - v) * k : v * (1 + k));
  return '#' + [n >> 16, (n >> 8) & 255, n & 255].map((v) => f(v).toString(16).padStart(2, '0')).join('');
}

export const p = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
export const line = (d, w = 2, color = INK, extra = '') =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
export const circ = (x, y, r, fill, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
export const ell = (x, y, rx, ry, fill, extra = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
/** Forma pintada con borde de tinta. */
export const wash = (d, fill, w = 2.2, extra = '') =>
  `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" filter="url(#wc)" ${extra}/>`;
export const g = (inner, attrs = '') => `<g ${attrs}>${inner}</g>`;
/** Dibuja el mismo contenido espejado respecto de x=200. */
export const mirror = (inner) => inner + `<g transform="translate(400 0) scale(-1 1)">${inner}</g>`;

/** Lámina completa de 400×400: papel, mancha de color y dibujo. */
export function sheet(id, body, { tint = '#8a9a86', tint2 = '#c08a4a', paper = '#ead9b4', dark = false } = {}) {
  const seed = hashStr(id) % 900;
  const r = rng(id);
  const blob = (x, y, rx, ry, c, o) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${o}" filter="url(#bleed)"/>`;
  const stains = Array.from({ length: 5 }, () => blob(50 + r() * 300, 40 + r() * 290, 45 + r() * 60, 35 + r() * 60, r() > 0.45 ? tint : tint2, 0.2 + r() * 0.22)).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
<defs>
<filter id="paper" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="5" seed="${seed}"/><feColorMatrix values="0 0 0 0 .36  0 0 0 0 .24  0 0 0 0 .1  .9 .5 0 0 -.52"/></filter>
<filter id="grain" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="${seed + 3}"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .13  0 0 0 0 .06  0 .9 0 0 -.36"/></filter>
<filter id="bleed" x="-.6" y="-.6" width="2.2" height="2.2"><feGaussianBlur stdDeviation="9" result="b"/><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="5" seed="${seed + 7}"/><feDisplacementMap in="b" scale="85" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="wc" x="-.15" y="-.15" width="1.3" height="1.3" color-interpolation-filters="sRGB">
<feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="4" seed="${seed + 11}" result="n"/>
<feDisplacementMap in="SourceGraphic" in2="n" scale="6" xChannelSelector="R" yChannelSelector="G" result="s"/>
<feColorMatrix in="n" values="0 0 0 0 .1  0 0 0 0 .06  0 0 0 0 .03  1.4 0 0 0 -.66" result="m"/>
<feComposite in="m" in2="s" operator="in" result="pig"/>
<feColorMatrix in="n" values="0 0 0 0 1  0 0 0 0 .95  0 0 0 0 .8  0 1.0 0 0 -.47" result="hi"/>
<feComposite in="hi" in2="s" operator="in" result="lift"/>
<feMerge><feMergeNode in="s"/><feMergeNode in="pig"/><feMergeNode in="lift"/></feMerge></filter>
<filter id="wcs" x="-.1" y="-.1" width="1.2" height="1.2" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="4" seed="${seed + 11}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" result="s"/><feColorMatrix in="n" values="0 0 0 0 .4  0 0 0 0 .2  0 0 0 0 .08  .8 0 0 0 -.36" result="m"/><feComposite in="m" in2="s" operator="in" result="pig"/><feMerge><feMergeNode in="s"/><feMergeNode in="pig"/></feMerge></filter>
<filter id="wcp" x="-.4" y="-.4" width="1.8" height="1.8"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="4" seed="${seed + 5}"/><feDisplacementMap in="SourceGraphic" scale="55" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="ink" x="-.2" y="-.2" width="1.4" height="1.4"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="3" seed="${seed + 17}"/><feDisplacementMap in="SourceGraphic" scale="4" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="soft" x="-.5" y="-.5" width="2" height="2"><feGaussianBlur stdDeviation="7"/></filter>
<filter id="soft2" x="-.5" y="-.5" width="2" height="2"><feGaussianBlur stdDeviation="3"/></filter>
<filter id="glow" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="14"/></filter>
<radialGradient id="vig" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#5a3a18" stop-opacity="0"/><stop offset="1" stop-color="#4a2c10" stop-opacity=".5"/></radialGradient>
<linearGradient id="fadeB" x1="0" y1="0" x2="0" y2="1"><stop offset=".84" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
<mask id="bust"><rect width="400" height="400" fill="url(#fadeB)"/></mask>
</defs>
<rect width="400" height="400" fill="${dark ? '#3a332c' : paper}"/>${stains}
<rect width="400" height="400" filter="url(#paper)" opacity=".55"/>
${body}
<rect width="400" height="400" fill="url(#vig)"/>
<rect width="400" height="400" filter="url(#grain)" opacity=".38"/>
</svg>`;
}
