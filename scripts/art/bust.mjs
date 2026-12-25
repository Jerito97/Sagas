// Retratos de busto: se arman con piezas (pelo, barba, tocado, ropa) según una ficha corta por personaje.
import { INK, circ, ell, g, line, mirror, p, rng, shade, wash } from './style.mjs';

const FACE = 'M146 150 C144 104 168 86 200 86 C232 86 256 104 254 150 C255 178 250 200 238 220 C226 238 212 249 200 249 C188 249 174 238 162 220 C150 200 145 178 146 150Z';
const ROUND = 'M142 154 C140 106 166 88 200 88 C234 88 260 106 258 154 C259 184 252 206 238 222 C226 236 212 243 200 243 C188 243 174 236 162 222 C148 206 141 184 142 154Z';
const WIDE = 'M140 150 C138 104 164 86 200 86 C236 86 262 104 260 150 C261 180 258 204 246 224 C232 242 214 250 200 250 C186 250 168 242 154 224 C142 204 139 180 140 150Z';

function strands(id, d0, n, color, w = 1.3, o = 0.55) {
  const r = rng(id + d0.length);
  return Array.from({ length: n }, () => {
    const dx = (r() - 0.5) * 2;
    return line(d0(r, dx), w * (0.6 + r()), color, `opacity="${(o * (0.5 + r() * 0.6)).toFixed(2)}" filter="url(#ink)"`);
  }).join('');
}

const backHair = {
  long: 'M200 66 C134 62 118 112 124 170 C128 220 112 262 104 312 C150 330 250 330 296 312 C288 262 272 220 276 170 C282 112 266 62 200 66Z',
  shoulder: 'M200 68 C138 64 122 110 126 166 C128 206 118 236 122 266 C156 284 244 284 278 266 C282 236 272 206 274 166 C278 110 262 64 200 68Z',
  short: 'M200 70 C146 66 130 104 134 150 C136 174 140 190 148 204 L252 204 C260 190 264 174 266 150 C270 104 254 66 200 70Z',
  bob: 'M200 66 C138 62 124 106 126 156 C126 190 124 214 132 236 L268 236 C276 214 274 190 274 156 C276 106 262 62 200 66Z',
  curly: 'M200 58 C176 48 156 60 146 74 C126 80 118 102 124 120 C112 136 116 160 126 170 C122 190 136 206 150 204 L250 204 C264 206 278 190 274 170 C284 160 288 136 276 120 C282 102 274 80 254 74 C244 60 224 48 200 58Z',
  bigcurls: 'M200 50 C166 40 138 56 128 80 C106 94 104 124 112 142 C98 164 104 192 114 206 C108 232 126 256 146 252 L254 252 C274 256 292 232 286 206 C296 192 302 164 288 142 C296 124 294 94 272 80 C262 56 234 40 200 50Z',
};
const frontHair = {
  part: ['M200 80 C182 94 164 112 154 166 C140 146 134 112 146 90 C162 66 186 64 200 70 C214 64 238 66 254 90 C266 112 260 146 246 166 C236 112 218 94 200 80Z'],
  side: ['M146 146 C140 104 156 70 204 68 C248 66 264 104 254 146 C250 124 244 110 232 102 C206 110 172 108 158 112 C150 122 148 134 146 146Z'],
  short: ['M145 142 C138 98 160 68 200 68 C240 68 262 98 255 142 C250 122 242 108 226 104 C208 98 192 98 174 104 C158 108 150 122 145 142Z'],
  buzz: ['M146 136 C142 98 164 78 200 78 C236 78 258 98 254 136 C250 116 238 104 200 102 C162 104 150 116 146 136Z'],
  receding: ['M145 150 C138 104 158 74 200 72 C242 74 262 104 255 150 C250 128 246 112 238 104 C226 92 214 88 200 92 C186 88 174 92 162 104 C154 112 150 128 145 150Z'],
  fringe: ['M145 152 C136 98 160 66 200 66 C240 66 264 98 255 152 C250 136 246 126 240 122 C228 128 216 118 206 124 C192 118 178 130 162 122 C152 128 148 138 145 152Z'],
  slick: ['M146 132 C146 92 168 70 202 70 C236 70 254 94 254 132 C246 108 230 94 200 92 C170 94 154 108 146 132Z'],
  curls: [
    'M142 150 C130 138 132 120 142 114 C136 96 152 82 164 84 C170 68 190 66 200 74 C212 64 232 68 238 84 C252 82 264 98 258 114 C270 122 268 140 258 150 C254 134 248 126 238 122 C230 130 218 126 212 116 C204 126 190 126 184 116 C176 128 164 126 158 122 C150 128 146 138 142 150Z',
  ],
  swept: ['M146 150 C136 100 158 60 214 62 C252 62 264 102 254 146 C250 122 238 106 222 98 C202 116 172 112 160 116 C150 126 148 138 146 150Z'],
};

