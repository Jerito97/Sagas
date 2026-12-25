// Fichas de retrato de Harry Potter. Diseños propios: no buscan parecerse a los actores ni copiar vestuario oficial.
import { INK, circ, ell, g, line, mirror, p, rng, shade, wash } from './style.mjs';

const big = (inner, z = 1, y = 0) => g(g(inner, `transform="translate(200 ${200 + y}) scale(${z}) translate(-200 -200)"`), 'mask="url(#bust)"');
const lines = (id, n, f) => { const r = rng(id); return Array.from({ length: n }, () => f(r)).join(''); };

/* ---- Accesorios (coordenadas del busto: ojos en y=164, mentón en y=249) ---- */
const glasses = (c = '#1d1712', r = 20) => mirror(circ(173, 165, r, '#eaf4f6', `fill-opacity=".16" stroke="${c}" stroke-width="3.6" filter="url(#ink)"`) + line(`M${173 - r} 162 L146 156`, 3, c)) + line(`M${173 + r} 163 Q200 156 ${227 - r} 163`, 3.4, c);
const halfMoon = mirror(line('M152 168 H194 Q192 190 173 190 Q154 190 152 168Z', 3, '#b08a3a') + line('M152 168 L144 158', 2.6, '#b08a3a')) + line('M194 168 Q200 163 206 168', 3, '#b08a3a');
const square = mirror(`<rect x="152" y="150" width="42" height="29" rx="4" fill="#eaf4f6" fill-opacity=".14" stroke="#2a2018" stroke-width="3" filter="url(#ink)"/>`) + line('M194 162 H206', 3, '#2a2018');
const bolt = line('M214 108 L207 120 L215 121 L208 134', 3, '#a5473a');
const freckles = (id) => lines(id + 'fr', 34, (r) => circ(158 + r() * 84, 176 + r() * 24, 1.1 + r() * 0.8, '#a55f35', 'opacity=".6"'));
/** Camisa blanca y corbata a rayas con los colores de la casa. */
const tie = (a, b) => mirror(wash('M200 296 L166 256 L158 270 L182 312Z', '#f3eddd', 1.8)) + wash('M190 284 L200 292 L210 284 L206 300 L194 300Z', a, 1.8) + wash('M194 300 H206 L213 352 L200 372 L187 352Z', a, 1.8) + [312, 328, 344].map((y) => line(`M190 ${y + 5} L211 ${y - 4}`, 5, b, 'filter="url(#ink)"')).join('');
const GR = tie('#9a2a22', '#e0ac3c'), SL = tie('#2f6a45', '#cdd3d4'), RV = tie('#2f4a7a', '#b98a4a'), HF = tie('#e0b43c', '#2a2420');
const RD = '#c8542a', FAIR = '#ecc4a0', PALE = '#ecd6bf';
const pupil = { wear: 'robe', cloth: '#2b2a30', cloth2: '#4a4448', trim: '#77716a' };
const ghost = { skin: '#c9d8de', brow: '#7f959f', eyes: '#8fb2c0', bg: { tint: '#6f97a8', tint2: '#a9c0c8' } };

/* ---- Criaturas ---- */
const elf = ({ skin, eyes, old, cloth }) => big(
  wash('M124 410 C126 350 156 318 184 306 L216 306 C244 318 274 350 276 410Z', cloth, 2.4) + line('M160 402 Q164 350 184 326 M240 402 Q236 350 216 326', 2, shade(cloth, -0.5), 'opacity=".6"') +
  wash('M186 262 L184 316 Q200 326 216 316 L214 262Z', shade(skin, -0.15)) +
  mirror(wash('M136 160 C100 130 58 118 16 128 C38 156 60 192 96 208 C116 216 134 210 142 198Z', skin, 2.4) + p('M126 172 C96 150 66 140 40 140 C60 162 80 184 104 194Z', shade(skin, -0.35), 'opacity=".55"')) +
  wash('M200 72 C142 72 122 116 128 164 C132 206 160 244 186 262 Q200 270 214 262 C240 244 268 206 272 164 C278 116 258 72 200 72Z', skin, 2.4) +
  p('M218 76 C262 88 276 122 271 166 C266 208 240 244 212 264 Q244 170 218 76Z', '#3a2a1c', 'opacity=".22" filter="url(#soft)"') +
  mirror(circ(166, 156, 31, shade(skin, -0.5), 'opacity=".4" filter="url(#soft2)"') + circ(167, 156, 25, '#f3efdc', `stroke="${INK}" stroke-width="2.4"`) + circ(170, 158, 14, eyes) + circ(170, 158, 7, '#100d0a') + circ(164, 150, 4.4, '#fff') + line(old ? 'M140 134 Q166 122 194 146' : 'M138 128 Q160 112 188 124', 2.8, shade(skin, -0.6))) +
  (old ? wash('M200 160 C182 184 178 206 190 212 Q200 218 210 212 C222 206 218 184 200 160Z', shade(skin, -0.08), 2) + mirror(line('M84 140 q-10 -22 -20 -26 M96 142 q-4 -20 -14 -28 M108 146 q0 -20 -8 -30', 2.4, '#e8e4d8')) + line('M156 196 Q148 216 156 232 M244 196 Q252 216 244 232 M170 100 Q200 90 230 100 M176 112 Q200 104 224 112', 1.6, shade(skin, -0.6), 'opacity=".7"') + line('M174 236 Q200 226 226 236', 3, '#33211a')
       : wash('M196 168 C192 192 188 208 194 214 Q200 219 206 214 C212 208 208 192 204 168Z', shade(skin, 0.05), 1.8) + line('M168 230 Q200 250 232 230', 3, '#4a2a20')), 1.04);

