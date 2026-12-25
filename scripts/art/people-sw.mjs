import { INK, circ, ell, g, line, mirror, p, rng, shade, wash } from './style.mjs';

const lines = (id, n, f) => { const r = rng(id); return Array.from({ length: n }, () => f(r)).join(''); };
const big = (inner, z = 1, y = 0) => g(g(inner, `transform="translate(200 ${200 + y}) scale(${z}) translate(-200 -200)"`), 'mask="url(#bust)"');
const rect = (x, y, w, h, f, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${INK}" stroke-width="1.8" ${e}/>`;
const side = (d) => p(d, '#0d0a08', 'opacity=".3" filter="url(#soft2)"');

/** Casco con visor en T, propio de los guerreros de Mandalore. */
const visorHelmet = (metal, accent, cape) =>
  big(
    wash('M40 410 C48 340 96 306 150 296 L250 296 C304 306 352 340 360 410Z', cape) + mirror(wash('M48 404 C52 352 84 316 134 306 L142 344 L100 410Z', metal)) + wash('M146 320 L254 320 L240 410 L160 410Z', shade(metal, -0.1)) + line('M200 320 V404', 2) +
    wash('M116 176 C112 92 150 52 200 50 C250 52 288 92 284 176 L280 292 L240 316 L228 240 L172 240 L160 316 L120 292Z', metal, 2.8) + wash('M164 238 L236 238 L232 312 Q200 326 168 312Z', shade(metal, -0.45), 2) +
    side('M222 54 C262 66 288 100 284 176 L280 292 L240 316Z') +
    wash('M126 158 Q200 146 274 158 L270 192 L218 198 L212 300 L188 300 L182 198 L130 192Z', '#14161a', 2.4) + p('M136 164 Q170 156 194 157 L172 188 L138 184Z', '#8fa5b5', 'opacity=".45"') +
    line('M122 146 Q200 130 278 146', 4, accent) + mirror(line('M132 214 L166 224 M136 236 L164 246 M140 258 L162 268', 3, shade(metal, -0.5), 'opacity=".7"')) + p('M150 80 Q170 62 194 60 Q168 82 154 120Z', '#fff', 'opacity=".4" filter="url(#soft2)"'), 1.02, 4);

const kylo = () => big(
  wash('M30 410 C44 320 96 280 146 262 L254 262 C304 280 356 320 370 410Z', '#26262a') +
  wash('M200 44 C130 44 96 104 102 180 C106 240 124 290 156 322 L244 322 C276 290 294 240 298 180 C304 104 270 44 200 44Z', '#1c1c20', 2.6) +
  wash('M200 82 C152 82 134 124 136 176 C138 236 156 276 184 304 L216 304 C244 276 262 236 264 176 C266 124 248 82 200 82Z', '#2f2f35', 2.4) +
  wash('M140 152 Q200 132 260 152 L254 190 Q200 176 146 190Z', '#0a0a0c', 2) + line('M140 152 Q200 132 260 152 M146 190 Q200 176 254 190', 4, '#b9bcc0') + mirror(line('M146 172 Q168 160 194 158', 3, '#b9bcc0', 'opacity=".8"') + line('M150 206 L186 218 M156 224 L188 234 M162 242 L190 250', 3.4, '#8d9196')) +
  line('M176 210 L180 292 M224 210 L220 292', 2.4, '#0a0a0c') + side('M214 84 C248 90 266 130 264 176 C262 236 244 276 216 304Z') + line('M92 404 Q104 340 140 306 M308 404 Q296 340 260 306', 2.4, '#5a5a60', 'opacity=".6"'), 1.02);

const yodaKin = (id, skin, baby) => big(
  wash('M90 410 C98 340 140 308 170 300 L230 300 C260 308 302 340 310 410Z', baby ? '#a89268' : '#8a7350') + wash('M136 312 Q200 268 264 312 Q270 340 200 346 Q130 340 136 312Z', baby ? '#d9c8a0' : '#b59c6c', 2.2) + lines(id, 22, (r) => { const x = 146 + r() * 108; return line(`M${x} ${306 + r() * 24} l${-4 + r() * 8} 12`, 1.6, '#6b5636', 'opacity=".6"'); }) +
  mirror(wash('M126 158 C90 140 50 136 6 158 C36 178 60 214 108 220 C124 222 132 200 126 158Z', skin, 2.4) + wash('M116 172 C86 158 56 156 30 164 C58 180 74 204 108 206Z', '#d99a8a', 1.6, 'opacity=".75"')) +
  wash('M200 78 C142 78 112 122 112 176 C112 238 152 286 200 286 C248 286 288 238 288 176 C288 122 258 78 200 78Z', skin, 2.6) + side('M226 82 C268 96 288 130 288 176 C288 238 250 284 206 286 C262 236 262 140 226 82Z') +
  mirror(ell(158, 184, 32, 30, shade(skin, -0.5), 'opacity=".45" filter="url(#soft2)"') + ell(158, 186, 25, 24, '#15100c', `stroke="${INK}" stroke-width="2.4"`) + ell(158, 188, 21, 20, '#3a2416') + circ(150, 177, 7, '#fff') + circ(166, 196, 3, '#fff', 'opacity=".6"') + line('M130 158 Q158 142 184 162', 2, shade(skin, -0.6), 'opacity=".6"')) +
  line('M192 214 Q200 222 208 214', 3, shade(skin, -0.6)) + line('M176 244 Q200 256 224 244', 3, shade(skin, -0.65)) + line('M170 112 Q200 104 230 112 M176 124 Q200 118 224 124', 1.6, shade(skin, -0.6), 'opacity=".5"'), 1, 6);

const wookiee = () => {
  const f = '#7a4c28';
  const fur = (n, x0, w, y0, h, len) => lines('w' + x0 + y0, n, (r) => { const x = x0 + r() * w; const y = y0 + r() * h; const s = (x - 200) / 160; return line(`M${x} ${y} q${s * 14} ${len / 2} ${s * 18 - 4 + r() * 8} ${len}`, 1.6 + r() * 1.4, shade(f, r() > 0.6 ? 0.3 : -0.5), 'opacity=".7" filter="url(#ink)"'); });
  return big(
    wash('M36 410 C50 330 100 280 140 262 L260 262 C300 280 350 330 364 410Z', f) + fur(90, 60, 280, 290, 90, 34) +
    wash('M200 34 C138 30 104 82 104 146 C96 210 96 270 116 316 C150 340 250 340 284 316 C304 270 304 210 296 146 C296 82 262 30 200 34Z', f, 2.6) + fur(120, 108, 184, 52, 230, 40) +
    ell(200, 176, 62, 56, shade(f, 0.18), 'filter="url(#soft)" opacity=".8"') +
    mirror(ell(170, 154, 20, 13, '#22120a', 'opacity=".6" filter="url(#soft2)"') + p('M154 156 Q170 144 186 158 Q170 166 154 156Z', '#efe6d0', `stroke="${INK}" stroke-width="2"`) + circ(170, 155, 6.6, '#3f7fb0') + circ(170, 155, 3, '#0d0a08') + circ(168, 152, 1.8, '#fff') + line('M148 140 Q170 128 192 144', 5, shade(f, -0.5))) +
    wash('M180 192 Q200 180 220 192 Q218 212 200 214 Q182 212 180 192Z', '#2a1a14', 2) + wash('M166 232 Q200 220 234 232 Q228 262 200 264 Q172 262 166 232Z', '#4a1f1a', 2) + p('M176 232 l5 14 6 -15 M213 231 l6 15 5 -14 M186 260 l4 -10 5 11 M205 261 l5 -11 4 10', '#f0e6cc', `stroke="${INK}" stroke-width="1"`) +
    wash('M108 300 L132 282 L300 410 L262 410Z', '#5a4636', 2.4) + [0, 1, 2, 3, 4].map((i) => `<rect x="${136 + i * 32}" y="${302 + i * 23}" width="22" height="16" rx="3" transform="rotate(37 ${147 + i * 32} ${310 + i * 23})" fill="#b9bcba" stroke="${INK}" stroke-width="2"/>`).join(''), 1, 8);
};

const domeDroid = (main, trim, eye) => big(
  wash('M96 410 L96 214 L304 214 L304 410Z', '#dfe2e0', 2.6) + side('M250 214 L304 214 L304 410 L250 410Z') + mirror(wash('M58 410 L62 240 Q66 218 92 220 L94 410Z', '#d2d6d4', 2.4) + rect(64, 262, 24, 60, main)) +
  wash('M96 214 C96 116 140 62 200 62 C260 62 304 116 304 214Z', trim, 2.6) + wash('M112 160 C118 142 128 124 140 110 L166 130 L154 160Z M288 160 C282 142 272 124 260 110 L234 130 L246 160Z', main, 2) + wash('M160 98 Q200 78 240 98 L230 122 Q200 110 170 122Z', main, 2) +
  wash('M166 130 L234 130 L234 188 L166 188Z', main, 2.2) + circ(200, 158, 19, '#15171a', `stroke="${INK}" stroke-width="2.4"`) + circ(200, 158, 11, eye) + circ(195, 152, 4.4, '#fff', 'opacity=".9"') + circ(256, 176, 9, '#c23a2a', `stroke="${INK}" stroke-width="2"`) + rect(108, 176, 44, 20, main) +
  side('M232 66 C278 84 304 140 304 214 L262 214 C266 140 254 100 232 66Z') + p('M126 150 C134 112 156 82 186 72 C160 98 146 130 142 170Z', '#fff', 'opacity=".55" filter="url(#soft2)"') +
  line('M96 222 H304', 5, main) + rect(140, 242, 120, 30, main) + rect(140, 284, 54, 22, '#c3c8c6') + rect(206, 284, 54, 22, main) + rect(150, 318, 100, 60, '#cfd4d1') + line('M156 332 h88 M156 346 h88 M156 360 h88', 3, main), 0.94, 14);
const ballDroid = () => big(
  circ(200, 330, 124, '#ecece4', `stroke="${INK}" stroke-width="2.6" filter="url(#wc)"`) + `<circle cx="200" cy="330" r="62" fill="none" stroke="#e0782a" stroke-width="20" filter="url(#ink)"/>` + circ(200, 330, 30, '#b9bdbb', `stroke="${INK}" stroke-width="2"`) + mirror(`<path d="M92 270 A56 56 0 0 1 82 372" fill="none" stroke="#e0782a" stroke-width="16"/>`) +
  wash('M106 200 C106 120 146 76 200 76 C254 76 294 120 294 200 L270 218 L130 218Z', '#f1f1ea', 2.6) + line('M108 188 H292', 8, '#e0782a') + line('M118 204 H282', 5, '#9aa09e') + line('M132 116 Q200 84 268 116', 7, '#e0782a') +
  circ(196, 146, 25, '#15171a', `stroke="${INK}" stroke-width="2.6"`) + circ(196, 146, 13, '#3a4046') + circ(188, 138, 6, '#fff') + circ(246, 166, 10, '#22262a', `stroke="${INK}" stroke-width="2"`) + line('M222 78 V30 M240 82 V50', 3) + side('M232 80 C272 96 294 140 294 200 L262 216 C268 150 256 110 232 80Z') + side('M260 226 C330 260 340 380 270 432 C310 360 300 280 260 226Z'), 0.96, 6);
const protocol = () => {
  const m = '#d3a13a';
  return big(
    wash('M60 410 C64 350 100 322 146 312 L254 312 C300 322 336 350 340 410Z', m, 2.6) + circ(200, 372, 26, shade(m, 0.2), `stroke="${INK}" stroke-width="2.4"`) + circ(200, 372, 13, shade(m, -0.3)) + mirror(line('M76 396 Q90 350 140 336', 2.6, shade(m, -0.6))) +
    wash('M168 258 L164 316 Q200 330 236 316 L232 258Z', '#5b5148') + line('M170 272 H230 M168 284 H232 M168 296 H232', 2.4, '#c9a24a') +
    wash('M200 58 C144 58 120 104 122 164 C124 222 150 268 200 276 C250 268 276 222 278 164 C280 104 256 58 200 58Z', m, 2.6) + side('M222 60 C266 76 280 116 278 164 C276 222 250 268 204 276 C256 220 254 120 222 60Z') +
    mirror(circ(124, 176, 17, shade(m, -0.15), `stroke="${INK}" stroke-width="2.4"`) + circ(166, 160, 23, shade(m, -0.4), `stroke="${INK}" stroke-width="2.4"`) + circ(166, 160, 16, '#fbe9a0') + line('M152 154 h28 M150 160 h32 M152 166 h28', 1.4, '#8a6a20') + circ(166, 160, 4, '#5a4210')) +
    wash('M192 176 L186 210 L214 210 L208 176Z', shade(m, 0.12), 2) + wash('M172 228 h56 v11 h-56Z', '#2a2016', 1.8) + line('M150 116 Q200 96 250 116 M140 132 Q200 112 260 132', 2.2, shade(m, -0.55), 'opacity=".7"') + p('M146 120 C152 90 170 72 194 68 C174 86 164 106 160 134Z', '#fff6d0', 'opacity=".7" filter="url(#soft2)"'), 1.02, 6);
};
const hutt = () => {
  const s = '#a08d54';
  return big(
    wash('M10 410 C18 310 70 250 104 226 L296 226 C330 250 382 310 390 410Z', shade(s, 0.08)) + wash('M200 50 C130 50 92 104 90 168 C70 216 66 270 96 306 C146 340 254 340 304 306 C334 270 330 216 310 168 C308 104 270 50 200 50Z', s, 2.8) +
    side('M236 56 C286 74 308 118 310 168 C330 216 334 270 304 306 C280 322 260 326 236 328 C300 250 290 130 236 56Z') + mirror(ell(136, 158, 32, 24, '#3a2a12', 'opacity=".5" filter="url(#soft2)"') + wash('M106 162 Q136 126 168 156 Q138 184 106 162Z', '#d9932e', 2.4) + ell(138, 156, 5, 14, '#140c06') + circ(132, 150, 3.4, '#fff') + line('M100 146 Q134 112 174 144 M104 184 Q138 198 170 176', 2.6, shade(s, -0.6), 'opacity=".7"')) +
    line('M190 188 Q186 198 192 204 M210 188 Q214 198 208 204', 4, shade(s, -0.65)) + wash('M94 236 Q200 206 306 236 Q200 284 94 236Z', '#5a3320', 2.4) + p('M196 238 C206 262 226 276 240 272 C230 262 224 250 222 236Z', '#b9635a', `stroke="${INK}" stroke-width="1.6"`) +
    line('M112 280 Q200 322 288 280 M130 306 Q200 336 270 306 M150 90 Q200 74 250 90 M140 108 Q200 92 260 108', 2.4, shade(s, -0.55), 'opacity=".6" filter="url(#ink)"') + lines('hw', 34, (r) => circ(110 + r() * 180, 80 + r() * 250, 2 + r() * 4, shade(s, -0.4), 'opacity=".4"')), 0.98, 6);
};
const gungan = () => {
  const s = '#c08a5c';
  return big(
    wash('M84 410 C92 356 130 330 160 320 L240 320 C270 330 308 356 316 410Z', '#7a5a3c') + wash('M168 256 L160 330 Q200 346 240 330 L232 256Z', s) +
    mirror(wash('M140 110 C104 120 88 170 92 230 C94 280 88 320 104 346 C124 320 128 280 128 240 C130 200 136 170 154 150Z', shade(s, -0.1), 2.4) + line('M118 150 Q106 200 110 260 M122 190 Q114 240 112 310', 2, shade(s, -0.55), 'opacity=".6"')) +
    mirror(wash('M170 104 C160 76 156 54 164 36 C182 48 188 78 188 104Z', s) + circ(164, 40, 19, '#e6b64a', `stroke="${INK}" stroke-width="2.4"`) + ell(166, 40, 9, 5, '#140c06') + p('M146 32 Q164 14 184 34 Q164 26 146 32Z', s, `stroke="${INK}" stroke-width="2"`)) +
    wash('M200 86 C160 86 140 116 142 156 C132 190 124 214 138 234 C160 256 240 256 262 234 C276 214 268 190 258 156 C260 116 240 86 200 86Z', s, 2.6) + side('M222 90 C252 104 260 130 258 156 C268 190 276 214 262 234 C250 246 234 250 218 250 C256 200 248 130 222 90Z') +
    wash('M132 212 Q200 190 268 212 Q252 262 200 266 Q148 262 132 212Z', shade(s, 0.28), 2.2) + line('M138 224 Q200 246 262 224', 3.4, shade(s, -0.65)) + line('M184 182 l-4 12 M216 182 l4 12', 4, shade(s, -0.6)) + lines('gu', 26, (r) => ell(150 + r() * 100, 98 + r() * 90, 3 + r() * 6, 2 + r() * 4, '#8a5432', 'opacity=".45"')), 1.02, 12);
};
const cadBane = (c) => {
  const s = '#5f8fa6';
  return big(
    wash('M40 410 C52 344 100 312 146 302 L254 302 C300 312 348 344 360 410Z', '#5a4030') + wash('M150 306 L200 376 L250 306Z', '#2f2620') + wash('M166 250 L160 312 Q200 330 240 312 L234 250Z', shade(s, -0.2)) + mirror(line('M160 214 C142 230 142 260 152 296', 7, '#5b5148') + line('M160 214 C142 230 142 260 152 296', 3.4, '#a9a496')) +
    wash('M200 84 C146 84 128 130 132 178 C136 226 164 262 200 266 C236 262 264 226 268 178 C272 130 254 84 200 84Z', s, 2.6) + side('M220 90 C262 104 272 140 268 178 C264 226 238 262 204 266 C250 214 246 130 220 90Z') +
    mirror(ell(166, 164, 28, 21, '#1c3440', 'opacity=".6" filter="url(#soft2)"') + p('M144 158 Q168 140 188 172 Q162 186 144 158Z', '#d3372a', `stroke="${INK}" stroke-width="2.4"`) + circ(162, 162, 2.6, '#ffd0b8') + line('M138 146 Q168 132 194 164', 3, INK, 'opacity=".7"')) + line('M170 228 Q200 220 230 230', 3, INK) + line('M192 196 v8 M208 196 v8', 2.4, INK, 'opacity=".6"') +
    wash('M132 110 C130 64 150 34 178 38 Q200 46 222 38 C250 34 270 64 268 110Z', '#4a3526', 2.6) + line('M134 102 Q200 88 266 102', 8, '#2a1c12') + wash('M40 124 C96 92 304 92 360 124 C362 134 338 134 312 128 C240 112 160 112 88 128 C62 134 38 134 40 124Z', '#5a4230', 2.8), 1, 8);
};
const muun = () => big(
  wash('M50 410 C60 340 104 312 150 300 L250 300 C296 312 340 340 350 410Z', '#2a2430') + wash('M160 270 L200 350 L240 270 L262 300 L204 410 L196 410 L138 300Z', '#17131c', 2.2) + wash('M176 246 L172 300 Q200 316 228 300 L224 246Z', '#c9bfa8') +
  wash('M200 22 C156 22 138 70 142 126 C138 176 148 236 176 264 Q200 280 224 264 C252 236 262 176 258 126 C262 70 244 22 200 22Z', '#d9cfb8', 2.6) + side('M216 26 C252 44 262 86 258 126 C262 176 252 236 224 264 Q212 274 202 274 C240 200 238 100 216 26Z') +
  mirror(ell(174, 164, 22, 17, '#3a2a24', 'opacity=".65" filter="url(#soft2)"') + p('M158 166 Q174 152 190 168 Q174 176 158 166Z', '#e8d27a', `stroke="${INK}" stroke-width="2"`) + circ(174, 165, 4.6, '#b5461e') + circ(174, 165, 2, '#140c06') + line('M154 150 L190 158', 3, INK, 'opacity=".6"')) +
  line('M194 188 v14 M206 188 v14', 2.4, INK, 'opacity=".6"') + line('M180 232 Q200 226 220 232', 3, '#4a2c24') + line('M172 90 Q200 82 228 90 M168 106 Q200 98 232 106 M170 122 Q200 114 230 122', 1.6, '#7a6a54', 'opacity=".6"') + line('M164 196 Q172 220 178 240 M236 196 Q228 220 222 240', 2, '#7a6a54', 'opacity=".6"'), 1.04, 6);
const snoke = (c) => big(
  wash('M46 410 C56 340 104 312 150 300 L250 300 C296 312 344 340 354 410Z', '#b8923e') + wash('M146 294 Q200 360 254 294 L262 320 Q200 392 138 320Z', '#d9b968') + wash('M174 246 L168 306 Q200 326 232 306 L226 246Z', '#c9b49c') +
  wash('M200 40 C148 40 124 88 130 146 C132 204 156 256 198 268 C240 258 268 206 270 148 C276 88 252 40 200 40Z', '#d6c2a8', 2.6) + side('M218 44 C262 60 274 100 270 148 C268 206 240 258 200 268 C250 200 246 110 218 44Z') +
  p('M176 66 C196 58 206 78 198 104 C192 116 180 108 176 92Z', '#a5806a', 'opacity=".7" filter="url(#wcs)"') + line('M186 62 Q196 90 188 120 M150 200 Q164 216 158 238', 3, '#8a5f4c', 'opacity=".7" filter="url(#ink)"') +
  g(ell(170, 160, 22, 16, '#3a2418', 'opacity=".6" filter="url(#soft2)"') + p('M152 162 Q170 148 188 164 Q170 172 152 162Z', '#eee4cf', `stroke="${INK}" stroke-width="2"`) + circ(170, 160, 6, '#5a93b0') + circ(170, 160, 2.6, '#0d0a08')) + g(ell(230, 166, 22, 16, '#3a2418', 'opacity=".6" filter="url(#soft2)"') + p('M212 168 Q230 156 248 170 Q230 178 212 168Z', '#eee4cf', `stroke="${INK}" stroke-width="2"`) + circ(230, 167, 6, '#5a93b0') + circ(230, 167, 2.6, '#0d0a08')) +
  line('M196 160 Q188 186 194 198 Q202 204 208 196', 2.2, '#6a4a3a', 'opacity=".8"') + line('M172 226 Q196 216 214 224 Q224 230 230 240', 3.4, '#6a3228') + line('M156 134 Q176 126 192 138 M212 142 Q232 134 250 146', 3, '#7a5a48', 'opacity=".7"') + line('M160 104 Q200 94 240 104 M162 118 Q200 108 238 118', 1.6, '#8a6a54', 'opacity=".6"'), 1.04, 8);

const lekku = (c, band) =>
  mirror(wash('M152 104 C120 130 108 200 104 260 C100 312 84 350 92 392 C112 384 124 340 130 300 C138 240 146 190 160 150Z', c, 2.4) + line('M128 180 Q116 250 112 330', 2, shade(c, -0.5), 'opacity=".55"')) +
  wash('M144 146 C136 90 160 58 200 58 C240 58 264 90 256 146 C246 112 226 100 200 100 C174 100 154 112 144 146Z', band, 2.4) + line('M148 124 Q200 84 252 124', 4, '#c49a44');
const chinDots = (c) => [184, 192, 200, 208, 216].map((x, i) => `<path d="M${x} ${229 + (2 - Math.abs(i - 2)) * 5} l3 4 -3 4 -3 -4Z" fill="${c}"/>`).join('');
const veil = (c) => ['hood', c];
const R = { wear: 'robe', cloth: '#c9b48a', cloth2: '#8a6a42', trim: '#8a6a42' };
const REB = { wear: 'high', cloth: '#8a7350', cloth2: '#6b5636', trim: '#c9b48a' };

export const swPeople = [
  { id: 'shmi-skywalker', fem: true, age: 'old', hair: '#4a3424', cut: ['short', 'slick'], eyes: '#5a4632', wear: 'robe', cloth: '#a58a66', cloth2: '#7a6245' },
  { id: 'cliegg-lars', age: 'old', face: 'wide', hair: '#8f8a80', cut: ['short', 'receding'], beard: 'stubble', eyes: '#5f7680', wear: 'robe', cloth: '#b09a74', cloth2: '#8a7350' },
  { id: 'owen-lars', age: 'old', face: 'wide', hair: '#9a9080', cut: ['short', 'side'], beard: 'stubble', stern: true, eyes: '#6b7f8c', wear: 'robe', cloth: '#d9cba8', cloth2: '#a58f66' },
  { id: 'beru-whitesun-lars', fem: true, face: 'round', hair: '#c9a86a', cut: ['bob', 'part'], smile: true, eyes: '#6b93a6', wear: 'high', cloth: '#7f97a8', cloth2: '#a9bcc6' },
  { id: 'bail-organa', skin: '#c08d62', hair: '#241a14', cut: ['short', 'slick'], beard: 'goatee', eyes: '#4a3424', wear: 'high', cloth: '#3f4f6a', cloth2: '#8a94a5', trim: '#c9cdd0', cloak: '#2c3a52' },
  { id: 'breha-organa', fem: true, skin: '#b98459', hair: '#241812', cut: ['bigcurls', 'slick'], eyes: '#4a3424', wear: 'dress', cloth: '#5b6f9a', trim: '#c49a44', hat: ['circlet', '#d9b968'] },
  { id: 'kylo-ren', draw: kylo, bg: { tint: '#5a2a24', tint2: '#a5381f' } },
  { id: 'palpatine', age: 'old', hair: '#d6d0c4', cut: ['short', 'swept'], eyes: '#5f7f96', smile: true, wear: 'high', cloth: '#6a2f3c', cloth2: '#4a2430', trim: '#a5803e' },
  { id: 'palpatine--spoiler', age: 'old', skin: '#c9c0b0', hair: 'none', brow: '#8a8178', stern: true, eyes: '#e0b52e', wear: 'robe', cloth: '#1f1d22', cloth2: '#141318', trim: '#3a363e', hat: ['hood', '#26232a'], hoodShadow: 0.75, bg: { tint: '#4f5f8a', tint2: '#3a3f5a' } },
  { id: 'dathan', hair: '#8a6a42', cut: ['short', 'side'], beard: 'stubble', eyes: '#5f7f8c', wear: 'tunic', cloth: '#7a6a50', cloak: '#4f463a' },
  { id: 'miramir', fem: true, hair: '#c49a5c', cut: ['shoulder', 'part'], eyes: '#5a8296', wear: 'tunic', cloth: '#4f6a7a', cloth2: '#8a9aa0' },
  { id: 'rey', fem: true, hair: '#5a3a22', cut: ['bob', 'slick'], eyes: '#6b6a3f', wear: 'robe', cloth: '#d9cba8', cloth2: '#b39c70', strap: '#7a5632', behind: '' },
  { id: 'dooku', age: 'old', hair: '#dcd8cc', cut: ['short', 'slick'], beard: 'goatee', brow: '#4a4038', stern: true, eyes: '#5a4632', wear: 'high', cloth: '#3a2620', cloth2: '#241612', cloak: '#2a1c18', clasp: '#c9cdd0', trim: '#b9bec0' },
  { id: 'qui-gon-jinn', hair: '#7a5a38', cut: ['long', 'slick'], beard: 'short', eyes: '#5a7f96', age: 'old', ...R },
  { id: 'mace-windu', skin: '#6b4329', hair: 'none', brow: '#241610', stern: true, eyes: '#3a2416', ...R, behind: ell(200, 180, 120, 130, '#8a5fc0', 'opacity=".35" filter="url(#glow)"') },
  { id: 'depa-billaba', fem: true, skin: '#a8734a', hair: '#1f1612', cut: ['long', 'part'], locks: true, eyes: '#4a2f1c', ...R, marks: circ(200, 130, 3.4, '#b5461e') + circ(200, 140, 3.4, '#b5461e') },
  { id: 'kanan-jarrus', skin: '#c99a70', hair: '#3a261a', cut: ['shoulder', 'slick'], beard: 'goatee', eyes: '#4f8a86', wear: 'armor', cloth: '#5f7a4a', metal: '#7f8f86' },
  { id: 'ezra-bridger', skin: '#c08a5c', hair: '#26305a', cut: ['bob', 'fringe'], smile: true, eyes: '#3f7fc0', wear: 'high', cloth: '#d07a2e', cloth2: '#8a5a32', marks: line('M162 196 l12 4 M160 204 l12 4', 2.4, '#7a4a32', 'opacity=".7"') },
  { id: 'sabine-wren', fem: true, skin: '#cf9c70', hair: '#7a4fa8', cut: ['bob', 'fringe'], smile: true, eyes: '#7a5a2c', wear: 'armor', cloth: '#4a3a4a', metal: '#c06a9a', trim: '#e0a03a' },
  { id: 'grogu', draw: () => yodaKin('grogu', '#a9bd7c', true), bg: { tint: '#8fa5a0' } },
  { id: 'din-djarin', draw: () => visorHelmet('#a9b0b4', '#7d858a', '#4f4a44'), bg: { tint: '#7f8f96' } },
  { id: 'jango-fett', skin: '#b5794e', hair: '#1c1512', cut: ['short', 'short'], stern: true, eyes: '#3a2416', scar: 'M160 178 l10 22', wear: 'armor', cloth: '#3f5a86', metal: '#a9b4bc' },
  { id: 'luminara-unduli', fem: true, skin: '#b5b84e', hair: 'none', brow: '#3a3a1c', eyes: '#3f8ab5', wear: 'robe', cloth: '#2c2a30', cloth2: '#4a4048', hat: veil('#2a2830'), marks: chinDots('#2c2a18') },
  { id: 'barriss-offee', fem: true, skin: '#c2c25a', hair: 'none', brow: '#3a3a1c', eyes: '#4a7fa0', wear: 'robe', cloth: '#33405f', cloth2: '#26304a', hat: veil('#3a4a70'), marks: `<path d="M160 188 l4 4 -4 4 -4 -4Z M168 196 l4 4 -4 4 -4 -4Z M240 188 l4 4 -4 4 -4 -4Z M232 196 l4 4 -4 4 -4 -4Z" fill="#2c2a18"/>` },
  { id: 'darth-plagueis', draw: muun, bg: { tint: '#6a3f4a' } },
  { id: 'asajj-ventress', fem: true, skin: '#dcd6cc', hair: 'none', brow: '#6a6a72', stern: true, eyes: '#6fa8c0', wear: 'high', cloth: '#3a3040', cloth2: '#26202c', trim: '#8a94a5', marks: mirror(line('M176 92 Q160 110 158 138 M190 88 Q178 104 176 122 M160 206 L172 236', 3.4, '#55606e', 'opacity=".75"')) },
  { id: 'snoke', draw: snoke, bg: { tint: '#7a2a24', tint2: '#a5381f' } },
  { id: 'chewbacca', draw: wookiee },
  { id: 'r2-d2', draw: () => domeDroid('#2f5fa8', '#d5dadc', '#2a4a86'), bg: { tint: '#6f93b5' } },
  { id: 'c-3po', draw: protocol },
  { id: 'bb-8', draw: ballDroid },
  { id: 'lando-calrissian', skin: '#7f5233', hair: '#1a120e', cut: ['short', 'short'], beard: 'moustache', smile: true, eyes: '#3a2416', wear: 'high', cloth: '#5f86a8', cloth2: '#8fb0c6', cloak: '#26344f', trim: '#c49a44' },
  { id: 'cassian-andor', skin: '#c79468', hair: '#2a1c14', cut: ['short', 'side'], beard: 'goatee', eyes: '#4a3424', wear: 'fur', cloth: '#5a6470', fur: '#7f7358' },
  { id: 'jyn-erso', fem: true, hair: '#4a3020', cut: ['bob', 'part'], stern: true, eyes: '#5a8a7a', wear: 'high', cloth: '#5a5046', cloth2: '#8a3f34', cloak: '#6a5a44' },
  { id: 'mon-mothma', fem: true, hair: '#a5522a', cut: ['short', 'side'], eyes: '#5a8296', wear: 'dress', cloth: '#ece6d8', trim: '#c9cdd0', clasp: '#d6dadc' },
  { id: 'wilhuff-tarkin', age: 'old', hair: '#a9a59c', cut: ['short', 'receding'], stern: true, eyes: '#6f93a6', wear: 'uniform', cloth: '#6f7466' },
  { id: 'moff-gideon', skin: '#7a4e32', hair: '#2a2220', cut: ['short', 'buzz'], beard: 'moustache', stern: true, eyes: '#3a2416', wear: 'armor', cloth: '#26262c', metal: '#44444c', cloak: '#1f1f26', trim: '#a5381f' },
  { id: 'jabba-the-hutt', draw: hutt, bg: { tint2: '#c08a4a' } },
  { id: 'jar-jar-binks', draw: gungan, bg: { tint: '#5f8fa0' } },
  { id: 'captain-rex', skin: '#b5794e', hair: '#d9b968', cut: ['short', 'buzz'], stern: true, eyes: '#5a3a22', wear: 'armor', cloth: '#26262c', metal: '#e4e2da', trim: '#33689c', strap: '#4a3a2c' },
  { id: 'cad-bane', draw: cadBane, bg: { tint: '#5f8fa6', tint2: '#c07a3a' } },
  { id: 'hera-syndulla', fem: true, skin: '#8fae5c', hair: 'none', brow: '#4a5a2c', ears: 'none', smile: true, eyes: '#4a9a6a', wear: 'high', cloth: '#d0a04a', cloth2: '#8a5a32', behind: '', over: lekku('#8fae5c', '#7a5a3c') },
  { id: 'bo-katan-kryze', fem: true, hair: '#b0522a', cut: ['bob', 'side'], stern: true, eyes: '#5a9a7a', wear: 'armor', cloth: '#3a4452', metal: '#5f86b0', trim: '#c9cdd0', hat: ['band', '#a9b0b4'] },
  { id: 'thrawn', skin: '#6f9fc4', hair: '#17202e', cut: ['short', 'slick'], stern: true, eyes: '#d3202a', brow: '#17202e', wear: 'uniform', cloth: '#e6e4dc' },
  { id: 'qira', fem: true, hair: '#3a261a', cut: ['bob', 'fringe'], eyes: '#4a7f6a', wear: 'dress', cloth: '#26242a', trim: '#c49a44', clasp: '#a5381f' },
  { id: 'finn', skin: '#5f3c26', hair: '#17100c', cut: ['short', 'buzz'], smile: true, eyes: '#2f1d12', wear: 'high', cloth: '#8a5a32', cloth2: '#22222a', trim: '#5a3a20' },
  { id: 'poe-dameron', skin: '#c79468', hair: '#241812', cut: ['curly', 'curls'], beard: 'stubble', smile: true, eyes: '#4a3020', wear: 'high', cloth: '#d9702a', cloth2: '#e4e2da', strap: '#d9d6cc' },
  { id: 'rose-tico', fem: true, face: 'round', skin: '#dcae80', hair: '#1a1412', cut: ['bob', 'fringe'], smile: true, eyes: '#3a2416', wear: 'high', cloth: '#8a7a52', cloth2: '#6b5f40', clasp: '#c9b26a' },
  { id: 'osha-aniseya', fem: true, skin: '#6f452b', hair: '#1f1410', cut: ['bigcurls', 'curls'], eyes: '#3a2416', wear: 'robe', cloth: '#8a8574', cloth2: '#5f6a6a' },
  { id: 'mae-aniseya', fem: true, skin: '#6f452b', hair: '#1a1014', cut: ['shoulder', 'part'], stern: true, eyes: '#3a2416', wear: 'robe', cloth: '#4a3458', cloth2: '#2c2036', cloak: '#352642', bg: { tint: '#6a4f7a', tint2: '#5a2a3a' } },
];
