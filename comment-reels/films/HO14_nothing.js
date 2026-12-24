// HO14, hook A: «لا أريد شيئًا». Buyer: someone who gives the same gifts every year. This time, give her a question
import { K, BG, P, P2, wash, lamp, floor, head, person, part, line, smooth, handCircle, rect, rr, photoBook, heart, lo, fo, blink, pr, ss, eo, back, lerp, on2, fx } from '../kit.js';
import { star, baby, cake } from '../props.js';
import { buy, buyEv, gift, perfume, mug, scarf, kite, window_ } from '../sell.js';
const board = (y, seed) => { [[170, 0], [890, 1]].forEach(([x, i]) => part(P, [[x - 16, y + 34], [x + 16, y + 34], [x + 10, y + 84], [x - 10, y + 84]], fo('#5b3a2c', seed + 4 + i, { p: 1, gap: 5, w: 8 }), lo(seed + 6 + i, { w: 5 }))); part(P, rect(60, y, 1020, y + 36), fo(K.brown, seed, { p: 1, ang: 0.05 }), lo(seed + 1, { w: 8 })); };
const T = { p: perfume, m: mug, s: scarf };
const UP = [['p', 140, K.lilac], ['s', 290, K.teal], ['m', 440, K.sky], ['p', 580, K.blush], ['s', 725, K.orange], ['m', 885, K.leaf]], LOW = [['m', 130, K.rose], ['p', 385, K.sky], ['s', 694, K.lilac]], NEW = [['p', 262, K.orange, 0.75], ['s', 528, K.rose, 1.65], ['m', 850, K.sun, 2.55]];
const life = (t, i) => ss(pr(t, 0.45 + i * 0.2, 0.95 + i * 0.2));
const kid = o => ({ kind: 'girl', seed: 330, alt: { dress: K.rose, hair: 'bun' }, ...o });
const VIG = [
  [175, 715, K.sky, (x, y, r) => { const c = person(P, kid({ x: x - r * 0.34, y: y + r * 1.25, s: r / 118, armR: 'up', expr: 'laugh' })); kite(P, x + r * 0.5, y - r * 0.36, r / 118 * 0.62, c.hands.R[0], c.hands.R[1], 420); }],
  [420, 675, K.sun, (x, y, r) => { person(P, kid({ x, y: y + r * 1.75, s: r / 105, armL: 'cup', armR: 'cup', expr: 'smile' })); part(P, rr(x - r * 0.42, y + r * 0.42, x + r * 0.42, y + r * 1.1, 8), fo(K.teal, 430, { p: 1, gap: 6, w: 8 }), lo(431, { w: 5 })); }],
  [660, 675, K.leaf, (x, y, r) => { [[-0.42, K.rose, 640], [0.42, K.sky, 600]].forEach(([d, dress, seed]) => person(P, { kind: 'daughter', x: x + d * r, y: y + r * 2.45, s: r / 135, expr: 'laugh', look: -d, seed, alt: { dress } })); }],
  [905, 715, K.lilac, (x, y, r) => { person(P, { kind: 'daughter', x: x - r * 0.15, y: y + r * 2.7, s: r / 125, armR: 'up', expr: 'smile', look: 1, seed: 640, alt: { dress: K.rose } }); star(P, x + r * 0.55, y - r * 0.42, r * 0.27, 440); }],
  [170, 985, K.blush, (x, y, r) => { person(P, { kind: 'mum', x, y: y + r * 2.75, s: r / 120, armL: 'cup', armR: 'cup', expr: 'happy', seed: 710 }); baby(P, x, y + r * 0.72, r / 150, 450); }],
  [910, 985, K.teal, (x, y, r) => { person(P, { kind: 'mum', x, y: y + r * 2.6, s: r / 120, expr: 'laugh', armL: 'up', armR: 'up', seed: 710 }); cake(P, x, y + r * 0.78, r / 125, 460); }]];