const snake = () => big(
  line('M70 380 C40 300 330 330 320 262 C312 206 150 236 130 176', 62, INK) + line('M70 380 C40 300 330 330 320 262 C312 206 150 236 130 176', 56, '#5f6a34') + line('M70 372 C44 304 326 322 314 262 C306 214 156 238 138 180', 16, '#a8a45a', 'opacity=".7"') +
  lines('nag', 40, (r) => { const t = r(); return ell(80 + t * 240, 330 - Math.sin(t * 3.1) * 22 + r() * 12, 12, 7, '#33381c', `opacity=".7" transform="rotate(${r() * 30 - 15} 200 320)"`); }) +
  wash('M130 220 C92 200 84 140 118 96 C146 60 214 56 258 88 C300 116 316 142 304 160 C284 184 240 188 214 194 C196 220 160 236 130 220Z', '#6f7a3c', 3) + p('M214 194 C240 188 284 184 304 160 C260 172 220 168 196 180Z', '#d9cf96', `stroke="${INK}" stroke-width="2"`) +
  ell(212, 116, 19, 15, '#f0c22c', `stroke="${INK}" stroke-width="3"`) + ell(213, 116, 4, 14, '#120d08') + line('M186 98 Q212 86 240 104', 5, '#2b2f16') + circ(282, 134, 4, INK) + line('M304 162 C330 170 340 164 362 176 M340 168 L364 158', 4, '#a5281f') +
  lines('nsc', 34, (r) => line(`M${112 + r() * 90} ${90 + r() * 110} q6 -6 12 0`, 1.6, '#2b2f16', 'opacity=".6"')), 0.98);

const owl = () => big(
  wash('M90 410 C70 300 90 230 130 200 H270 C310 230 330 300 310 410Z', '#f1efe8', 2.6) + lines('hed', 60, (r) => line(`M${110 + r() * 180} ${250 + r() * 140} q7 7 14 0`, 2.2, '#7d766b', 'opacity=".6"')) +
  mirror(wash('M92 410 C70 320 84 250 128 220 C130 290 126 360 118 410Z', '#e0dcd0', 2.4) + line('M88 360 Q108 370 122 356 M86 320 Q106 330 124 316', 2, '#8a8276')) +
  wash('M200 64 C120 60 92 118 100 172 C108 234 160 262 200 262 C240 262 292 234 300 172 C308 118 280 60 200 64Z', '#faf8f1', 2.8) +
  mirror(ell(158, 156, 46, 50, '#e6e0d2', 'opacity=".9" filter="url(#soft2)"') + circ(160, 156, 27, '#f0a92a', `stroke="${INK}" stroke-width="4"`) + circ(162, 157, 14, '#120d08') + circ(155, 149, 5, '#fff') + line('M118 124 Q150 100 188 136', 5, '#3a332a')) +
  wash('M200 164 C188 176 188 196 200 214 C212 196 212 176 200 164Z', '#33291f', 2.2) + lines('hf', 44, (r) => { const a = r() * 6.28; return line(`M${200 + 84 * Math.cos(a)} ${160 + 82 * Math.sin(a)} l${Math.cos(a) * 9} ${Math.sin(a) * 9}`, 1.6, '#8a8276', 'opacity=".7"'); }), 1.04);

export const phoenixBird = () =>
  circ(200, 190, 130, '#ff9a3c', 'opacity=".75" filter="url(#glow)"') + line('M196 250 C180 320 130 350 110 392 M204 254 C204 320 196 350 200 396 M212 250 C236 310 270 340 286 386', 14, '#e0a02c') + line('M196 250 C180 320 130 350 110 392 M204 254 C204 320 196 350 200 396 M212 250 C236 310 270 340 286 386', 5, '#fbe08a') +
  mirror(wash('M182 180 C140 150 110 90 40 44 C38 80 48 100 60 118 C44 116 34 114 24 110 C32 140 50 156 72 168 C60 172 50 172 42 170 C70 220 130 246 184 238Z', '#c22f1f', 2.8) + line('M172 190 C130 170 90 130 56 80 M172 206 C130 196 86 170 50 128 M176 222 C140 220 96 206 66 182', 3, '#f0a93c')) +
  wash('M200 110 C172 118 166 190 176 230 Q200 274 224 230 C234 190 228 118 200 110Z', '#d9402a', 2.6) + wash('M200 62 C172 62 162 90 172 114 Q200 138 226 114 C238 90 228 62 200 62Z', '#d9402a', 2.6) + wash('M224 86 L262 96 L226 108Z', '#e6b23c', 2) + circ(212, 90, 5.5, '#140d08') + circ(210, 88, 1.8, '#fff') + line('M190 64 C180 44 172 38 158 34 M200 62 C198 42 194 32 186 22 M208 64 C212 46 214 38 216 26', 4.4, '#f0b03c');