function hairLines(id, style, dark, light) {
  const long = style === 'long' || style === 'shoulder' || style === 'bob';
  if (!long) return '';
  const end = style === 'long' ? 305 : style === 'bob' ? 232 : 264;
  const side = (s) =>
    strands(
      id + s,
      (r) => {
        const x = 200 + s * (58 + r() * 14);
        const e = 200 + s * (58 + r() * (style === 'long' ? 34 : 18));
        return `M${200 + s * (20 + r() * 40)} ${84 + r() * 22} C${x} ${120 + r() * 20} ${x} ${180} ${e} ${end - r() * 40}`;
      },
      15,
      dark,
      1.5,
      0.7,
    ) +
    strands(id + s + 'l', (r) => `M${200 + s * (30 + r() * 30)} ${92 + r() * 16} C${200 + s * 62} 130 ${200 + s * 66} 190 ${200 + s * (62 + r() * 20)} ${end - 30 - r() * 50}`, 6, light, 1.4, 0.6);
  return side(-1) + side(1);
}

function features(c, skin) {
  const sh = shade(skin, -0.42);
  const dk = shade(skin, -0.62);
  const brow = c.brow ?? shade(c.hair && c.hair !== 'none' ? c.hair : '#5a4632', -0.25);
  const old = c.age === 'old';
  const fem = !!c.fem;
  const ey = 164;
  const eye = (s) => {
    const x = 200 + s * 27;
    const o = 200 + s * 41;
    const i = 200 + s * 14;
    return (
      ell(x, ey, 19, 11, sh, 'opacity=".3" filter="url(#soft2)"') +
      p(`M${i} ${ey + 2} Q${x - s * 2} ${ey - 8.5} ${o} ${ey - 1} Q${x} ${ey + 7.5} ${i} ${ey + 2}Z`, '#efe4cf') +
      circ(x, ey - 0.8, 5.7, c.eyes ?? '#5d7a86') +
      circ(x, ey - 0.8, 2.7, '#17100b') +
      circ(x - 2, ey - 3, 1.4, '#fff') +
      line(`M${i} ${ey + 1} Q${x - s * 2} ${ey - 9.5} ${o + s * (fem ? 3 : 1)} ${ey - (fem ? 3 : 1)}`, fem ? 3.2 : 2.6, '#24170e') +
      line(`M${i + s * 3} ${ey + 4} Q${x} ${ey + 8} ${o} ${ey + 1}`, 1, dk, 'opacity=".6"') +
      line(`M${i + s} ${ey - 9} Q${x} ${ey - 15} ${o} ${ey - 7}`, 1, dk, 'opacity=".5"') +
      line(`M${i - s} ${ey - (c.stern ? 13 : 17)} Q${x + s * 2} ${ey - 25} ${o + s * 5} ${ey - 15}`, fem ? 3.2 : old ? 4 : 5.2, brow, 'opacity=".92"') +
      (old ? line(`M${i + s * 2} ${ey + 12} Q${x} ${ey + 17} ${o - s * 2} ${ey + 9}`, 1.1, dk, 'opacity=".55"') + line(`M${o + s * 3} ${ey} l${s * 8} -4 M${o + s * 3} ${ey + 4} l${s * 8} 3`, 1, dk, 'opacity=".5"') : '')
    );
  };
  const mouth = c.smile
    ? line('M180 218 Q200 230 220 217', 2.6, shade(skin, -0.66)) + p('M182 219 Q200 238 218 218 Q200 227 182 219Z', fem ? '#a8483f' : shade(skin, -0.3), 'opacity=".6"')
    : line('M180 218 Q190 219 200 219.5 Q210 219 220 218', 2.6, shade(skin, -0.66)) +
      p(fem ? 'M183 218 Q192 211 200 215 Q208 211 217 218 Q200 232 183 218Z' : 'M186 220 Q200 230 214 220 Q200 223 186 220Z', fem ? '#a5473f' : sh, `opacity="${fem ? 0.62 : 0.5}"`);
  return (
    eye(-1) +
    eye(1) +
    line('M192 160 Q189 180 186 192 Q186 200 194 200 M206 201 Q214 201 213 193', 1.7, dk, 'opacity=".75"') +
    p('M205 156 Q212 180 215 194 Q208 204 199 202 Q206 184 205 156Z', sh, 'opacity=".32"') +
    mouth +
    line('M192 233 Q200 236 208 233', 1.2, dk, 'opacity=".4"') +
    (old
      ? line('M178 196 Q170 206 171 217 M222 196 Q230 206 229 217', 1.4, dk, 'opacity=".6"') +
        line('M172 124 Q200 117 228 124 M176 134 Q200 128 224 134 M182 114 Q200 109 218 114', 1.1, dk, 'opacity=".45"')
      : '') +
    (c.stern ? line('M195 150 l2 -9 M205 150 l-2 -9', 1.4, dk, 'opacity=".6"') : '') +
    (c.scar ? line(c.scar, 2.4, '#8a3f34', 'opacity=".8"') : '')
  );
}

