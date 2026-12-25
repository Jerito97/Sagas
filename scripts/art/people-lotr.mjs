import { INK, circ, ell, g, line, mirror, p, rng, shade, wash } from './style.mjs';

const lines = (id, n, f) => { const r = rng(id); return Array.from({ length: n }, () => f(r)).join(''); };
const big = (inner, z = 1, y = 0) => g(g(inner, `transform="translate(200 ${200 + y}) scale(${z}) translate(-200 -200)"`), 'mask="url(#bust)"');

const gollum = () => {
  const s = '#a9a78a';
  return big(
    wash('M96 410 C100 350 140 318 176 300 L224 300 C262 318 300 350 304 410Z', shade(s, -0.12)) + line('M150 330 Q176 346 188 322 M250 330 Q224 346 212 322 M130 380 Q170 366 196 380 M270 380 Q230 366 204 380', 2, shade(s, -0.55), 'opacity=".6"') +
    wash('M172 256 L170 312 Q200 330 230 312 L228 256Z', shade(s, -0.18)) +
    mirror(wash('M116 178 C92 158 78 164 74 184 C76 216 98 232 122 224Z', s) + line('M112 192 Q94 178 88 192 Q92 210 112 212', 1.6, shade(s, -0.55))) +
    wash('M200 66 C142 66 110 108 112 164 C112 214 144 248 168 268 Q200 290 232 268 C256 248 288 214 288 164 C290 108 258 66 200 66Z', s, 2.4) +
    p('M214 70 C262 80 286 120 286 166 C284 216 256 246 230 268 Q250 170 214 70Z', '#3a3420', 'opacity=".3" filter="url(#soft)"') +
    mirror(ell(160, 168, 34, 30, shade(s, -0.6), 'opacity=".5" filter="url(#soft2)"') + ell(160, 168, 24, 21, '#e9ecd8', `stroke="${INK}" stroke-width="2.4"`) + circ(163, 169, 13, '#7fa9b4') + circ(163, 169, 6, '#10100c') + circ(158, 163, 3.4, '#fff') + line('M130 150 Q158 130 186 156', 2.6, INK, 'opacity=".7"') + line('M138 192 Q160 204 182 192', 1.6, INK, 'opacity=".5"')) +
    line('M192 178 L186 208 Q192 216 200 212 Q208 216 214 208 L208 178', 2, INK, 'opacity=".65"') +
    wash('M150 232 Q200 222 250 232 Q200 268 150 232Z', '#3a211a', 2) + p('M166 232 l5 9 6 -10 M188 230 l5 9 7 -9 M212 230 l5 10 6 -8', '#d9d2ac') +
    lines('gol', 18, (r) => { const s = r() > 0.5 ? 1 : -1; return line(`M${200 + s * (4 + r() * 40)} ${70 + r() * 10} Q${200 + s * (78 + r() * 12)} ${84 + r() * 16} ${200 + s * (90 + r() * 16)} ${190 + r() * 70}`, 1.4, '#3c352a', 'opacity=".7" filter="url(#ink)"'); }), 1.02);
};
const sauron = () => {
  const m = '#33333a';
  return big(
    circ(200, 170, 130, '#e2662a', 'opacity=".55" filter="url(#glow)"') + circ(200, 190, 80, '#ffb347', 'opacity=".5" filter="url(#glow)"') +
    mirror(wash('M20 410 C36 340 88 300 150 286 L196 410Z', m) + wash('M70 330 L38 246 L104 304Z M112 304 L98 232 L146 288Z', shade(m, 0.12)) + line('M48 396 Q90 330 156 312 M84 404 Q116 350 164 334', 2.4, '#0f0f12', 'opacity=".8"')) +
    wash('M132 300 C116 230 116 170 134 130 L120 40 L156 100 L168 18 L186 90 L200 0 L214 90 L232 18 L244 100 L280 40 L266 130 C284 170 284 230 268 300 L236 338 L200 318 L164 338Z', m, 2.6) +
    p('M206 6 L280 44 L266 130 C284 170 284 230 268 300 L236 338 L206 320Z', '#08080c', 'opacity=".38"') +
    mirror(wash('M146 176 L190 200 L184 216 L150 200Z', '#160b06', 2) + p('M152 184 L186 202 L182 210 L154 198Z', '#ff8a2c') + p('M158 189 L184 203 L181 207Z', '#ffe08a')) +
    line('M200 90 V318 M150 150 Q176 158 200 188 Q224 158 250 150', 3, '#0e0e12') + mirror(line('M164 232 L190 246 M162 252 L190 264 M164 272 L190 282', 3.4, '#0e0e12') + line('M140 128 Q160 110 186 92', 2, '#6f6f7c', 'opacity=".7"')));
};
const treebeard = () => {
  const b = '#7b6242'; const moss = '#6f7d3f';
  return big(
    mirror(wash('M150 110 C130 80 96 70 74 34 C104 52 122 50 132 62 C126 38 128 22 122 4 C142 26 150 48 160 72Z', shade(b, -0.1)) + lines('leaf', 26, (r) => ell(60 + r() * 100, 10 + r() * 80, 9 + r() * 6, 5 + r() * 4, r() > 0.5 ? moss : '#8f9a4a', `transform="rotate(${r() * 180} ${100} 50)" stroke="${INK}" stroke-width="1.2" filter="url(#ink)"`))) +
    wash('M84 410 C104 340 128 300 128 210 C122 150 140 96 164 70 Q200 50 236 70 C260 96 278 150 272 210 C272 300 296 340 316 410Z', b, 2.8) +
    p('M222 62 C268 96 280 160 272 210 C272 300 296 340 316 410 L236 410 Q262 220 222 62Z', '#20140a', 'opacity=".34"') +
    lines('bark', 46, (r) => { const x = 138 + r() * 124; const y = 80 + r() * 260; return line(`M${x} ${y} q${-6 + r() * 12} ${22 + r() * 14} ${-4 + r() * 8} ${44 + r() * 30}`, 1.8, shade(b, -0.6), 'opacity=".6" filter="url(#ink)"'); }) +
    mirror(ell(168, 158, 26, 20, '#2a1a0c', 'opacity=".6" filter="url(#soft2)"') + ell(168, 160, 16, 11, '#d9c26a', `stroke="${INK}" stroke-width="2.4"`) + circ(169, 160, 7.5, '#6d8a3c') + circ(169, 160, 3.4, '#12100a') + circ(166, 157, 2, '#fff') + wash('M138 138 Q168 122 194 146 Q168 140 138 150Z', shade(b, -0.25), 1.8)) +
    wash('M190 164 C178 200 174 218 186 226 Q200 232 214 226 C226 218 222 200 210 164Z', shade(b, 0.08), 2.2) + line('M164 248 Q200 240 236 248', 5, '#22130a') +
    wash('M158 246 C140 290 150 340 172 380 C176 350 184 360 196 396 C204 356 214 360 222 384 C246 340 260 290 242 246 Q200 268 158 246Z', moss, 2) + lines('moss', 30, (r) => { const x = 160 + r() * 80; return line(`M${x} ${258 + r() * 10} Q${x - 6 + r() * 12} 300 ${x - 6 + r() * 12} ${320 + r() * 50}`, 1.8, shade(moss, r() > 0.5 ? -0.5 : 0.3), 'opacity=".7" filter="url(#ink)"'); }));
};
const witchKing = () => big(
  ell(200, 180, 140, 150, '#4f7a5c', 'opacity=".45" filter="url(#glow)"') +
  wash('M30 410 C50 320 100 290 140 270 L260 270 C300 290 350 320 370 410Z', '#26262b') +
  wash('M200 60 C130 60 104 120 108 190 C110 250 130 290 160 330 L240 330 C270 290 290 250 292 190 C296 120 270 60 200 60Z', '#1b1b20', 2.6) +
  p('M200 100 C154 100 142 140 144 190 C146 236 168 270 200 290 C232 270 254 236 256 190 C258 140 246 100 200 100Z', '#050507') +
  mirror(p('M160 184 Q176 174 190 192 Q174 196 160 184Z', '#cfeedd') + circ(176, 187, 14, '#9be0bf', 'opacity=".55" filter="url(#soft2)"')) +
  wash('M118 130 L96 30 L136 88 L146 4 L172 78 L200 -14 L228 78 L254 4 L264 88 L304 30 L282 130 Q200 96 118 130Z', '#7d8386', 2.6) + p('M206 0 L228 78 L254 4 L264 88 L304 30 L282 130 Q240 110 206 112Z', '#101418', 'opacity=".4"') +
  mirror(line('M92 404 Q104 340 140 300 M140 404 Q140 350 160 326', 2.4, '#56565e', 'opacity=".6"')), 0.98, 18);
