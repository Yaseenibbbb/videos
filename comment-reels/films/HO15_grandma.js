// HO15, hook A: «جدّتك تحفظ حكاياتٍ لا يعرفها غيرها». Buyer: grandchildren. Every story is a thread in her sewing box; the book gathers them
import { K, BG, P, P2, TOP, TOPT, WAX, wash, lamp, floor, head, words, person, part, line, fill, smooth, handCircle, ellipse, rect, rr, curve, clipTo, photoBook, heart, plate, steam, tear, lo, fo, blink, pr, ss, eo, back, lerp, hash, on2, fx } from '../kit.js';
import { bubble, photo, star, cake } from '../props.js';
import { buy, buyEv, pen, gift } from '../sell.js';
import { LITTLE, YOUNG, MUM, GRAN, tale, phone, thread, sewingBox, openBook, candle, lantern, bowl, table, stars, rays } from '../tales.js';
const COL = [K.rose, K.sun, K.leaf];
export default { dur: 20, amb: { birds: [7.2, 11.8] }, scenes: [
  [0, t => { wash('plum'); fx({ vig: 0.45 }); head(['جدّتك تحفظ حكاياتٍ', 'لا يعرفها غيرها'], { y: 352, lh: 140, size: 106, stroke: 7 });
    [[-90, -170, K.rose], [-30, -40, K.sun], [35, 70, K.leaf], [95, 190, K.lilac]].forEach(([a, b, c], i) => thread(BG, [690 + a, 1200], [690 + b, 640 + 26 * (i % 2)], 0.35 + 0.65 * ss(pr(t, -0.2 + i * 0.12, 1.0 + i * 0.15)), t, c, 40 + i * 3, 46));
    person(P, { ...GRAN, x: 270, y: 1650, s: 2.05, armR: Math.floor(t * 3) % 2 ? 'talk' : 'reach', look: t < 1.2 ? 1.3 : 0, expr: blink(t, [0.9], t > 1.3 ? 'happy' : 'smile') }); person(P, { kind: 'girl', x: 925, y: 1650, s: 2.0, look: -1.2, expr: t > 0.5 ? 'call' : 'smile', armL: 'cup', armR: 'cup', seed: 300 });
    part(P, rect(490, 1400, 1050, 1450), fo(K.brown, 100, { p: 1, ang: 0.05 }), lo(101, { w: 8 })); part(P, rect(520, 1450, 1020, 1760), fo(K.teal, 102, { p: 0.9, ang: 1.2 }), lo(103, { w: 8 })); sewingBox(P, 690, 1400, 1.05, 110);
  }, 'cut', [[0, 'write', { dur: 0.35 }], [0.1, 'creak'], [0.55, 'pop', { pan: 0.3 }], [0.9, 'pop', { hi: 1, pan: 0.4 }]]],
  [2.2, t => { wash('teal'); fx({ vig: 0.45 }); head(['كلّ خيطٍ حكاية'], { y: 388, size: 142, stroke: 8, t, in: 0.05 }); const A = [[215, 770], [540, 700], [865, 770]], at = [0.45, 1.6, 2.75];
    A.forEach(([x, y], i) => thread(BG, [540 + (i - 1) * 64, 1260], [x, y + 140], ss(pr(on2(t), at[i], at[i] + 0.55)), t, COL[i], 40 + i * 3, 50)); A.forEach(([x, y], i) => tale(['kite', 'friends', 'mother'][i], x, y, 158 * back(pr(t, at[i] + 0.5, at[i] + 0.8)), t, 400 + i * 3));
    const n = at.filter(a => t > a).length; person(P, { ...GRAN, x: 185, y: 1790, s: 1.85, armR: n % 2 ? 'talk' : 'wave', look: 1, expr: Math.floor(t * 4) % 2 ? 'talk' : 'happy' }); person(P, { kind: 'girl', x: 905, y: 1690, s: 2.0, armL: 'cup', armR: 'cup', look: [0, -1.4, -0.6, 0.3][n], expr: n > 2 ? 'laugh' : 'happy', seed: 300 }); table(1500, K.rose); sewingBox(P, 540, 1500, 1.15, 110);
  }, 'turn', [[0.05, 'write', { dur: 0.35 }], ...[0.45, 1.6, 2.75].flatMap((a, i) => [[a, 'slide', { dur: 0.5, pan: (i - 1) * 0.5 }], [a + 0.55, 'pop', { hi: i % 2, pan: (i - 1) * 0.5 }]])]],
  [7.0, t => { wash('rose'); fx({ vig: 0.4 }); head(['اجمعها في', 'كتابٍ واحد'], { y: 366, lh: 146, size: 128, stroke: 8, t, in: 0.05 }); const A = [[190, 800], [540, 772], [890, 800]], at = [1.75, 2.25, 2.75], done = t > 3.1;
    A.forEach(([x, y], i) => { const u = ss(pr(on2(t), at[i], at[i] + 0.42)); if (u < 1) { if (t > 1.0) thread(BG, [x, y], [540, 1030], ss(pr(t, 1.0, 1.6)), t, COL[i], 40 + i * 3, 40); tale(['kite', 'friends', 'mother'][i], lerp(x, 540, u), lerp(y - (i === 1 ? 40 : 0), 1010, u), 118 * (1 - 0.75 * u), t, 400 + i * 3); } });
    const b = at.reduce((a, l) => a + (t > l + 0.38 ? 0.09 * Math.exp(-(t - l - 0.38) * 8) : 0), 0); photoBook(540, 1062, 350, 0.02 * Math.sin(on2(t) * 1.6), back(pr(t, 0.85, 1.15)) * (1 + b)); if (done) { rays(P2, 540, 1062, 250, 305, 9, 140, -2.95, -0.19); heart(P2, 540, 765, 1.7 * back(pr(t, 3.1, 3.4)), 160); }
    person(P, { ...GRAN, x: 180, y: 1800, s: 1.8, armR: done ? 'up' : 'talk', look: 1, expr: done ? 'laugh' : 'smile' }); person(P, { kind: 'girl', x: 900, y: 1800 - (done ? 22 * Math.abs(Math.sin(on2(t) * 6)) : 0), s: 2.0, armL: done ? 'up' : 'cup', armR: done ? 'up' : 'cup', look: -1, expr: done ? 'laugh' : 'happy', seed: 300 });
  }, 'turn', [[0.05, 'write', { dur: 0.4 }], [0.9, 'paper', { dur: 0.35 }], ...[1.75, 2.25, 2.75].flatMap((a, i) => [[a, 'slide', { dur: 0.35, pan: (i - 1) * 0.5 }], [a + 0.4, 'thump']]), [3.1, 'pop', { hi: 1 }], [3.6, 'beat']]],
  [12.0, t => { wash('earth'); fx({ vig: 0.45 }); head(['تحكي هي،', 'وتكتب أنت'], { y: 366, lh: 146, size: 130, stroke: 8, t, in: 0 });
    const g = person(P, { ...GRAN, x: 250, y: 1720, s: 1.95, armR: 'talk', armL: 'cup', look: 1, expr: Math.floor(t * 4) % 2 ? 'talk' : 'happy' }); person(P, { kind: 'girl', x: 805, y: 1710, s: 2.1, armL: 'cup', armR: 'cup', look: Math.floor(t * 1.4) % 2 ? -1.3 : -0.3, expr: 'smile', seed: 300 }); table(1530, K.teal); openBook(P, 805, 1480, 1, 270);
    thread(P2, [g.head[0] + 70, g.head[1] + 40], [668, 1430], ss(pr(on2(t), 0.1, 0.8)), t, K.sun, 45, 34); tale('school', 540, 800, 168 * back(pr(t, 0.6, 0.9)), t, 404); pen(P2, 835 + 44 * Math.sin(on2(t) * 17), 1430 + 7 * Math.sin(on2(t) * 29), -0.42, 0.95, 120);
  }, 'turn', [[0, 'write', { dur: 0.35 }], [0.15, 'slide', { dur: 0.6 }], [0.6, 'pop'], [0.9, 'scribble', { dur: 0.6, pan: 0.4 }], [1.7, 'scribble', { dur: 0.6, pan: 0.4 }], [2.3, 'scribble', { dur: 0.4, pan: 0.4 }]]],
  [15.0, buy('plum', { title: 'أهدِ جدّتك حكايتها', mum: GRAN }), 'turn', buyEv],
] };
