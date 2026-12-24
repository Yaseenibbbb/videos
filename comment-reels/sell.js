// Sales films (HO13 on): the closing card with the real cover, and their props. No price, no shipping claim, no inside pages.
import { K, BG, P, P2, TOP, TOPT, W, H, wash, head, words, photoBook, person, part, line, fill, smooth, handCircle, ellipse, rect, rr, clipTo, tube, curve, lo, fo, blink, back, pr, on2, fx, BOIL } from './kit.js';
import { erase } from './rig.js';
export function buy(col, o = {}) {
  return t => {
    wash(col); fx({ vig: 0.35 }); for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283 + 0.1 * Math.sin(BOIL.step * 0.5); line(BG.l, [[540 + Math.cos(a) * 270, 690 + Math.sin(a) * 290], [540 + Math.cos(a) * (i % 2 ? 380 : 440), 690 + Math.sin(a) * (i % 2 ? 390 : 450)]], lo(480 + i, { col: K.sun, w: 15, p: 1 })); }
    erase(BG.l, rect(0, 0, W, 440)); erase(BG.l, rect(0, 960, W, H)); head([o.title || 'أهدِ أمّك حكايتها'], { y: 345, size: 114, stroke: 7, t, in: 0 });
    person(P, { kind: 'mum', x: 160, y: 1095, s: 1.2, armL: 'hip', armR: 'talk', look: 1, expr: blink(t, [1.6, 3.7], 'smile'), seed: 710, ...o.mum });
    const wv = Math.floor(t * 4) % 2, k = o.kid || 'girl'; person(P, { kind: k, x: 915, y: 1095, s: k === 'son' || k === 'daughter' ? 1.2 : 1.6, armL: wv ? 'wave' : 'talk', look: -1, expr: 'happy', seed: { son: 800, daughter: 600, boy: 400 }[k] || 300 });
    photoBook(540, 690, 490, 0.025 * Math.sin(on2(t) * 1.6), back(pr(t, 0.05, 0.35)));
    const b = back(pr(t, 0.5, 0.8)) * (t > 1.2 ? 1 + 0.045 * Math.max(0, Math.sin((t - 1.2) * 5.2)) : 1); if (b > 0.05) {
      const w = 330 * b, h = 70 * b, y = 1035, s = smooth([[540 - w, y - h * 0.6], [540 - w * 0.93, y - h], [540 + w * 0.93, y - h], [540 + w, y - h * 0.6], [540 + w, y + h * 0.6], [540 + w * 0.93, y + h], [540 - w * 0.93, y + h], [540 - w, y + h * 0.6]], 5);
      part(P2, s, fo(K.sun, 490, { p: 1, gap: 7, w: 13, ang: 0.15 }), lo(491, { w: 9 })); fill(P2.f, s, fo(K.sun, 492, { p: 1, gap: 7, w: 13, ang: 1.2 })); words(TOPT, [o.btn || 'اطلبه الآن'], [y + 2], { size: 86, col: K.ink, stroke: 4, s: b, seed: 494 });
    }
    const v = back(pr(t, 0.95, 1.2)); if (v > 0.02) { const g = TOPT.g; g.save(); g.setTransform(v, 0, 0, v, 540, 1175); g.font = "700 82px 'El Messiri'"; g.direction = 'ltr'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = g.strokeStyle = K.white; g.lineWidth = 2.5; g.fillText('hikaytomi.com', 0, 0); g.strokeText('hikaytomi.com', 0, 0); g.restore(); }
  };
}
export const buyEv = [[0.02, 'write', { dur: 0.35 }], [0.08, 'paper', { dur: 0.3 }], [0.55, 'pop'], [1.0, 'pop', { hi: 1 }], [1.5, 'beat'], [2.7, 'beat'], [3.9, 'beat']];
// a pen, nib at (x, y), its body running off in direction a
export function pen(C, x, y, a, s, seed) {
  const q = (d, n) => [x + Math.cos(a) * d * s - Math.sin(a) * n * s, y + Math.sin(a) * d * s + Math.cos(a) * n * s];
  part(C, [q(0, 0), q(30, -12), q(30, 12)], fo(K.white, seed, { p: 1, gap: 4, w: 6, over: 0 }), lo(seed + 1, { w: 5 })); part(C, [q(28, -13), q(150, -13), q(150, 13), q(28, 13)], fo(K.teal, seed + 2, { p: 1, gap: 5, w: 8 }), lo(seed + 3, { w: 6 })); part(C, [q(150, -14), q(184, -12), q(184, 12), q(150, 14)], fo(K.sun, seed + 4, { p: 1, gap: 4, w: 6 }), lo(seed + 5, { w: 5 }));
}
// props below stand on y
export function gift(C, x, y, s, seed) {
  part(C, rect(x - 110 * s, y - 150 * s, x + 110 * s, y), fo(K.sky, seed, { p: 1 }), lo(seed + 1, { w: 8 })); part(C, rect(x - 124 * s, y - 194 * s, x + 124 * s, y - 146 * s), fo(K.sky, seed + 2, { p: 1, ang: 1.1 }), lo(seed + 3, { w: 8 })); part(C, rect(x - 20 * s, y - 194 * s, x + 20 * s, y), fo(K.sun, seed + 4, { p: 1, gap: 6, w: 8 }), lo(seed + 5, { w: 6 }));
  [-1, 1].forEach((k, i) => part(C, smooth([[x, y - 196 * s], [x + k * 34 * s, y - 256 * s], [x + k * 84 * s, y - 250 * s], [x + k * 76 * s, y - 204 * s]], 5), fo(K.sun, seed + 6 + i, { p: 1, gap: 5, w: 8 }), lo(seed + 8 + i, { w: 6 }))); part(C, handCircle(x, y - 204 * s, 18 * s, seed + 10, 0, 16), fo(K.orange, seed + 11, { p: 1, gap: 4, w: 6 }), lo(seed + 12, { w: 5 }));
}
export function perfume(C, x, y, s, seed, col = K.lilac) {
  part(C, rect(x - 15 * s, y - 128 * s, x + 15 * s, y - 100 * s), fo(K.white, seed, { p: 1, gap: 4, w: 6 }), lo(seed + 1, { w: 5 })); part(C, rr(x - 24 * s, y - 160 * s, x + 24 * s, y - 124 * s, 8 * s), fo(K.sun, seed + 2, { p: 1, gap: 5, w: 7 }), lo(seed + 3, { w: 6 }));
  part(C, rr(x - 52 * s, y - 104 * s, x + 52 * s, y, 22 * s), fo(col, seed + 4, { p: 1, gap: 6, w: 9 }), lo(seed + 5, { w: 7 })); part(C, ellipse(x, y - 50 * s, 27 * s, 20 * s, 18), fo(K.white, seed + 6, { p: 1, gap: 4, w: 6, over: 0 }), null);
}
export function mug(C, x, y, s, seed, col = K.orange) {
  part(C, tube(curve([[x + 42 * s, y - 86 * s], [x + 92 * s, y - 78 * s], [x + 86 * s, y - 24 * s], [x + 40 * s, y - 24 * s]], 5), 15 * s), fo(col, seed, { p: 1, gap: 5, w: 7 }), lo(seed + 1, { w: 5 })); part(C, rr(x - 52 * s, y - 112 * s, x + 50 * s, y, 14 * s), fo(col, seed + 2, { p: 1, gap: 6, w: 9 }), lo(seed + 3, { w: 7 }));
  part(C, smooth([[x, y - 66 * s], [x + 14 * s, y - 80 * s], [x + 27 * s, y - 64 * s], [x, y - 32 * s], [x - 27 * s, y - 64 * s], [x - 14 * s, y - 80 * s]], 4), fo(K.white, seed + 4, { p: 1, gap: 4, w: 6, over: 0 }), null);
}
export function scarf(C, x, y, s, seed, col = K.rose) {
  [[0, 74], [34, 66], [66, 56]].forEach(([d, w], i) => part(C, rr(x - w * s, y - (d + 38) * s, x + w * s, y - d * s, 17 * s), fo(i % 2 ? K.white : col, seed + i * 2, { p: 1, gap: 6, w: 9, ang: 0.1 }), lo(seed + 1 + i * 2, { w: 6 })));
  for (let i = 0; i < 5; i++) line(C.l, [[x + (30 + i * 9) * s, y - 4 * s], [x + (32 + i * 9) * s, y + 20 * s]], lo(seed + 8 + i, { w: 5, col, p: 1 }));
}
// a kite on its string, held at (hx, hy)
export function kite(C, x, y, s, hx, hy, seed) {
  line(C.l, curve([[x, y + 60 * s], [(x + hx) / 2 + 20, (y + hy) / 2 + 40], [hx, hy]]), lo(seed, { w: 5, col: K.white, p: 1 })); part(C, [[x, y - 62 * s], [x + 46 * s, y - 6 * s], [x, y + 62 * s], [x - 46 * s, y - 6 * s]], fo(K.rose, seed + 1, { p: 1, gap: 5, w: 8, over: 0 }), lo(seed + 2, { w: 6 })); part(C, [[x, y - 62 * s], [x + 46 * s, y - 6 * s], [x, y - 2 * s]], fo(K.sun, seed + 3, { p: 1, gap: 5, w: 7, over: 0 }), lo(seed + 4, { w: 5 }));
}
// something seen through a shape: filled, clipped, outlined
export function window_(C, poly, bg, fn, seed) { part(C, poly, fo(bg, seed, { p: 1, gap: 8, w: 13, over: 0 }), lo(seed + 1, { w: 7 })); clipTo(C, poly, fn); line(C.l, [...poly, poly[0]], lo(seed + 2, { w: 8 })); }