function beard(id, kind, color) {
  if (!kind) return '';
  const dk = shade(color, -0.45);
  const lt = shade(color, 0.3);
  const st = (n, len, spread) => strands(id + 'b', (r) => { const x = 160 + r() * 80; return `M${x} ${212 + r() * 20} Q${x + (x - 200) * 0.15} ${240 + r() * len * 0.4} ${200 + (x - 200) * spread} ${240 + r() * len}`; }, n, dk, 1.3, 0.65) + strands(id + 'bl', (r) => { const x = 166 + r() * 68; return `M${x} ${222 + r() * 16} Q${x} ${240 + len * 0.3} ${200 + (x - 200) * spread} ${236 + r() * len}`; }, n / 2, lt, 1.3, 0.6);
  const mous = wash('M200 204 C188 202 176 208 170 222 C182 218 192 217 200 213 C208 217 218 218 230 222 C224 208 212 202 200 204Z', color, 1.2);
  const open = line('M186 222 Q200 227 214 222', 3, '#4a2a20');
  switch (kind) {
    case 'stubble':
      return p('M150 190 C158 226 180 249 200 249 C220 249 242 226 250 190 C240 206 226 204 200 204 C174 204 160 206 150 190Z', color, 'opacity=".34" filter="url(#soft2)"');
    case 'moustache':
      return mous;
    case 'goatee':
      return mous + wash('M184 230 Q200 224 216 230 Q214 256 200 264 Q186 256 184 230Z', color, 1.3);
    case 'short':
      return wash('M147 176 C148 226 176 260 200 260 C224 260 252 226 253 176 C246 202 232 206 218 204 Q200 200 182 204 C168 206 154 202 147 176Z', color, 1.4) + mous + open + st(16, 14, 0.8);
    case 'full':
      return wash('M146 172 C142 236 168 288 200 292 C232 288 258 236 254 172 C246 204 232 206 218 203 Q200 199 182 203 C168 206 154 204 146 172Z', color, 1.5) + mous + open + st(26, 44, 0.75);
    case 'long':
      return wash('M146 172 C134 240 158 330 198 384 C242 330 266 240 254 172 C246 204 232 206 218 203 Q200 199 182 203 C168 206 154 204 146 172Z', color, 1.6) + mous + open + st(44, 130, 0.45);
    default:
      return '';
  }
}