const hippo = () => big(
  wash('M60 410 C60 310 110 260 150 240 L262 236 C310 270 336 330 340 410Z', '#77808a', 2.8) + lines('bk', 90, (r) => line(`M${90 + r() * 220} ${262 + r() * 130} q8 9 15 0`, 2.2, '#3a4048', 'opacity=".55"')) +
  wash('M120 250 C100 170 118 90 186 66 C240 50 286 80 296 122 C330 130 358 150 360 190 C340 186 324 184 312 190 C300 206 280 210 262 208 C262 230 268 244 274 256Z', '#a9b0b6', 3) +
  wash('M292 118 C332 126 362 150 362 196 C344 182 322 180 304 186 C286 170 284 140 292 118Z', '#4a4238', 2.8) + line('M306 182 Q296 172 276 176', 3, INK) + ell(252, 118, 19, 16, '#e88a22', `stroke="${INK}" stroke-width="3.4"`) + circ(255, 118, 8, '#120d08') + circ(250, 113, 3, '#fff') + line('M222 100 Q250 84 284 108', 7, '#3a4048') +
  lines('bf', 60, (r) => line(`M${128 + r() * 100} ${96 + r() * 140} q-12 10 -8 24`, 2.4, r() > 0.4 ? '#4f575f' : '#e6eaec', 'opacity=".6"')) + wash('M176 72 C150 54 136 40 128 18 C156 30 180 40 206 62Z M148 96 C124 82 108 70 96 50 C124 58 150 66 172 82Z', '#8d959c', 2.2), 1);

const poltergeist = () => big(
  wash('M110 410 C116 340 160 310 200 306 C240 310 284 340 290 410Z', '#a5402c', 2.6) + lines('pv', 18, (r) => circ(136 + r() * 128, 336 + r() * 60, 6, ['#e6b23c', '#3f6a8a', '#5f8a4a'][Math.floor(r() * 3)], `stroke="${INK}" stroke-width="1.4"`)) +
  mirror(wash('M200 296 L142 268 L136 324Z', '#e8862a', 2.4)) + circ(200, 296, 11, '#e8862a', `stroke="${INK}" stroke-width="2"`) +
  wash('M200 92 C130 92 116 150 128 196 C140 244 180 268 200 268 C220 268 260 244 272 196 C284 150 270 92 200 92Z', '#d9cdb4', 2.6) + mirror(wash('M130 176 C104 160 92 170 96 192 C100 212 120 214 134 206Z', '#d9cdb4', 2)) +
  mirror(p('M146 160 Q166 136 190 164 Q168 182 146 160Z', '#f7f1dc', `stroke="${INK}" stroke-width="2.6"`) + circ(172, 160, 8, '#17100b') + line('M136 138 Q160 116 190 142', 6, '#2a1a12')) + line('M196 176 Q188 200 200 204 Q208 204 210 196', 2.4, INK) +
  p('M146 208 Q200 262 254 208 Q200 226 146 208Z', '#fbf6e4', `stroke="${INK}" stroke-width="3"`) + line('M170 218 V230 M186 222 V238 M202 223 V239 M218 221 V235 M232 217 V227', 1.6, INK) +
  wash('M126 134 C120 60 200 20 262 56 C300 40 330 60 336 96 C310 84 290 92 276 132 Q200 96 126 134Z', '#5a3f7a', 2.8) + circ(336, 104, 13, '#e6b23c', `stroke="${INK}" stroke-width="2.4"`) + [148, 180, 214, 248].map((x) => circ(x, 124 - Math.abs(200 - x) * -0.1, 8, '#e6b23c', `stroke="${INK}" stroke-width="2"`)).join(''), 1);

const turban = wash('M130 130 C104 76 150 26 206 28 C268 28 298 78 272 130 Q200 92 130 130Z', '#6a4a8a', 2.8) + line('M134 116 Q200 62 268 114 M138 92 Q196 44 262 88 M152 64 Q200 34 246 60', 2.6, '#3a2450', 'opacity=".75" filter="url(#ink)"') + wash('M200 84 l12 14 -12 14 -12 -14Z', '#d9b14a', 1.8);
const moodyEye = circ(227, 163, 22, '#8a6a3c', `stroke="${INK}" stroke-width="3"`) + circ(227, 163, 16, '#f7f4e8', `stroke="${INK}" stroke-width="1.6"`) + circ(228, 162, 9, '#2f8ae0') + circ(228, 162, 4, '#0c1220') + line('M247 154 L262 140 M207 154 Q180 120 146 128', 4.5, '#5a3f26');
const voldemort = () => big(
  circ(200, 180, 130, '#5fae7a', 'opacity=".4" filter="url(#glow)"') + wash('M40 410 C60 330 120 300 160 284 Q200 310 240 284 C280 300 340 330 360 410Z', '#1a1a20', 2.6) + line('M96 404 Q110 340 164 306 M304 404 Q290 340 236 306 M160 404 Q176 350 200 316', 2.4, '#4a4a55', 'opacity=".7"') +
  wash('M174 240 L168 300 Q200 324 232 300 L226 240Z', '#cfd2c8') + wash('M200 64 C146 64 130 112 134 158 C138 204 166 244 184 258 Q200 268 216 258 C234 244 262 204 266 158 C270 112 254 64 200 64Z', '#e3e6dc', 2.4) + p('M212 68 C260 78 270 118 266 160 C262 206 236 244 208 262 Q236 170 212 68Z', '#3a4a42', 'opacity=".28" filter="url(#soft)"') +
  mirror(ell(171, 158, 26, 15, '#4a4a55', 'opacity=".55" filter="url(#soft2)"') + p('M148 156 Q168 144 192 164 Q168 172 148 156Z', '#f3d9cf', `stroke="${INK}" stroke-width="2"`) + circ(172, 158, 6.4, '#c41f1a') + ell(172, 158, 1.8, 6, '#120808') + line('M144 140 Q168 134 192 152', 2.6, '#5a605c') + line('M193 190 Q190 200 195 206', 3.4, '#33292a') + line('M152 186 Q160 208 176 222', 1.6, '#7f8a82', 'opacity=".8"')) +
  line('M172 230 Q200 224 228 230', 3, '#5a3a3a') + line('M176 92 q-8 14 -4 30 M226 88 q8 16 4 34', 1.6, '#93a59a', 'opacity=".8"'), 1.08);

