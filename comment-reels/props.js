// Props for the second set of comment reels
import { K, TOP, words, part, line, fill, smooth, handCircle, ellipse, person, clipTo, lo, fo, rect, rr } from './kit.js';
// speech bubble; d = which side its tail points to (-1 left, 1 right, 0 none), text sits on the TOP layer (keep bubbles apart)
export function bubble(C, x, y, w, txt, s, seed, o = {}) {
  if (s < 0.04) return; const h = o.h || 104, d = o.d || 0, col = o.col || K.white, f = fo(col, seed, { p: 1, gap: 7, w: 11, over: 1 });
  if (d) part(C, [[x + d * (w * 0.22) * s, y + h * 0.3 * s], [x + d * (w * 0.38) * s, y + h * 0.3 * s], [x + d * (w * 0.40) * s, y + h * 0.86 * s]], f, lo(seed + 1, { w: 6 }));
  const b = rr(x - w / 2 * s, y - h / 2 * s, x + w / 2 * s, y + h / 2 * s, 40 * s); part(C, b, f, lo(seed + 2, { w: 7 }));
  words(TOP, [txt], [y + 2], { cx: x, size: o.size || 54, col: o.ink || K.ink, stroke: 1.5, s, still: true, seed: seed + 3 });
}
export function camera(C, x, y, s, seed) {
  part(C, rr(x - 34 * s, y - 62 * s, x + 14 * s, y - 34 * s, 8 * s), fo('#4d3a4a', seed, { p: 1, gap: 5, w: 8 }), lo(seed + 1, { w: 6 }));
  part(C, rr(x - 74 * s, y - 42 * s, x + 74 * s, y + 46 * s, 16 * s), fo('#6b5a72', seed + 2, { p: 1, gap: 6, w: 9 }), lo(seed + 3, { w: 7 }));
  part(C, handCircle(x, y + 3 * s, 33 * s, seed + 4, 0, 24), fo(K.white, seed + 5, { p: 1, gap: 5, w: 7 }), lo(seed + 6, { w: 6 }));
  part(C, handCircle(x, y + 3 * s, 20 * s, seed + 7, 0, 20), fo(K.sky, seed + 8, { p: 1, gap: 4, w: 6 }), lo(seed + 9, { w: 5 }));
}
export function flash(C, x, y, r, seed) { for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + 0.2; line(C.l, [[x + Math.cos(a) * r * 0.5, y + Math.sin(a) * r * 0.5], [x + Math.cos(a) * r, y + Math.sin(a) * r]], lo(seed + i, { w: 13, col: i % 2 ? K.sun : K.white, p: 1 })); } }
const HEAD = { girl: 196, boy: 196, mum: 334, oldmum: 334, daughter: 330, son: 336 };
// a print with a white border; who = [{ kind, dx, s, …person options }], each placed by its head
export function photo(C, x, y, w, h, r, bg, who, seed, extra) {
  const c = Math.cos(r), n = Math.sin(r), q = pts => pts.map(([a, b]) => [x + a * c - b * n, y + a * n + b * c]);
  part(C, q(rect(-w / 2 - 16, -h / 2 - 16, w / 2 + 16, h / 2 + 46)), fo(K.white, seed, { p: 1, gap: 6, w: 10 }), lo(seed + 1, { w: 7 }));
  const inner = q(rect(-w / 2, -h / 2, w / 2, h / 2)); part(C, inner, fo(bg, seed + 2, { p: 0.95, gap: 8, w: 12, over: 0 }), lo(seed + 3, { w: 5 }));
  clipTo(C, inner, () => { who.forEach(({ dx = 0, dy = 0, s = 1, ...p }) => { const [X, Y] = q([[dx, dy + HEAD[p.kind] * s]])[0]; person(C, { x: X, y: Y, s, r, ...p }); }); if (extra) extra(q); });
  line(C.l, [...inner, inner[0]], lo(seed + 4, { w: 5 }));
}
export function star(C, x, y, r, seed, col = K.sun, rot = 0) {
  if (r < 3) return; const p = []; for (let i = 0; i < 10; i++) { const a = rot - Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.48 : r; p.push([x + Math.cos(a) * q, y + Math.sin(a) * q]); }
  part(C, p, fo(col, seed, { p: 1, gap: 6, w: 9, over: 1 }), lo(seed + 1, { w: 6 }));
}
export function cake(C, x, y, s, seed) {
  part(C, rr(x - 60 * s, y - 40 * s, x + 60 * s, y + 24 * s, 10 * s), fo(K.blush, seed, { p: 1, gap: 6, w: 9 }), lo(seed + 1, { w: 6 })); line(C.l, [[x - 58 * s, y - 12 * s], [x - 20 * s, y - 4 * s], [x + 20 * s, y - 12 * s], [x + 58 * s, y - 4 * s]], lo(seed + 2, { w: 7, col: K.white, p: 1 }));
  [-30, 0, 30].forEach((d, i) => { line(C.l, [[x + d * s, y - 42 * s], [x + d * s, y - 68 * s]], lo(seed + 3 + i, { w: 6, col: K.teal, p: 1 })); part(C, handCircle(x + d * s, y - 77 * s, 7 * s, seed + 6 + i, 0, 10), fo(K.sun, seed + 9 + i, { p: 1, gap: 3, w: 5 }), null); });
}
// a swaddled baby, asleep
export function baby(C, x, y, s, seed) {
  part(C, smooth([[x - 92 * s, y - 6 * s], [x - 60 * s, y - 42 * s], [x + 30 * s, y - 44 * s], [x + 60 * s, y], [x + 26 * s, y + 42 * s], [x - 56 * s, y + 38 * s]], 6), fo(K.white, seed, { p: 1, gap: 7, w: 10 }), lo(seed + 1, { w: 7 }));
  part(C, handCircle(x + 44 * s, y - 14 * s, 36 * s, seed + 2, 0, 28), fo(K.peach, seed + 3, { p: 0.8, gap: 6, w: 9 }), lo(seed + 4, { w: 6 }));
  [-12, 14].forEach((d, i) => line(C.l, ellipse(x + (44 + d) * s, y - 16 * s, 7 * s, 5 * s, 10, 0.15, Math.PI - 0.15), lo(seed + 5 + i, { w: 4 }))); line(C.l, ellipse(x + 45 * s, y - 4 * s, 7 * s, 5 * s, 10, 0.2, Math.PI - 0.2), lo(seed + 7, { w: 4 })); line(C.l, [[x + 40 * s, y - 49 * s], [x + 48 * s, y - 62 * s], [x + 54 * s, y - 50 * s]], lo(seed + 8, { w: 5, col: K.brown }));
}
export function door(C, x0, y0, x1, y1, seed, col = K.brown) {
  part(C, rect(x0 - 26, y0 - 26, x1 + 26, y1), fo('#5b3a2c', seed, { p: 1, gap: 7, w: 12 }), lo(seed + 1, { w: 8 })); part(C, rect(x0, y0, x1, y1), fo(col, seed + 2, { p: 1, gap: 8, w: 13, ang: 1.4 }), lo(seed + 3, { w: 8 }));
  const m = (y0 + y1) / 2, g = 38; [[y0 + g, m - 20], [m + 20, y1 - g]].forEach(([a, b], i) => line(C.l, [...rr(x0 + g, a, x1 - g, b, 14), [x1 - g, a + 14]], lo(seed + 4 + i, { w: 6 }))); part(C, handCircle(x0 + 26, m, 14, seed + 6, 0, 14), fo(K.sun, seed + 7, { p: 1, gap: 4, w: 6 }), lo(seed + 8, { w: 5 }));
}