function clothes(c) {
  const a = c.cloth ?? '#5b4a36';
  const b = c.cloth2 ?? shade(a, -0.35);
  const t = c.trim ?? '#b58c3e';
  const base = wash('M40 410 C46 336 92 304 150 288 Q200 306 250 288 C308 304 354 336 360 410Z', a, 2.4);
  const folds = line('M92 402 Q100 350 128 316 M308 402 Q300 350 272 316 M128 404 Q134 366 148 338 M272 404 Q266 366 252 338', 2, shade(a, -0.5), 'opacity=".55" filter="url(#ink)"');
  const shadow = p('M250 288 C308 304 354 336 360 410 L252 410 Q262 350 250 288Z', shade(a, -0.6), 'opacity=".28"');
  const kinds = {
    robe: () => base + shadow + folds + wash('M150 286 L200 372 L250 286 L266 296 L206 410 L186 410 L134 296Z', b, 2) + line('M146 292 L198 380 M254 292 L202 380', 2.6, t, 'opacity=".75" filter="url(#ink)"'),
    tunic: () => base + shadow + folds + wash('M160 282 Q200 330 240 282 L248 294 Q200 350 152 294Z', b, 1.8) + line('M200 326 V404', 2, shade(a, -0.55)),
    high: () => base + shadow + folds + wash('M154 262 Q200 292 246 262 L254 306 Q200 332 146 306Z', b, 2) + line('M200 292 V404', 2.2, t, 'opacity=".8"'),
    uniform: () => base + shadow + wash('M156 258 Q200 286 244 258 L250 300 Q200 324 150 300Z', a, 2) + line('M200 288 L214 404', 2.4, shade(a, -0.6)) + g(['#a53a2c', '#a53a2c', '#33689c'].map((f, i) => `<rect x="${242 + i * 13}" y="352" width="11" height="9" fill="${f}" stroke="${INK}"/>`).join(''), 'filter="url(#ink)"'),
    armor: () => base + shadow + mirror(wash('M40 404 C40 344 78 306 132 300 C140 330 128 366 92 404Z', c.metal ?? '#8d8f8e', 2.4) + line('M54 380 Q80 336 130 322 M72 396 Q94 358 130 342', 1.8, INK, 'opacity=".6"')) + wash('M150 284 Q200 318 250 284 L256 312 Q200 346 144 312Z', c.metal ?? '#8d8f8e', 2) + line('M150 320 Q200 354 250 320', 3, t, 'opacity=".8"'),
    vest: () => wash('M40 410 C46 336 92 304 150 288 Q200 306 250 288 C308 304 354 336 360 410Z', c.shirt ?? '#d9cba8', 2.4) + mirror(wash('M108 410 C104 360 118 320 142 292 L158 288 L186 410Z', a, 2.2)) + line('M190 340 h20 M190 364 h20 M190 388 h20', 3.4, t) + wash('M160 280 L200 312 L240 280 L246 292 L212 330 L200 316 L188 330 L154 292Z', c.shirt ?? '#d9cba8', 1.8),
    dress: () => wash('M60 410 C62 344 104 318 146 304 Q200 366 254 304 C296 318 338 344 340 410Z', a, 2.4) + line('M146 306 Q200 370 254 306', 4, t, 'opacity=".85" filter="url(#ink)"') + folds,
    fur: () => base + shadow + folds + mirror(wash('M46 366 C70 312 116 286 152 274 C164 296 176 318 194 346 L184 410 L150 410 C146 360 128 340 104 344 C80 350 62 366 46 366Z', c.fur ?? '#7a6347', 2) + strands(c.id + 'fur', (r) => { const x = 66 + r() * 100; const y = 346 - (x - 66) * 0.55 + r() * 26; return `M${x} ${y} l${-6 + r() * 6} ${12 + r() * 10}`; }, 34, shade(c.fur ?? '#7a6347', -0.5), 1.8, 0.8)),
  };
  const s = (kinds[c.wear ?? 'robe'] ?? kinds.robe)();
  const cloak = c.cloak ? mirror(wash('M26 410 C34 336 84 296 146 276 L158 292 C128 322 112 362 110 410Z', c.cloak, 2.4) + line('M60 404 Q74 348 118 312', 2, shade(c.cloak, -0.5), 'opacity=".6"')) + circ(200, 300, 0, 'none') : '';
  const clasp = c.clasp ? wash('M200 290 l12 14 -12 16 -12 -16Z', c.clasp, 1.8) : '';
  const strap = c.strap ? wash('M116 318 L136 306 L292 410 L262 410Z', c.strap, 2) : '';
  return s + cloak + strap + clasp;
}