export const goblinBust = () => big(
  wash('M90 410 C96 346 146 312 200 308 C254 312 304 346 310 410Z', '#3a2f3a', 2.6) + wash('M160 300 L200 350 L240 300Z', '#e9e0cc', 2) + wash('M192 318 H208 L212 372 L200 384 L188 372Z', '#8a2f2a', 1.8) + mirror(wash('M140 176 C110 130 84 116 50 108 C56 150 84 196 136 214Z', '#c9a07a', 2.4)) +
  wash('M200 78 C138 78 126 124 132 172 C138 224 172 270 200 292 C228 270 262 224 268 172 C274 124 262 78 200 78Z', '#cfa883', 2.6) + mirror(ell(168, 160, 24, 15, '#6a4a32', 'opacity=".5" filter="url(#soft2)"') + p('M148 162 Q168 148 190 166 Q168 174 148 162Z', '#efe2c4', `stroke="${INK}" stroke-width="2"`) + circ(172, 161, 6, '#17100b') + line('M140 146 Q166 132 194 156', 6, '#d9d2c0')) +
  wash('M200 152 C184 190 166 212 178 222 Q200 232 222 222 C234 212 216 190 200 152Z', '#c4946c', 2.2) + line('M168 246 Q200 240 232 246', 3, '#4a2a20') + mirror(line('M152 200 Q148 220 160 238', 1.8, '#7a5236')) + mirror(wash('M138 120 C130 96 146 80 166 78 C152 92 148 106 146 124Z', '#d9d2c0', 1.8)), 1.02);