const smaug = () => {
  const r0 = '#a5381f';
  return big(
    circ(110, 300, 90, '#ff9a3c', 'opacity=".5" filter="url(#glow)"') +
    wash('M400 410 L400 180 C370 130 320 110 290 116 L236 130 L250 260 L290 410Z', shade(r0, -0.15), 2.6) + p('M286 240 C300 300 304 360 300 410 L250 410 L246 270Z', '#d9a24a', 'opacity=".8"') +
    lines('sc', 60, (r) => { const x = 280 + r() * 116; const y = 140 + r() * 250; return line(`M${x} ${y} q8 10 16 0`, 1.8, shade(r0, -0.6), 'opacity=".7"'); }) +
    wash('M260 120 C290 84 340 60 394 30 C372 74 340 104 296 138Z M238 112 C256 70 290 40 330 14 C318 56 296 92 270 128Z', '#d8c08c', 2.2) +
    wash('M296 150 C286 112 250 96 210 108 C176 120 150 146 112 166 C72 182 46 190 38 212 C36 228 48 236 66 236 L70 250 L82 238 L112 244 L118 258 L130 244 L168 246 C206 262 250 262 280 240 C304 214 308 180 296 150Z', r0, 2.8) +
    wash('M62 246 L78 262 L90 250 L112 268 L124 254 L160 258 C204 280 246 282 276 252 C262 306 216 318 172 304 C128 294 84 282 62 246Z', shade(r0, -0.2), 2.6) +
    p('M70 238 l8 16 8 -16Z M104 242 l8 18 9 -16Z M138 246 l7 15 8 -14Z M84 262 l6 -13 8 15Z M128 266 l7 -15 8 17Z', '#f0e3bd', `stroke="${INK}" stroke-width="1.4"`) +
    wash('M176 142 C196 118 236 112 262 128 L236 142 C214 138 196 142 176 142Z', shade(r0, -0.3), 2) +
    ell(212, 160, 26, 16, '#2a0c06', 'opacity=".7" filter="url(#soft2)"') + wash('M188 162 Q212 138 240 158 Q214 178 188 162Z', '#ffc23c', 2.2) + ell(214, 159, 3.6, 11, '#1a0a04') + circ(208, 153, 2.6, '#fff') +
    ell(58, 206, 8, 4.5, '#2a0c06', 'transform="rotate(-20 58 206)"') +
    lines('sc2', 44, (r) => { const x = 110 + r() * 180; const y = 176 + r() * 58; return line(`M${x} ${y} q6 7 12 0`, 1.5, shade(r0, -0.6), 'opacity=".65"'); }) +
    p('M52 196 C30 170 44 140 22 112 C52 126 44 92 62 72 C60 112 80 130 66 162 C66 178 60 188 52 196Z', '#6b5a50', 'opacity=".45" filter="url(#soft2)"') +
    lines('gem', 14, (r) => circ(284 + r() * 22, 270 + r() * 130, 3 + r() * 3, ['#e8d06a', '#7fc0c9', '#d95c4a'][Math.floor(r() * 3)], `stroke="${INK}" stroke-width="1"`)), 0.98);
};
const bird = g(wash('M298 262 C300 244 318 238 330 246 L344 250 L331 256 C332 272 318 284 302 282 L280 292Z', '#8a5a3a', 1.8) + circ(325, 249, 2, INK));