function headgear(c) {
  const t = c.trim ?? '#c49a44';
  const h = c.hat;
  if (!h) return '';
  const [kind, color = '#5b4a36'] = h;
  switch (kind) {
    case 'hood':
      return wash('M200 34 C130 34 98 96 104 172 C108 224 116 268 146 300 C140 262 134 222 138 170 C140 116 164 84 200 84 C236 84 260 116 262 170 C266 222 260 262 254 300 C284 268 292 224 296 172 C302 96 270 34 200 34Z', color, 2.6) + line('M124 110 Q138 72 172 54 M116 170 Q116 212 130 252 M284 170 Q284 212 270 252', 2, shade(color, -0.5), 'opacity=".6" filter="url(#ink)"') + (c.hoodShadow ? p('M146 150 C144 104 168 86 200 86 C232 86 256 104 254 150 C250 160 230 150 200 150 C170 150 150 160 146 150Z', '#140d08', `opacity="${c.hoodShadow}" filter="url(#soft)"`) : '');
    case 'wizard':
      return wash('M150 100 C166 70 176 26 214 2 C226 -6 232 6 224 16 C222 46 236 78 252 100 C232 88 172 88 150 100Z', color, 2.6) + line('M178 80 Q190 40 212 14 M222 84 Q212 56 214 34', 2, shade(color, -0.5), 'opacity=".55"') + wash('M74 116 C120 80 280 80 330 116 C334 126 318 124 300 120 C250 104 156 104 104 122 C86 126 70 126 74 116Z', shade(color, -0.12), 2.6);
    case 'flat':
      return wash('M126 100 C130 60 162 50 206 50 C252 50 274 66 274 98 C238 82 164 82 126 100Z', color, 2.4) + wash('M110 108 C150 82 250 80 292 104 C256 98 160 100 110 108Z', shade(color, -0.25), 2);
    case 'widehat':
      return wash('M144 96 C146 56 164 40 200 42 C236 40 254 56 256 96 C232 88 168 88 144 96Z', color, 2.4) + line('M146 88 Q200 76 254 88', 6, shade(color, -0.5)) + wash('M66 112 C104 84 296 84 334 112 C338 120 318 118 296 114 C240 100 160 100 104 114 C82 118 62 120 66 112Z', shade(color, -0.1), 2.6);
    case 'circlet':
      return line('M146 128 Q200 108 254 128', 5, INK) + line('M146 128 Q200 108 254 128', 3, color) + wash('M200 106 l7 11 -7 13 -7 -13Z', c.gem ?? '#dfe9ee', 1.4);
    case 'crown':
      return wash('M144 118 L138 70 L160 92 L170 54 L186 88 L200 42 L214 88 L230 54 L240 92 L262 70 L256 118 Q200 100 144 118Z', color, 2.2) + [160, 200, 240].map((x, i) => circ(x, i === 1 ? 98 : 104, 4.5, c.gem ?? '#8a2f2a', `stroke="${INK}"`)).join('');
    case 'band':
      return wash('M145 122 Q200 98 255 122 L255 136 Q200 112 145 136Z', color, 1.8);
    case 'helm':
      return wash('M136 150 C130 84 158 56 200 54 C242 56 270 84 264 150 L252 154 C252 126 240 114 208 112 L206 176 L194 176 L192 112 C160 114 148 126 148 154Z', color, 2.6) + line('M200 56 V112 M146 120 Q200 96 254 120', 2.6, t) + mirror(wash('M138 146 L150 152 L156 214 L140 200Z', color, 2));
    case 'horsehelm':
      return wash('M200 30 C262 26 300 70 300 150 C290 118 270 92 250 82 L206 58Z', '#e6dcc4', 1.8) + strands(c.id + 'plume', (r) => `M${206 + r() * 40} ${40 + r() * 20} Q${270 + r() * 20} ${60 + r() * 20} ${284 + r() * 14} ${110 + r() * 34}`, 18, '#8d7d5c', 1.4, 0.8) + wash('M136 150 C130 84 158 56 200 54 C242 56 270 84 264 150 L252 154 C252 126 240 114 208 112 L206 176 L194 176 L192 112 C160 114 148 126 148 154Z', color, 2.6) + line('M146 120 Q200 96 254 120', 4, t) + mirror(wash('M138 146 L150 152 L158 220 L140 202Z', color, 2));
    default:
      return '';
  }
}

