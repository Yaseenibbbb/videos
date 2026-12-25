// Shared pieces for the sales films: little scenes from her life, and the things that hold them (threads, candles, lanterns, the open book)
import { K, BG, P, P2, person, part, line, fill, smooth, handCircle, ellipse, rect, rr, tube, curve, lo, fo, on2, back, pr, lerp, hash } from './kit.js';
import { star, baby, cake } from './props.js';
import { kite, window_ } from './sell.js';
export const LITTLE = { kind: 'girl', seed: 330, alt: { dress: K.rose, hair: 'bun' } }, YOUNG = { kind: 'daughter', seed: 640, alt: { dress: K.rose } }, MUM = { kind: 'mum', seed: 710 }, GRAN = { kind: 'oldmum', seed: 740, alt: { hairC: '#c9bfbd', dress: K.teal, cardigan: K.lilac } };
const SCENES = {
  kite: [K.sky, (x, y, r) => { const c = person(P, { ...LITTLE, x: x - r * 0.34, y: y + r * 1.25, s: r / 118, armR: 'up', expr: 'laugh' }); kite(P, x + r * 0.5, y - r * 0.36, r / 190, c.hands.R[0], c.hands.R[1], 420); }],
  school: [K.sun, (x, y, r) => { person(P, { ...LITTLE, x, y: y + r * 1.75, s: r / 105, armL: 'cup', armR: 'cup' }); part(P, rr(x - r * 0.42, y + r * 0.42, x + r * 0.42, y + r * 1.1, 8), fo(K.teal, 430, { p: 1, gap: 6, w: 8 }), lo(431, { w: 5 })); }],
  friends: [K.leaf, (x, y, r) => [[-0.42, K.rose, 640], [0.42, K.sky, 600]].forEach(([d, dress, seed]) => person(P, { kind: 'daughter', x: x + d * r, y: y + r * 2.45, s: r / 135, expr: 'laugh', look: -d, seed, alt: { dress } }))],
  star: [K.lilac, (x, y, r) => { person(P, { ...YOUNG, x: x - r * 0.15, y: y + r * 2.7, s: r / 125, armR: 'up', look: 1 }); star(P, x + r * 0.55, y - r * 0.42, r * 0.27, 440); }],
  mother: [K.blush, (x, y, r) => { person(P, { ...MUM, x, y: y + r * 2.75, s: r / 120, armL: 'cup', armR: 'cup', expr: 'happy' }); baby(P, x, y + r * 0.72, r / 150, 450); }],
  born: [K.blush, (x, y, r) => baby(P, x - r * 0.05, y + r * 0.1, r / 105, 450)],
  party: [K.teal, (x, y, r) => { person(P, { ...LITTLE, x, y: y + r * 1.6, s: r / 105, expr: 'laugh', armL: 'up', armR: 'up' }); cake(P, x, y + r * 0.72, r / 125, 460); }],
  sea: ['#f0d9a8', (x, y, r, t) => { part(P, rect(x - r * 1.1, y - r * 1.1, x + r * 1.1, y + r * 0.1), fo(K.sky, 441, { p: 1, gap: 7, w: 11, over: 0 }), null); const b = 4 * Math.sin(on2(t) * 3); part(P, [[x + r * 0.2, y - r * 0.08 + b], [x + r * 0.84, y - r * 0.08 + b], [x + r * 0.7, y + r * 0.12 + b], [x + r * 0.34, y + r * 0.12 + b]], fo(K.brown, 442, { p: 1, gap: 5, w: 7 }), lo(443, { w: 5 })); part(P, [[x + r * 0.52, y - r * 0.72 + b], [x + r * 0.84, y - r * 0.16 + b], [x + r * 0.52, y - r * 0.16 + b]], fo(K.white, 444, { p: 1, gap: 5, w: 7 }), lo(445, { w: 5 })); person(P, { ...LITTLE, x: x - r * 0.36, y: y + r * 0.98, s: r / 170, armL: 'up', armR: 'up', expr: 'laugh' }); }],
  drum: ['#7f7cc0', (x, y, r, t) => { part(P, handCircle(x + r * 0.62, y - r * 0.55, r * 0.16, 446, 0, 18), fo(K.sun, 447, { p: 1, gap: 4, w: 6 }), null); person(P, { kind: 'son', x: x - r * 0.05, y: y + r * 2.5, s: r / 128, expr: 'call', armL: 'cup', armR: Math.floor(t * 5) % 2 ? 'talk' : 'cup', seed: 820, alt: { dress: K.white } }); part(P, rr(x - r * 0.46, y + r * 0.42, x + r * 0.36, y + r * 0.98, 10), fo(K.orange, 448, { p: 1, gap: 6, w: 8 }), lo(449, { w: 6 })); part(P, ellipse(x - r * 0.05, y + r * 0.42, r * 0.42, r * 0.13, 20), fo(K.white, 451, { p: 1, gap: 5, w: 7 }), lo(452, { w: 5 })); }],
  phone: ['#e0a45e', (x, y, r, t) => { person(P, { ...MUM, x, y: y + r * 2.75, s: r / 120, armR: 'phone', expr: Math.floor(t * 3) % 2 ? 'talk' : 'happy' }); }],
};
export function tale(name, x, y, r, t, seed) { if (r < 14) return; const [bg, fn] = SCENES[name]; window_(P, handCircle(x, y, r, seed, 0, 40), bg, () => fn(x, y, r, t), seed + 70); }
export function phone(C, x, y, s, seed) { part(C, rr(x - 26 * s, y - 52 * s, x + 26 * s, y + 52 * s, 11 * s), fo('#4d3a4a', seed, { p: 1, gap: 4, w: 7 }), lo(seed + 1, { w: 5 })); part(C, rect(x - 18 * s, y - 38 * s, x + 18 * s, y + 34 * s), fo(K.sky, seed + 2, { p: 1, gap: 4, w: 6, over: 0 }), null); }
// a thread growing from a to b, swaying
export function thread(C, a, b, u, t, col, seed, bow = 60, w = 11) {
  if (u <= 0.02) return; const n = 26, o = []; for (let i = 0; i <= n * u; i++) { const k = i / n, d = Math.sin(k * Math.PI); o.push([lerp(a[0], b[0], k) + d * bow * Math.sin(k * 7 + on2(t) * 2 + seed), lerp(a[1], b[1], k) + d * 12 * Math.sin(k * 9 + on2(t) * 2.4)]); }
  if (o.length > 1) { line(C.l, o, lo(seed, { w: w + 7, p: 1 })); line(C.l, o, lo(seed + 1, { w, col, p: 1 })); }
}
export function spool(C, x, y, s, col, seed) { part(C, rect(x - 26 * s, y - 62 * s, x + 26 * s, y), fo(col, seed, { p: 1, gap: 5, w: 7, ang: 0.05 }), lo(seed + 1, { w: 5 })); part(C, ellipse(x, y - 64 * s, 34 * s, 10 * s, 18), fo(K.sun, seed + 2, { p: 1, gap: 4, w: 6 }), lo(seed + 3, { w: 5 })); }
export function sewingBox(C, x, y, s, seed) {   // stands on y, lid up behind
  part(C, [[x - 150 * s, y - 150 * s], [x - 136 * s, y - 262 * s], [x + 136 * s, y - 262 * s], [x + 150 * s, y - 150 * s]], fo(K.blush, seed, { p: 1 }), lo(seed + 1, { w: 8 })); [[-96, K.rose], [-32, K.sun], [32, K.leaf], [96, K.lilac]].forEach(([d, c], i) => spool(C, x + d * s, y - 122 * s, s, c, seed + 4 + i * 4));
  part(C, rr(x - 158 * s, y - 158 * s, x + 158 * s, y, 18 * s), fo(K.brown, seed + 24, { p: 1 }), lo(seed + 25, { w: 9 })); part(C, smooth([[x, y - 86 * s], [x + 20 * s, y - 108 * s], [x + 40 * s, y - 86 * s], [x, y - 38 * s], [x - 40 * s, y - 86 * s], [x - 20 * s, y - 108 * s]], 4), fo(K.blush, seed + 26, { p: 1, gap: 5, w: 7 }), lo(seed + 27, { w: 5 }));
}
// the book open toward whoever writes in it: a plain drawing from behind, no inside page
export function openBook(C, x, y, s, seed) { [-1, 1].forEach((d, i) => part(C, [[x, y - 56 * s], [x + d * 150 * s, y - 78 * s], [x + d * 158 * s, y + 40 * s], [x, y + 56 * s]], fo(K.blush, seed + i, { p: 1, ang: d * 0.4 }), lo(seed + 2 + i, { w: 7 }))); }
// the open book lying toward us, being written in: cover edge, two plain pages, wax squiggles only (no real inside page). u opens it, n = lines written so far.
// Returns the nib position on the line being written (right to left)
export function writingBook(C, x, y, s, u, n, seed) {
  const q = (a, b) => [x + a * s * u, y + b * s], page = (d, m) => [q(0, -104 + m), q(d * 60, -122 + m), q(d * 130, -124 + m), q(d * (196 - m), -112 + m), q(d * (214 - m), 2 - m), q(d * 140, -10 - m), q(d * 64, -8 - m), q(0, 10 - m)];
  [-1, 1].forEach((d, i) => part(C, page(d, 0).map(([a, b], j) => [a + d * 7 * s, b + (j > 3 ? 9 : -7) * s]), fo(K.rose, seed + i, { p: 1 }), lo(seed + 2 + i, { w: 7 }))); [-1, 1].forEach((d, i) => part(C, page(d, 0), fo('#f6ead6', seed + 4 + i, { p: 1, gap: 6, w: 10, over: 0 }), lo(seed + 6 + i, { w: 6 })));
  line(C.l, [q(0, -104), q(0, 10)], lo(seed + 8, { w: 7 })); if (u < 0.98) return q(150, -86);
  const row = (d, j, k) => { const o = [], a = d > 0 ? 176 : -28, w = [146, 138, 148, 92][j]; for (let i = 0; i <= 34 * k; i++) { const m = i / 34, X = a - w * m; o.push(q(X, -92 + j * 23 + (d > 0 ? 1 : -1) * X * 0.03 + 5.5 * Math.sin(i * 1.9 + j * 2) * (0.5 + 0.5 * hash(i + j * 40 + (d > 0 ? 0 : 900))))); } if (o.length > 1) line(C.l, o, lo(seed + 10 + j + (d > 0 ? 6 : 0), { w: 6, col: '#33506e', p: 1 })); return o.at(-1); };
  for (let j = 0; j < 4; j++) row(-1, j, 1); let nib = q(176, -92); for (let j = 0; j < 4; j++) { const k = Math.min(1, Math.max(0, n - j)); if (k > 0) nib = row(1, j, k) || nib; } return nib;
}
export function candle(C, x, y, h, s, lit, t, seed, col = K.teal) {
  part(C, rect(x - 13 * s, y - h, x + 13 * s, y), fo(col, seed, { p: 1, gap: 5, w: 7 }), lo(seed + 1, { w: 5 })); line(C.l, [[x, y - h], [x, y - h - 14 * s]], lo(seed + 2, { w: 5 })); if (lit <= 0.05) return;
  const f = s * lit * (1 + 0.12 * Math.sin(on2(t) * 11 + seed)), q = y - h - 12 * s; part(C, smooth([[x + 3 * Math.sin(on2(t) * 7 + seed), q - 58 * f], [x + 19 * f, q - 18 * f], [x, q], [x - 19 * f, q - 18 * f]], 5), fo(K.sun, seed + 3, { p: 1, gap: 4, w: 7, over: 0 }), lo(seed + 4, { w: 5, col: K.orange }));
}
export function lantern(C, x, y, s, r, lit, seed) {   // hangs from (x, y), swung by r
  const c = Math.cos(r), n = Math.sin(r), q = p => p.map(([a, b]) => [x + (a * c - b * n) * s, y + (a * n + b * c) * s]), g = lit > 0.5; if (y > 0) line(BG.l, [[x, -10], [x, y]], lo(seed, { w: 6, col: K.sun }));
  part(C, q([[-10, 0], [10, 0], [46, 46], [-46, 46]]), fo(K.sun, seed + 1, { p: 1, gap: 5, w: 8 }), lo(seed + 2, { w: 6 })); part(C, q([[-54, 48], [54, 48], [70, 120], [44, 190], [-44, 190], [-70, 120]]), fo(g ? '#ffe08a' : '#6d6480', seed + 3, { p: 1, gap: 6, w: 9 }), lo(seed + 4, { w: 7 }));
  [[-52, 48, -18, 48, -14, 190, -42, 190, K.rose], [18, 48, 52, 48, 42, 190, 14, 190, K.teal]].forEach(([a, b, d, e, f, h, i, j, col], k) => part(C, q([[a, b], [d, e], [f, h], [i, j]]), fo(col, seed + 5 + k, { p: g ? 1 : 0.55, gap: 6, w: 8, over: 0 }), lo(seed + 7 + k, { w: 5 }))); part(C, q([[-50, 188], [50, 188], [36, 214], [-36, 214]]), fo(K.sun, seed + 9, { p: 1, gap: 5, w: 7 }), lo(seed + 10, { w: 6 }));
  if (g) for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.39; line(C.l, q([[Math.cos(a) * 104, 120 + Math.sin(a) * 118], [Math.cos(a) * 138, 120 + Math.sin(a) * 154]]), lo(seed + 12 + i, { w: 9, col: K.sun, p: 1 })); }
}
export function bowl(C, x, y, s, seed, col = K.orange, dates) {
  if (dates) [[-34, 34], [0, 40], [34, 34], [-17, 52], [17, 52]].forEach(([a, b], i) => part(C, ellipse(x + a * s, y - b * s - 6, 19 * s, 11 * s, 14), fo('#6b3b22', seed + 10 + i, { p: 1, gap: 4, w: 6 }), lo(seed + 16 + i, { w: 4 })));
  else part(C, ellipse(x, y - 50 * s, 60 * s, 13 * s, 22), fo(K.sun, seed + 10, { p: 1, gap: 4, w: 6 }), lo(seed + 11, { w: 5 })); part(C, smooth([[x - 66 * s, y - 50 * s], [x + 66 * s, y - 50 * s], [x + 46 * s, y - 10 * s], [x + 20 * s, y], [x - 20 * s, y], [x - 46 * s, y - 10 * s]], 3), fo(col, seed, { p: 1, gap: 5, w: 8 }), lo(seed + 1, { w: 6 }));
}
export const table = (y, col = K.teal, h = 380) => { part(P, rect(30, y, 1050, y + 55), fo(K.brown, 100, { p: 1, ang: 0.05 }), lo(101, { w: 8 })); part(P, rect(70, y + 55, 1010, y + h), fo(col, 102, { p: 0.9, ang: 1.2 }), lo(103, { w: 8 })); };
export const stars = (n, y0, y1, seed = 400) => { for (let i = 0; i < n; i++) { const x = 50 + 980 * hash(i * 3 + seed), y = lerp(y0, y1, hash(i * 7 + seed)); line(BG.l, [[x, y], [x + 6, y + 4]], lo(seed + i, { w: 9, col: K.white, p: 0.85 })); } };
export const rays = (C, x, y, r0, r1, n, seed, a0 = 0, a1 = 6.283) => { for (let i = 0; i < n; i++) { const a = lerp(a0, a1, i / (a1 - a0 > 6 ? n : n - 1)); line(C.l, [[x + Math.cos(a) * r0, y + Math.sin(a) * r0], [x + Math.cos(a) * r1, y + Math.sin(a) * r1]], lo(seed + i, { w: 11, col: K.sun, p: 1 })); } };