export default { dur: 20, amb: {}, scenes: [
  [0, t => { wash('teal'); fx({ vig: 0.45 }); floor('#3f7a6e', 1500, 44, 0.7); head(['«لا أريد', 'شيئًا»'], { y: 380, lh: 158, size: 150, stroke: 9 });
    const w = Math.floor(t * 6) % 2; person(P, { kind: 'mum', x: 350, y: 1640, s: 2.45, armL: 'hip', armR: w ? 'wave' : 'talk', look: t < 0.5 ? 1.3 : -1.3, r: 0.02 * (w ? 1 : -1), expr: t > 0.9 && t < 1.5 ? 'sleep' : 'smile', seed: 710 });
    const f = pr(t, 0, 0.32), b = t > 0.32 ? 46 * Math.abs(Math.sin((t - 0.32) * 9)) * Math.exp(-(t - 0.32) * 4) : 0; gift(P, 810, lerp(1250, 1600, f * f) - b, 1.35, 140);
  }, 'cut', [[0, 'write', { dur: 0.3 }], [0.32, 'thump', { pan: 0.4 }], [0.67, 'tick', { pan: 0.4 }], [1.1, 'beat']]],
  [2.1, t => { wash('plum'); fx({ vig: 0.45 }); head(['تقولها كلّ سنة'], { y: 400, size: 138, stroke: 8, t, in: 0.05 }); const hop = NEW.reduce((a, [, , , l]) => a + (t > l ? 16 * Math.abs(Math.sin((t - l) * 14)) * Math.exp(-(t - l) * 7) : 0), 0);
    board(905, 60); board(1200, 80); UP.forEach(([k, x, c], i) => T[k](P, x, 905 - hop, 1.02, 200 + i * 14, c)); LOW.forEach(([k, x, c], i) => T[k](P, x, 1200 - hop, 1.05, 300 + i * 14, c));
    NEW.forEach(([k, x, c, l], i) => { const u = pr(t, l - 0.24, l); if (u > 0) T[k](P, x, lerp(860, 1200, u * u) - (u < 1 ? 0 : hop * 0.6), 1.12, 350 + i * 14, c); });
    const n = NEW.filter(q => t > q[3]).length; person(P, { kind: 'mum', x: 540, y: 2110, s: 2.0, armL: 'cup', armR: 'cup', look: [0, -1.4, 0, 1.4][n], expr: n === 3 && t > 3.4 ? 'sleep' : NEW.some(q => t > q[3] && t < q[3] + 0.4) ? 'happy' : 'smile', seed: 710 });
  }, 'turn', [[0.05, 'write', { dur: 0.35 }], ...NEW.flatMap(([k, x, , l]) => [[l, 'thump', { pan: (x - 540) / 700 }], [l + 0.02, k === 's' ? 'paper' : 'plate', { dur: 0.2, pan: (x - 540) / 700 }]]), [3.5, 'creak']]],
  [7.0, t => { wash('night'); lamp(545, 1080, 0.6, 0.45 * ss(pr(t, 1.4, 2.2))); fx({ vig: 0.5 }); floor('#4a4468', 1500, 45, 0.7); head(['هذه المرّة،'], { y: 332, size: 118, stroke: 7, t, in: 0.05 }); head(['أهدِها سؤالًا'], { y: 470, size: 140, stroke: 8, t, in: 1.35, seed: 34 });
    board(735, 60); UP.forEach(([k, x, c], i) => { const u = pr(t, 0.35 + (5 - i) * 0.1, 0.8 + (5 - i) * 0.1); if (u < 1) T[k](P, x + 1150 * u * u, 735, 0.86, 200 + i * 14, c); });
    const g = ss(pr(on2(t), 2.0, 2.7)), hold = t > 2.45, w = Math.floor(t * 6) % 2; person(P, { kind: 'son', x: 815, y: 1590, s: 1.85, armL: t > 1.6 ? 'reach' : 'down', look: -1, expr: hold && t > 3.4 ? 'happy' : 'smile', seed: 800 });
    person(P, { kind: 'mum', x: 270, y: 1590, s: 1.85, armR: hold ? 'reach' : w ? 'wave' : 'talk', look: hold ? 1.4 : t < 1.2 ? 1 : -1.2, expr: hold && t < 3.5 ? 'call' : hold ? 'happy' : blink(t, [1.9], 'smile'), seed: 710 });
    const s = back(pr(t, 1.65, 1.95)), x = lerp(640, 530, g); photoBook(x, 1095, 275, 0.05 * (1 - g), s); if (s > 0.5) { part(P2, handCircle(x + 92, 1140, 20, 150, 0, 18), fo(K.peach, 151, { p: 0.9, gap: 5, w: 7 }), lo(152, { w: 6 })); if (hold) part(P2, handCircle(x - 92, 1140, 20, 153, 0, 18), fo(K.peach, 154, { p: 0.9, gap: 5, w: 7 }), lo(155, { w: 6 })); }
    if (t > 3.5) heart(P2, 530, 890 - 14 * Math.sin(on2(t) * 3), 1.3 * back(pr(t, 3.5, 3.8)), 160);
  }, 'turn', [[0.05, 'write', { dur: 0.25 }], [0.35, 'slide', { dur: 0.95, pan: 0.3 }], [1.35, 'write', { dur: 0.35 }], [1.7, 'pop', { pan: 0.3 }], [2.0, 'paper', { dur: 0.5 }], [2.9, 'beat'], [3.5, 'pop']]],
  [12.0, t => { wash('earth'); lamp(540, 900, 0.62, 0.4); head(['٢٢ فصلًا من حياتها'], { y: 390, size: 118, stroke: 7, t, in: 0 });
    VIG.forEach(([x, y, c, fn], i) => { const u = life(t, i); if (u < 0.05) return; const X = lerp(540, x, u), Y = lerp(860, y, u) + 7 * Math.sin(on2(t) * 2.4 + i), r = 112 * lerp(0.2, 1, u); window_(P, handCircle(X, Y, r, 400 + i, 0, 40), c, () => fn(X, Y, r), 470 + i * 3); });
    photoBook(540, 1010, 430, 0.02 * Math.sin(on2(t) * 1.6), back(pr(t, 0.05, 0.35)));
  }, 'turn', [[0, 'write', { dur: 0.35 }], [0.1, 'paper', { dur: 0.3 }], ...VIG.map((v, i) => [0.5 + i * 0.2, 'pop', { hi: i % 2, pan: (v[0] - 540) / 700 }])]],
  [15.0, buy('rose', { kid: 'son' }), 'turn', buyEv],
] };