/** Dibuja un busto humano, élfico, enano o hobbit a partir de su ficha. */
export function bust(c) {
  const skin = c.skin ?? '#d9ab84';
  const hair = c.hair ?? '#5a3d26';
  const bald = hair === 'none';
  const hd = bald ? skin : shade(hair, -0.5);
  const hl = bald ? skin : shade(hair, 0.32);
  const face = c.face === 'round' ? ROUND : c.face === 'wide' ? WIDE : FACE;
  const [bk, fr] = c.cut ?? ['short', 'short'];
  const ears = c.ears === 'elf' ? mirror(wash('M150 178 C140 172 132 158 118 122 C136 134 148 142 151 154Z', skin, 1.8) + line('M145 170 Q138 156 129 138', 1.4, shade(skin, -0.5), 'opacity=".7"')) : c.ears === 'hobbit' ? mirror(wash('M148 186 C136 184 126 168 126 138 C138 142 148 148 150 160Z', skin, 1.8) + line('M144 176 Q136 164 134 150', 1.4, shade(skin, -0.5), 'opacity=".7"')) : c.ears === 'none' ? '' : mirror(wash('M149 184 C139 186 133 172 134 158 C137 148 146 150 149 158Z', skin, 1.8));
  const clip = `<clipPath id="fc"><path d="${face}"/></clipPath>`;
  const faceShade = `<g clip-path="url(#fc)">${p('M216 80 C236 130 232 200 208 252 L270 252 L270 80Z', shade(skin, -0.55), 'opacity=".34" filter="url(#soft)"')}${ell(172, 196, 16, 12, '#c4553c', `opacity="${c.fem || c.face === 'round' ? 0.26 : 0.14}" filter="url(#soft2)"`)}${ell(228, 196, 14, 12, '#a8402c', `opacity="${c.fem || c.face === 'round' ? 0.24 : 0.12}" filter="url(#soft2)"`)}${ell(180, 118, 26, 16, '#fff3d8', 'opacity=".28" filter="url(#soft)"')}${p('M140 76 H260 V112 Q200 92 140 112Z', '#2a170c', `opacity="${bald ? 0 : 0.35}" filter="url(#soft)"`)}</g>`;
  const neck = wash('M168 222 L166 284 Q200 322 234 284 L232 222Z', shade(skin, -0.12), 2) + p('M168 232 Q200 268 232 232 L234 270 Q200 268 168 254Z', shade(skin, -0.6), 'opacity=".42" filter="url(#soft2)"');
  const front = bald ? '' : (frontHair[fr] ?? frontHair.short).map((d) => wash(d, hair, 1.8)).join('') + strands(c.id + 'f', (r) => { const x = 154 + r() * 92; const s = x < 200 ? -1 : 1; return `M${200 + (x - 200) * 0.35} ${74 + r() * 8} Q${x} ${84 + r() * 8} ${200 + s * (30 + r() * 24)} ${100 + r() * 14}`; }, 12, hd, 1.4, 0.7) + strands(c.id + 'g', (r) => { const s = r() > 0.5 ? 1 : -1; return `M${200 + s * 8} 76 Q${200 + s * 34} 80 ${200 + s * (40 + r() * 12)} ${100 + r() * 8}`; }, 4, hl, 1.5, 0.7);
  const back = bald ? '' : wash(backHair[bk] ?? backHair.short, shade(hair, -0.14), 2.2) + hairLines(c.id, bk, hd, hl);
  const locks = c.locks ? mirror(wash('M152 116 C140 150 146 196 138 240 C136 268 142 284 150 294 C158 262 154 230 156 196 C156 164 150 146 158 122Z', hair, 1.6)) + strands(c.id + 'lk', (r) => { const s = r() > 0.5 ? 1 : -1; return `M${200 + s * (46 + r() * 6)} 126 C${200 + s * 58} 170 ${200 + s * 50} 210 ${200 + s * (54 + r() * 8)} ${250 + r() * 30}`; }, 14, hd, 1.2, 0.7) : '';
  const braids = c.braids ? mirror(Array.from({ length: 7 }, (_, i) => wash(`M${142 - i * 1.5} ${206 + i * 17} q12 -8 20 2 q-2 14 -14 14 q-10 -4 -6 -16Z`, hair, 1.5)).join('')) : '';
  const beads = c.beads ? mirror([244, 262].map((y) => `<rect x="138" y="${y}" width="14" height="8" rx="2" fill="${c.trim ?? '#c49a44'}" stroke="${INK}"/>`).join('')) : '';
  const zoom = c.zoom ?? (c.hat?.[0] === 'wizard' ? 1.04 : 1.16);
  const figure =
    ell(208, 214, 118, 150, '#2a1a0c', 'opacity=".22" filter="url(#glow)"') +
    (c.behind ?? '') +
    (c.hat?.[0] === 'hood' ? wash('M200 40 C132 40 102 100 108 176 C112 232 122 270 150 298 L250 298 C278 270 288 232 292 176 C298 100 268 40 200 40Z', shade(c.hat[1], -0.55), 2) : '') +
    back + neck + g(clothes(c), 'transform="translate(0 -26)"') + ears +
    wash(face, skin, 2.2).replace('#wc', '#wcs') + faceShade + (c.marks ?? '') + features(c, skin) +
    beard(c.id, c.beard, c.beardColor ?? (bald ? '#8a8178' : hair)) +
    front + locks + braids + beads + headgear(c) + (c.over ?? '');
  return `<defs>${clip}</defs>` + g(g(figure, `transform="translate(200 ${c.hat ? 212 : 196}) scale(${zoom}) translate(-200 -180)"`), 'mask="url(#bust)"');
}