const E = (id, o) => ({ id, ...o });
export const hpPeople = [
  E('harry-potter', { ...pupil, skin: FAIR, hair: '#1f1a18', cut: ['short', 'curls'], eyes: '#4f9a52', marks: bolt, over: glasses() + GR }),
  E('ron-weasley', { ...pupil, skin: FAIR, hair: RD, cut: ['short', 'swept'], eyes: '#5d8fb0', smile: true, marks: freckles('ron'), over: GR }),
  E('hermione-granger', { ...pupil, fem: true, skin: FAIR, hair: '#7a4f2e', cut: ['bigcurls', 'part'], eyes: '#6a4326', smile: true, over: GR }),
  E('albus-dumbledore', { age: 'old', skin: '#ecc9a8', hair: '#e6e2d8', cut: ['long', 'part'], beard: 'long', eyes: '#4f9ac9', wear: 'robe', cloth: '#6a4a86', cloth2: '#3f2c5a', trim: '#e0b84a', hat: ['flat', '#6a4a86'], over: halfMoon + line('M246 74 Q286 70 290 108', 4, '#d9b14a') + wash('M284 106 h12 l3 24 h-18Z', '#d9b14a', 1.6) }),
  E('severus-snape', { skin: PALE, hair: '#17151a', cut: ['shoulder', 'part'], eyes: '#17120e', stern: true, wear: 'high', cloth: '#1d1c22', cloth2: '#2b2a32', trim: '#5a5862', marks: p('M202 158 Q222 184 214 200 Q204 206 198 200Z', shade(PALE, -0.3), 'opacity=".55"') }),
  E('rubeus-hagrid', { face: 'wide', skin: '#d9a57e', hair: '#33241a', cut: ['bigcurls', 'curls'], beard: 'full', eyes: '#1f1510', smile: true, wear: 'fur', cloth: '#5a4430', fur: '#6f573e', zoom: 1.24 }),
  E('minerva-mcgonagall', { age: 'old', fem: true, stern: true, skin: '#e6c0a0', hair: '#4a4442', cut: ['short', 'slick'], eyes: '#5a7a5c', wear: 'high', cloth: '#2f6a4a', cloth2: '#1f4a35', trim: '#d9b14a', hat: ['wizard', '#26342d'], over: square }),
  E('lord-voldemort', { draw: voldemort, bg: { tint: '#4f7a5c', tint2: '#3a3a44' } }),
  E('ginny-weasley', { ...pupil, fem: true, skin: FAIR, hair: RD, cut: ['long', 'part'], eyes: '#7a4a28', smile: true, marks: freckles('gin'), over: GR }),
  E('neville-longbottom', { ...pupil, face: 'round', skin: FAIR, hair: '#6a4a30', cut: ['short', 'side'], eyes: '#7a5a3a', smile: true, over: GR }),
  E('luna-lovegood', { ...pupil, fem: true, skin: PALE, hair: '#e6d39a', cut: ['long', 'part'], eyes: '#9ab8c4', brow: '#c9b070', over: RV + mirror(circ(142, 214, 10, '#d9553a', `stroke="${INK}" stroke-width="1.8"`) + line('M142 204 q-6 -10 -10 -10 M142 204 q4 -10 8 -12', 3, '#5f8a3f')) }),
  E('draco-malfoy', { ...pupil, stern: true, skin: PALE, hair: '#ece0b8', cut: ['short', 'slick'], eyes: '#8a9aa5', brow: '#b9a878', over: SL }),
  E('sirius-black', { skin: '#dcb896', hair: '#1f1a1a', cut: ['long', 'part'], beard: 'goatee', eyes: '#7f929f', wear: 'high', cloth: '#4a2f3a', cloth2: '#2f1f2a', trim: '#a9803c' }),
  E('remus-lupin', { skin: '#e0bd9a', hair: '#9a7f5c', cut: ['short', 'side'], beard: 'moustache', eyes: '#7a8a5a', wear: 'vest', cloth: '#7a6244', trim: '#4a3a26', scar: 'M158 140 L192 196 M168 134 L204 186' }),
  E('peter-pettigrew', { face: 'round', skin: '#dcb294', hair: '#a5906c', cut: ['short', 'receding'], beard: 'stubble', eyes: '#8aa0a8', wear: 'tunic', cloth: '#6a5a4a', marks: circ(203, 200, 10, '#c9705a', 'opacity=".5" filter="url(#soft2)"'), over: p('M190 220 h9 v11 h-8Z M201 220 h9 l-1 11 h-8Z', '#f1ead2', `stroke="${INK}" stroke-width="1.4"`) }),
  E('james-potter', { skin: FAIR, hair: '#1f1a18', cut: ['short', 'curls'], eyes: '#8a6a3a', smile: true, wear: 'vest', cloth: '#8a2f2a', trim: '#d9b14a', over: glasses('#4a3420') }),
  E('lily-potter', { fem: true, skin: FAIR, hair: '#8f3420', cut: ['long', 'side'], eyes: '#4f9a52', smile: true, wear: 'dress', cloth: '#3f7a56', trim: '#e6dcc0' }),
  E('arthur-weasley', { skin: FAIR, hair: RD, cut: ['short', 'receding'], eyes: '#5d8fb0', smile: true, wear: 'vest', cloth: '#5f7a4a', trim: '#b98a4a', marks: freckles('art'), over: glasses('#7a5a34', 18) }),
  E('molly-weasley', { fem: true, face: 'round', skin: '#f0c4a0', hair: RD, cut: ['curly', 'curls'], eyes: '#7a4a28', smile: true, wear: 'fur', cloth: '#7a4a6a', fur: '#c98a5a' }),
  E('fred-weasley', { skin: FAIR, hair: RD, cut: ['shoulder', 'fringe'], eyes: '#8a5a30', smile: true, wear: 'vest', cloth: '#e07a2c', shirt: '#8a3f7a', trim: '#f0d060', marks: freckles('fre') }),
  E('george-weasley', { skin: FAIR, hair: RD, cut: ['shoulder', 'side'], eyes: '#8a5a30', smile: true, wear: 'vest', cloth: '#a5387a', shirt: '#5f9a4a', trim: '#f0d060', marks: freckles('geo') }),
  E('percy-weasley', { ...pupil, stern: true, skin: FAIR, hair: RD, cut: ['short', 'slick'], eyes: '#5d8fb0', marks: freckles('per'), over: glasses('#6a4526', 19) + GR + wash('M246 300 l16 6 -2 20 -14 10 -14 -10 -2 -20Z', '#d9b14a', 1.8) }),
  E('bill-weasley', { skin: '#e6b890', hair: RD, cut: ['long', 'slick'], beard: 'stubble', eyes: '#5d8fb0', smile: true, wear: 'high', cloth: '#4a3a30', cloth2: '#6a4a34', over: line('M144 206 V218', 2.4, INK) + wash('M138 216 h12 l-7 26Z', '#efe6cc', 1.6) }),
  E('charlie-weasley', { face: 'wide', skin: '#d99a70', hair: RD, cut: ['short', 'short'], beard: 'short', eyes: '#5d8fb0', smile: true, wear: 'vest', cloth: '#6a4a30', shirt: '#a5483a', trim: '#c9a05a', marks: freckles('cha'), scar: 'M232 128 L246 150' }),
  E('fleur-delacour', { fem: true, skin: PALE, hair: '#e9e2c4', cut: ['long', 'side'], eyes: '#3f7ab5', brow: '#b9a878', wear: 'dress', cloth: '#7fa9cf', trim: '#e9eef2' }),
  E('viktor-krum', { stern: true, skin: '#d2a582', hair: '#1f1814', cut: ['short', 'buzz'], beard: 'goatee', eyes: '#2a1c12', wear: 'fur', cloth: '#8a2a24', fur: '#4a3628' }),
  E('cedric-diggory', { ...pupil, skin: FAIR, hair: '#8a5f36', cut: ['short', 'swept'], eyes: '#7f929f', smile: true, over: HF }),
  E('cho-chang', { ...pupil, fem: true, skin: '#eac49c', hair: '#17141a', cut: ['long', 'part'], eyes: '#2f1f14', smile: true, over: RV }),
  E('alastor-moody', { face: 'wide', stern: true, age: 'old', skin: '#c9966c', hair: '#8d8576', cut: ['shoulder', 'receding'], eyes: '#2a1c12', wear: 'high', cloth: '#5a4030', cloth2: '#3a2a20', scar: 'M160 118 L176 144 M182 206 L168 236 M214 130 L200 104 M236 196 L222 232', over: moodyEye }),
  E('nymphadora-tonks', { fem: true, skin: FAIR, hair: '#e0559a', cut: ['short', 'curls'], eyes: '#33241a', brow: '#8a3a60', smile: true, wear: 'high', cloth: '#5a3a6a', cloth2: '#3a2648', trim: '#b9bec0' }),
  E('kingsley-shacklebolt', { skin: '#6a4630', hair: 'none', brow: '#1f140e', eyes: '#2a1810', wear: 'robe', cloth: '#3a4a86', cloth2: '#6a4a86', trim: '#d9b14a', over: `<circle cx="146" cy="196" r="8" fill="none" stroke="#e0b03c" stroke-width="3.4"/>` }),
  E('dolores-umbridge', { fem: true, face: 'round', skin: '#eec2a4', hair: '#8a6a4a', cut: ['curly', 'curls'], eyes: '#6a5a4a', smile: true, wear: 'fur', cloth: '#d9709a', fur: '#e893b4', over: mirror(wash('M200 76 L158 54 L154 96Z', '#1f1a20', 2.2)) + circ(200, 76, 9, '#1f1a20') + wash('M200 294 l12 10 -12 14 -12 -14Z', '#f2c4d6', 1.6) }),
  E('cornelius-fudge', { age: 'old', face: 'round', skin: '#e6b89a', hair: '#a9a398', cut: ['short', 'short'], eyes: '#6a7a80', wear: 'high', cloth: '#4a4a58', cloth2: '#6a5a4a', hat: ['widehat', '#9ac23c'] }),
  E('lucius-malfoy', { stern: true, skin: PALE, hair: '#efe6c8', cut: ['long', 'part'], eyes: '#8a9aa5', brow: '#b9a878', wear: 'high', cloth: '#1f1f28', cloth2: '#33333f', trim: '#c9cdd0', clasp: '#c9cdd0' }),
  E('narcissa-malfoy', { fem: true, stern: true, skin: PALE, hair: '#e6d8ac', cut: ['long', 'slick'], eyes: '#5d8fb0', brow: '#8a7850', wear: 'dress', cloth: '#26453a', trim: '#c9cdd0', locks: true }),
  E('bellatrix-lestrange', { fem: true, smile: true, skin: PALE, hair: '#17131a', cut: ['bigcurls', 'curls'], eyes: '#2a1a14', wear: 'dress', cloth: '#1f1a22', trim: '#8a8a92', marks: mirror(ell(173, 168, 24, 14, '#4a3344', 'opacity=".45" filter="url(#soft2)"')) }),
  E('dobby', { draw: () => elf({ skin: '#cfa98a', eyes: '#6fae4a', cloth: '#d9cfb4' }) }),
  E('kreacher', { draw: () => elf({ skin: '#b09a84', eyes: '#9aa8a0', cloth: '#7a6a54', old: true }), bg: { tint: '#6a6a5a', tint2: '#8a7a5a' } }),
  E('quirinus-quirrell', { skin: '#ead0b4', hair: 'none', brow: '#7a5a3a', eyes: '#6f8fa0', wear: 'robe', cloth: '#5a4070', cloth2: '#3a2a4c', over: turban }),
  E('gilderoy-lockhart', { skin: '#f0c49c', hair: '#e0aa42', cut: ['curly', 'swept'], eyes: '#4f8fd0', smile: true, wear: 'robe', cloth: '#7fa9d9', cloth2: '#f1ead8', trim: '#e6b84a', over: p('M184 220 Q200 234 216 219 Q200 224 184 220Z', '#fff', `stroke="${INK}" stroke-width="1"`) + m4(216, 224) }),
  E('sybill-trelawney', { fem: true, skin: FAIR, hair: '#a5865a', cut: ['bigcurls', 'curls'], eyes: '#6a8a7a', wear: 'dress', cloth: '#4f7a72', trim: '#d9a53c', over: mirror(circ(171, 166, 28, '#d9f0ee', 'fill-opacity=".35" stroke="#8a6a3a" stroke-width="4" filter="url(#ink)"') + circ(172, 165, 10, '#6a8a7a') + circ(172, 165, 5, '#17100b')) + line('M196 166 H204', 4, '#8a6a3a') + lines('bead', 1, () => [...Array(13)].map((_, i) => circ(140 + i * 10, 276 + Math.sin((i / 12) * 3.14) * 50, 5, i % 2 ? '#c94a3a' : '#e0b03c', `stroke="${INK}" stroke-width="1.2"`)).join('')) }),
  E('horace-slughorn', { age: 'old', face: 'wide', skin: '#ecc0a0', hair: 'none', brow: '#c9c3b4', beard: 'moustache', beardColor: '#d9d4c6', eyes: '#8aa57a', smile: true, wear: 'vest', cloth: '#7a5a2c', shirt: '#e6dcc4', trim: '#d9b14a', zoom: 1.2 }),
  E('filius-flitwick', { age: 'old', face: 'round', skin: '#ecc4a2', hair: '#efebe0', cut: ['curly', 'side'], beard: 'full', eyes: '#5a7a8a', smile: true, wear: 'robe', cloth: '#2f4a7a', cloth2: '#1f3356', trim: '#b98a4a', zoom: 1.02, over: glasses('#8a6a3a', 17) }),
  E('pomona-sprout', { fem: true, age: 'old', face: 'round', skin: '#e0ac84', hair: '#b0a898', cut: ['bigcurls', 'curls'], eyes: '#6a7a4a', smile: true, wear: 'tunic', cloth: '#8a6a3c', cloth2: '#5f7a3c', hat: ['wizard', '#8a6f42'], over: line('M236 62 q18 -14 26 2 q-14 14 -26 -2 M222 74 q-18 -8 -24 6', 3, '#5f8a3f') + wash('M160 78 l22 -6 4 20 -22 6Z', '#a5713c', 1.8) }),
  E('argus-filch', { age: 'old', stern: true, skin: '#d2ab8a', hair: '#8f8676', cut: ['long', 'receding'], beard: 'stubble', eyes: '#a5a88a', wear: 'high', cloth: '#5a4a3a', cloth2: '#7a6248' }),
  E('rita-skeeter', { fem: true, smile: true, skin: '#f0c8a6', hair: '#ecc85a', cut: ['curly', 'curls'], eyes: '#5a7a5a', wear: 'fur', cloth: '#9ac22c', fur: '#b5d64a', over: mirror(wash('M150 150 Q168 142 194 156 Q194 184 172 184 Q152 180 150 150Z', '#f0f6f0', 2.6, 'fill-opacity=".2"') + circ(152, 148, 4, '#e0357a') + circ(162, 145, 3, '#4fb5d9')) + line('M194 160 H206', 3, INK) }),
  E('barty-crouch-jr', { skin: PALE, hair: '#d2b06a', cut: ['short', 'fringe'], eyes: '#6f8a9a', smile: true, wear: 'high', cloth: '#4a382c', cloth2: '#2f241c', marks: freckles('bar') }),
  E('regulus-black', { stern: true, skin: PALE, hair: '#1f1a1f', cut: ['shoulder', 'side'], eyes: '#7f929f', wear: 'high', cloth: '#1f2a26', cloth2: '#2f4a3a', trim: '#c9cdd0', clasp: '#c9cdd0' }),
  E('walburga-black', { fem: true, age: 'old', stern: true, skin: '#e0cc94', hair: '#4a4440', cut: ['bob', 'part'], eyes: '#6a6a5a', wear: 'high', cloth: '#1c1a20', cloth2: '#3a3440', hat: ['flat', '#1c1a20'] }),
  E('cygnus-black', { age: 'old', stern: true, skin: PALE, hair: '#5a565a', cut: ['short', 'slick'], beard: 'goatee', eyes: '#7f929f', wear: 'high', cloth: '#26262e', cloth2: '#4a3a4a', trim: '#c9cdd0' }),
  E('andromeda-tonks', { fem: true, skin: FAIR, hair: '#7a5636', cut: ['curly', 'part'], eyes: '#6a4a30', smile: true, wear: 'dress', cloth: '#8a6242', trim: '#e6dcc0', locks: true }),
  E('petunia-dursley', { fem: true, stern: true, skin: '#f0cdb0', hair: '#e0c484', cut: ['bob', 'side'], eyes: '#7f929f', wear: 'tunic', cloth: '#d98a9a', cloth2: '#f1ead8', over: [...Array(11)].map((_, i) => circ(158 + i * 8.4, 268 + Math.sin((i / 10) * 3.14) * 24, 5, '#fbf6ea', `stroke="${INK}" stroke-width="1.2"`)).join('') }),
  E('vernon-dursley', { face: 'wide', stern: true, skin: '#e89a82', hair: '#2f241c', cut: ['short', 'receding'], beard: 'moustache', eyes: '#5d7a96', wear: 'high', cloth: '#6a6e76', cloth2: '#8a8e94', trim: '#4a4c52', zoom: 1.28 }),
  E('dudley-dursley', { face: 'wide', skin: '#f2b89c', hair: '#ecd07a', cut: ['short', 'fringe'], eyes: '#5d8fc0', wear: 'tunic', cloth: '#b5442c', cloth2: '#e6b84a', zoom: 1.26 }),
  E('garrick-ollivander', { age: 'old', skin: '#ecccac', hair: '#f1ede2', cut: ['bigcurls', 'receding'], eyes: '#c9d8de', wear: 'vest', cloth: '#6a4a30', trim: '#d9b14a' }),
  E('nicolas-flamel', { age: 'old', skin: '#e9dcc4', hair: '#f3f0e8', cut: ['shoulder', 'receding'], eyes: '#8ab0b8', wear: 'high', cloth: '#7a2f2a', cloth2: '#c9a04a', trim: '#e6c45a', hat: ['flat', '#5a1f1c'] }),
  E('aberforth-dumbledore', { age: 'old', stern: true, skin: '#dcb490', hair: '#b9b3a5', cut: ['long', 'side'], beard: 'full', eyes: '#4f9ac9', wear: 'vest', cloth: '#5a4a38', shirt: '#b5a98c', trim: '#3a2c20', over: glasses('#5a5248', 18) }),
  E('kendra-dumbledore', { fem: true, stern: true, skin: '#d2a07c', hair: '#17131a', cut: ['curly', 'slick'], eyes: '#2f1f14', wear: 'high', cloth: '#4a3a5a', cloth2: '#33283f', trim: '#c9a86a', behind: circ(200, 58, 34, '#17131a', `stroke="${INK}" stroke-width="2"`) }),
  E('ariana-dumbledore', { fem: true, skin: '#f0dccb', hair: '#e6cf8a', cut: ['long', 'part'], eyes: '#5da0cc', brow: '#b99c5a', wear: 'dress', cloth: '#dfe3e0', trim: '#9ab0b8' }),
  E('merope-gaunt', { fem: true, skin: '#ddc6ae', hair: '#7a7060', cut: ['long', 'part'], eyes: '#5a5248', wear: 'tunic', cloth: '#8a8578', cloth2: '#6a655a', over: line('M160 270 Q200 326 240 270', 2.4, '#d9b14a') + wash('M190 304 h20 v22 q-10 8 -20 0Z', '#d9b14a', 2) + line('M206 308 q-12 0 -6 7 q8 5 -6 8', 2.6, '#2f7a4a') }),
  E('gellert-grindelwald', { stern: true, skin: PALE, hair: '#efe9d2', cut: ['short', 'swept'], beard: 'moustache', eyes: '#c9dde4', brow: '#cfc4a0', wear: 'high', cloth: '#23232b', cloth2: '#3a3a46', trim: '#a9b0b2', over: circ(227, 163, 5.6, '#2a1c14') + circ(225, 161, 1.6, '#fff') }),
  E('newt-scamander', { skin: FAIR, hair: '#a5653a', cut: ['curly', 'curls'], eyes: '#5f9a7a', smile: true, wear: 'high', cloth: '#2f7a8a', cloth2: '#6a4a30', trim: '#b98a4a', marks: freckles('newt'), over: wash('M150 262 Q200 304 250 262 L256 288 Q200 330 144 288Z', '#e0b43c', 2.2) + [162, 184, 208, 232].map((x) => line(`M${x} ${276 + (1 - Math.abs(200 - x) / 60) * 14} l5 24`, 8, '#6a6a68', 'filter="url(#ink)"')).join('') }),
  E('tina-goldstein', { fem: true, skin: FAIR, hair: '#33221a', cut: ['bob', 'side'], eyes: '#5a3a22', wear: 'high', cloth: '#6a7078', cloth2: '#8d9298', trim: '#3a3e44' }),
  E('queenie-goldstein', { fem: true, skin: '#f4d0b4', hair: '#ecc870', cut: ['curly', 'curls'], eyes: '#5d9aa8', smile: true, wear: 'fur', cloth: '#d99aa5', fur: '#ecc4c4' }),
  E('jacob-kowalski', { face: 'round', skin: '#ecb896', hair: '#2f2018', cut: ['short', 'slick'], beard: 'moustache', eyes: '#5a3a22', smile: true, wear: 'vest', cloth: '#7a5636', trim: '#c9a05a', over: mirror(wash('M200 286 L168 270 L166 304Z', '#8a2f2a', 2)) + circ(200, 287, 6, '#8a2f2a') }),
  E('credence-barebone', { skin: PALE, hair: '#17131a', cut: ['short', 'fringe'], eyes: '#2a1c14', wear: 'high', cloth: '#26242a', cloth2: '#efe8d8', marks: mirror(ell(173, 172, 22, 12, '#4a3a4a', 'opacity=".4" filter="url(#soft2)"')), behind: circ(200, 190, 120, '#2a2430', 'opacity=".5" filter="url(#glow)"') }),
  E('theseus-scamander', { stern: true, skin: FAIR, hair: '#7a5030', cut: ['short', 'side'], eyes: '#5d8a96', wear: 'vest', cloth: '#6a6e78', shirt: '#efe8d8', trim: '#c9cdd0', over: wash('M194 292 H206 L212 348 L200 364 L188 348Z', '#2f3a56', 1.8) }),
  E('leta-lestrange', { fem: true, skin: '#a5714e', hair: '#1f1514', cut: ['bob', 'side'], eyes: '#3a2416', wear: 'dress', cloth: '#6a3f7a', trim: '#d9b14a' }),
  E('albus-severus-potter', { ...pupil, skin: FAIR, hair: '#211a18', cut: ['curly', 'fringe'], eyes: '#4f9a52', stern: true, over: SL }),
  E('scorpius-malfoy', { ...pupil, skin: PALE, hair: '#f0e6c4', cut: ['short', 'swept'], eyes: '#8a9aa5', brow: '#c0ae7c', smile: true, over: SL }),
  E('delphini', { fem: true, smile: true, stern: true, skin: PALE, hair: '#cdd6dc', cut: ['shoulder', 'side'], eyes: '#4a6a8a', brow: '#7f8a92', wear: 'high', cloth: '#26262e', cloth2: '#2f5a8a', over: mirror(lines('dl', 9, (r) => line(`M${130 + r() * 14} ${226 + r() * 14} l-4 34`, 4, '#3f7ac0', 'opacity=".8"'))) }),
  E('peeves', { draw: poltergeist }),
  E('nearly-headless-nick', { ...ghost, hair: '#a9bcc6', cut: ['curly', 'side'], beard: 'goatee', wear: 'high', cloth: '#9fb4be', cloth2: '#c3d3da', trim: '#e6eef2', over: mirror(Array.from({ length: 8 }, (_, i) => wash(`M200 256 L${110 + i * 12} ${264 + i * 5} L${122 + i * 12} ${282 + i * 5}Z`, '#e3edf1', 1.6)).join('')) }),
  E('moaning-myrtle', { ...ghost, fem: true, hair: '#9fb0ba', cut: ['short', 'part'], wear: 'robe', cloth: '#8fa5b0', cloth2: '#c3d3da', braids: true, over: glasses('#5a707c', 23) + mirror(line('M170 184 v18 M164 190 v14', 2.4, '#eaf6fa')) }),
  E('hedwig', { draw: owl }),
  E('fawkes', { draw: () => g(phoenixBird(), ''), bg: { tint: '#d98a4a', tint2: '#c9a04a' } }),
  E('buckbeak', { draw: hippo }),
  E('nagini', { draw: snake, bg: { tint: '#6a7a4a', tint2: '#8a7a4a' } }),
];
function m4(x, y) { return line(`M${x} ${y - 9} v18 M${x - 9} ${y} h18`, 1.8, '#fff'); }