export const lotrPeople = [
  { id: 'legolas', ears: 'elf', hair: '#dcc27c', cut: ['long', 'part'], locks: true, eyes: '#5b86a0', wear: 'tunic', cloth: '#5f6f45', cloth2: '#6b4f33', strap: '#6a4526' },
  { id: 'gandalf', age: 'old', hair: '#a9a69e', cut: ['long', 'part'], beard: 'long', eyes: '#4d7391', wear: 'robe', cloth: '#7b7d80', cloth2: '#5a5c60', trim: '#a8a8a0', hat: ['wizard', '#6a727c'] },
  { id: 'gandalf--spoiler', age: 'old', hair: '#ece8dc', cut: ['long', 'swept'], beard: 'long', eyes: '#4d7391', wear: 'robe', cloth: '#ebe5d4', cloth2: '#d6cfbc', trim: '#b9b3a0', behind: circ(200, 160, 140, '#fff6d8', 'opacity=".75" filter="url(#glow)"') },
  { id: 'samwise-gamgee', face: 'round', ears: 'hobbit', hair: '#b98a4a', cut: ['curly', 'curls'], smile: true, eyes: '#6a7d4a', wear: 'vest', cloth: '#7a5632', strap: '#5a3a20' },
  { id: 'frodo-baggins', face: 'round', ears: 'hobbit', hair: '#3b2616', cut: ['curly', 'curls'], eyes: '#3f82b0', wear: 'vest', cloth: '#5a3b34', cloak: '#4d6047', clasp: '#7f9a5a', skin: '#e2bb95', over: line('M172 262 Q200 330 228 262', 1.8, '#8a7a5a') + `<circle cx="200" cy="302" r="8" fill="none" stroke="#d9a92e" stroke-width="4"/><circle cx="200" cy="302" r="10.5" fill="none" stroke="${INK}" stroke-width="1"/>` },
  { id: 'meriadoc-brandybuck', face: 'round', ears: 'hobbit', hair: '#a9793c', cut: ['curly', 'fringe'], smile: true, eyes: '#5b7f8c', wear: 'vest', cloth: '#a4803a', cloak: '#5b6d42' },
  { id: 'peregrin-took', face: 'round', ears: 'hobbit', hair: '#8a4a26', cut: ['curly', 'curls'], smile: true, eyes: '#5f7f55', wear: 'tunic', cloth: '#2c2c33', cloth2: '#8b8f94', clasp: '#e6e2d4' },
  { id: 'bilbo-baggins', age: 'old', face: 'round', ears: 'hobbit', hair: '#e0dacb', cut: ['curly', 'curls'], smile: true, eyes: '#6b7f8c', wear: 'vest', cloth: '#9a3a2c', trim: '#d6a83c' },
  { id: 'rosie-cotton', fem: true, face: 'round', ears: 'hobbit', hair: '#9a4f24', cut: ['bigcurls', 'curls'], smile: true, eyes: '#6a7d4a', wear: 'dress', cloth: '#c99a7a', trim: '#e8d9b4' },
  { id: 'gimli', face: 'wide', hair: '#8f3f1c', cut: ['shoulder', 'slick'], beard: 'long', braids: true, beads: true, eyes: '#6b4a2a', stern: true, wear: 'armor', cloth: '#5a4030', metal: '#7f7a70', hat: ['helm', '#8a7a5c'] },
  { id: 'boromir', hair: '#9a6a38', cut: ['shoulder', 'part'], beard: 'short', eyes: '#6a7f86', stern: true, wear: 'fur', cloth: '#5a2f26', fur: '#4a3a2c' },
  { id: 'faramir', hair: '#a88450', cut: ['shoulder', 'part'], beard: 'stubble', eyes: '#6b8797', wear: 'high', cloth: '#5a4a34', cloth2: '#4a5a3a', hat: ['hood', '#4f6040'] },
  { id: 'denethor', age: 'old', hair: '#77706a', cut: ['long', 'slick'], beard: 'short', stern: true, eyes: '#5b6a70', wear: 'fur', cloth: '#26262c', fur: '#3a322c' },
  { id: 'theoden', age: 'old', hair: '#c7a767', cut: ['shoulder', 'swept'], beard: 'short', eyes: '#55788a', wear: 'armor', cloth: '#5c2b22', metal: '#a08a54', cloak: '#3f5a3f', hat: ['band', '#c49a44'] },
  { id: 'eowyn', fem: true, hair: '#d9b566', cut: ['long', 'part'], locks: true, eyes: '#5a7d92', wear: 'dress', cloth: '#e0d6bd', cloak: '#4b6b48', trim: '#c49a44', clasp: '#c49a44' },
  { id: 'eomer', hair: '#c49a4c', cut: ['shoulder', 'part'], beard: 'short', stern: true, eyes: '#5f7680', wear: 'armor', cloth: '#5c2b22', metal: '#8d7a58', hat: ['horsehelm', '#9a8a66'], trim: '#c49a44' },
  { id: 'grima-wormtongue', skin: '#d3c6ab', hair: '#1f1a17', cut: ['shoulder', 'part'], eyes: '#8fa5ad', stern: true, brow: '#cbbb9c', wear: 'fur', cloth: '#22222a', fur: '#33302f' },
  { id: 'saruman', age: 'old', hair: '#ebe6d8', cut: ['long', 'part'], beard: 'long', brow: '#2e2a28', stern: true, eyes: '#2f2a26', wear: 'robe', cloth: '#e6dfcc', cloth2: '#cfc6ae', trim: '#a9a18a', bg: { tint: '#6f7680', tint2: '#8a8a7a' } },
  { id: 'radagast', age: 'old', face: 'wide', hair: '#6e5236', cut: ['curly', 'curls'], beard: 'full', smile: true, eyes: '#6a7d4a', wear: 'robe', cloth: '#6a4a2c', cloth2: '#4f3822', hat: ['flat', '#5c4026'], over: bird },
  { id: 'elrond', ears: 'elf', hair: '#34241a', cut: ['long', 'slick'], locks: true, stern: true, eyes: '#6f8794', wear: 'robe', cloth: '#6e3b2c', cloth2: '#8a6a3c', hat: ['circlet', '#c9cdd0'], trim: '#c49a44' },
  { id: 'celebrian', fem: true, ears: 'elf', hair: '#d6d2c4', cut: ['long', 'part'], eyes: '#6f93a6', wear: 'dress', cloth: '#a9bccb', trim: '#e9e6da', hat: ['circlet', '#d8dcde'], skin: '#ecd0b2' },
  { id: 'galadriel', fem: true, ears: 'elf', hair: '#e2c878', cut: ['long', 'part'], locks: true, eyes: '#4a86ab', wear: 'dress', cloth: '#ece6d6', trim: '#c9b26a', hat: ['circlet', '#e2d9b4'], skin: '#eed3b4', behind: circ(200, 160, 130, '#fff3cf', 'opacity=".7" filter="url(#glow)"') },
  { id: 'celeborn', ears: 'elf', hair: '#dcd8ca', cut: ['long', 'slick'], locks: true, eyes: '#6b8896', wear: 'high', cloth: '#a8b2b4', cloth2: '#d6d6cc', trim: '#8d9a9c' },
  { id: 'celebrimbor', ears: 'elf', hair: '#2f221a', cut: ['shoulder', 'slick'], eyes: '#7d8f96', wear: 'high', cloth: '#7a2f2a', cloth2: '#b58c3e', hat: ['circlet', '#c49a44'], bg: { tint2: '#d9772e' } },
  { id: 'thorin-oakenshield', face: 'wide', hair: '#2f2620', cut: ['long', 'swept'], locks: true, beard: 'short', braids: true, beads: true, stern: true, eyes: '#4f7690', wear: 'fur', cloth: '#2f435c', fur: '#5f4c38' },
  { id: 'elendil', hair: '#4a3c30', cut: ['shoulder', 'slick'], beard: 'full', stern: true, eyes: '#6b8390', wear: 'armor', cloth: '#26344a', metal: '#a5aaac', hat: ['crown', '#c9cdd0'], gem: '#dfe9ee' },
  { id: 'isildur', hair: '#2a201a', cut: ['shoulder', 'part'], beard: 'stubble', stern: true, eyes: '#6b7c86', wear: 'armor', cloth: '#22222a', metal: '#8d9396', hat: ['band', '#b9bec0'], bg: { tint2: '#c0522a' } },
  { id: 'helm-hammerhand', age: 'old', face: 'wide', hair: '#9a7a4c', cut: ['long', 'swept'], beard: 'full', stern: true, eyes: '#5f7680', wear: 'fur', cloth: '#5a3a28', fur: '#a59272', hat: ['crown', '#a8894a'], bg: { tint: '#8fa3b0' } },
  { id: 'hera', fem: true, hair: '#a5401f', cut: ['long', 'swept'], eyes: '#5a8a7a', wear: 'armor', cloth: '#4b5a3c', metal: '#8d7a58', cloak: '#6a3a26' },
  { id: 'tom-bombadil', age: 'old', face: 'wide', hair: '#7a4a24', cut: ['curly', 'curls'], beard: 'full', smile: true, skin: '#d98f6a', eyes: '#3f7fb5', wear: 'robe', cloth: '#3f6f9a', cloth2: '#d9b23c', hat: ['widehat', '#6a4a2c'], over: wash('M250 78 C262 40 292 14 326 2 C318 34 292 66 256 88Z', '#3f7fc0', 1.8) + line('M254 84 Q280 40 322 6', 1.6) },
  { id: 'gollum', draw: gollum, bg: { tint: '#5f6f66', tint2: '#6a6f5a' } },
  { id: 'sauron', draw: sauron, bg: { tint: '#7a2a1a', tint2: '#d9662a', paper: '#c9a377' } },
  { id: 'treebeard', draw: treebeard, bg: { tint: '#7d8f4a', tint2: '#9aa86a' } },
  { id: 'witch-king-of-angmar', draw: witchKing, bg: { tint: '#4f6a5c', tint2: '#3f4a50', paper: '#c4bfa4' } },
  { id: 'smaug', draw: smaug, bg: { tint: '#c08a2e', tint2: '#d9662a' } },
];
