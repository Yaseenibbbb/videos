// HO13, hook A: «أمّي لا تحبّ الكتابة». Buyer: a child who thinks the book will stay empty. Then ask her, and write it down yourself
import { K, BG, P, P2, TOP, wash, lamp, floor, head, words, person, part, line, smooth, handCircle, ellipse, rect, rr, curve, photoBook, lo, fo, blink, pr, ss, eo, back, lerp, on2, heart, tear, fx } from '../kit.js';
import { bubble } from '../props.js';
import { buy, buyEv, pen, kite, window_ } from '../sell.js';
const LITTLE = { kind: 'girl', seed: 330, alt: { dress: K.rose, hair: 'bun' } };   // Mum as a child: her dress, her bun
const table = (y, col = K.teal) => { part(P, rect(30, y, 1050, y + 55), fo(K.brown, 100, { p: 1, ang: 0.05 }), lo(101, { w: 8 })); part(P, rect(70, y + 55, 1010, y + 380), fo(col, 102, { p: 0.9, ang: 1.2 }), lo(103, { w: 8 })); };
const cloud = k => { const o = []; for (let i = 0; i < 72; i++) { const a = i / 72 * 6.283, b = 1 + 0.075 * Math.abs(Math.sin(a * 5)); o.push([540 + Math.cos(a) * 445 * b * k, 803 + Math.sin(a) * 208 * b * k]); } return o; };
export default { dur: 20, amb: { birds: [7.2, 11.8] }, scenes: [
  [0, t => { wash('rose'); floor('#f2c14e', 1450, 47, 0.6); head(['«أمّي لا تحبّ', 'الكتابة»'], { y: 366, lh: 148, size: 134, stroke: 8 });
    const u = eo(pr(on2(t), -0.1, 0.8)), away = t > 0.75; person(P, { kind: 'mum', x: 270 + 24 * u, y: 1330, s: 1.8, r: 0.05 * u * (1 - ss(pr(t, 0.8, 1.1))), armR: t < 1.0 ? 'push' : 'cup', armL: t < 1.0 ? 'hip' : 'cup', look: away ? -1.4 : 1.2, expr: blink(t, [0.95], 'smile'), seed: 710 });
    person(P, { kind: 'girl', x: 820, y: 1290, s: 2.1, look: away ? -1.3 : -0.6, expr: t > 0.6 ? 'sad' : 'smile', armL: 'cup', armR: 'cup', seed: 300 }); table(1130);
    photoBook(575, 985, 262, -0.03); pen(P2, lerp(400, 560, u), 1112, 0.02 + 0.5 * Math.sin(u * 6.28) * (1 - u), 1.05, 120);
  }, 'cut', [[0.0, 'slide', { dur: 0.75 }], [0.05, 'write', { dur: 0.3 }], [0.8, 'tick', { pan: 0.4 }], [1.5, 'beat']]],
  [2.2, t => { wash('teal'); fx({ vig: 0.45 }); head(['إذًا، اكتب أنت'], { y: 400, size: 146, stroke: 9, t, in: 0.05 }); const up = t > 0.55, br = back(pr(t, 1.2, 1.4));
    const m = person(P, { kind: 'mum', x: 290, y: 1720, s: 2.35, armL: 'hip', armR: 'cup', look: 1.4, expr: blink(t, [0.8], 'smile'), seed: 710 });
    const g = person(P, { kind: 'girl', x: 790, y: 1700, s: 2.8, armL: up ? 'talk' : 'cup', look: up ? -1.2 : 0, expr: up ? 'happy' : 'smile', seed: 300 }); table(1450, K.rose);
    const s = 2.35, [hx, hy] = m.head, e = hy + 2 * s; line(P2.l, [[hx - 28 * s, e - 13 * s], [hx - 6 * s, e - 12 * s]], lo(130, { w: 9, p: 1 }));                 // one brow stays, the other goes up
    line(P2.l, curve([[hx + 4 * s, e - (13 + 5 * br) * s], [hx + 17 * s, e - (14 + 14 * br) * s], [hx + 30 * s, e - (13 + 4 * br) * s]]), lo(135, { w: 24, col: K.peach, p: 1 }));
    line(P2.l, curve([[hx + 5 * s, e - (13 + 5 * br) * s], [hx + 17 * s, e - (14 + 14 * br) * s], [hx + 29 * s, e - (13 + 4 * br) * s]]), lo(131, { w: 9, p: 1 }));
    if (br > 0.5) [[-0.9, 0], [-0.55, 1], [-0.2, 2]].forEach(([a, i]) => line(P2.l, [[hx + Math.cos(a) * 138, hy + Math.sin(a) * 138], [hx + Math.cos(a) * 176, hy + Math.sin(a) * 176]], lo(132 + i, { w: 9, col: K.sun, p: 1 })));
    if (up) pen(P2, g.hands.L[0] - 34, g.hands.L[1] - 112, 1.28 + 0.1 * Math.sin(on2(t) * 9), 1.25, 120); else pen(P2, 520, 1430, 0, 1.25, 120);
  }, 'turn', [[0.05, 'write', { dur: 0.35 }], [0.55, 'pop', { pan: 0.4 }], [1.2, 'pop', { hi: 1, pan: -0.4 }]]],
  [5.0, t => { wash('plum'); fx({ vig: 0.45 }); head(['اسألها،'], { y: 352, size: 116, stroke: 7, t, in: 0.05 }); head(['واكتب ما تحكيه'], { y: 486, size: 124, stroke: 7, t, in: 0.4, seed: 33 });
    const k = back(pr(t, 2.15, 2.55)), told = t > 2.15; bubble(P, 560, 800, 850, 'ما كانت لعبتكِ المفضّلة؟', back(pr(t, 0.6, 0.85)) * (1 - ss(pr(t, 2.0, 2.15))), 230, { d: 1, size: 78, h: 190 });
    if (k > 0.05) { [[405, 1045, 21], [350, 1082, 13]].forEach(([x, y, r], i) => part(P, handCircle(x, y, r * k, 240 + i, 0, 16), fo(K.white, 242 + i, { p: 1, gap: 5, w: 7 }), lo(244 + i, { w: 5 })));
      window_(P, cloud(k), '#a9cfe6', () => { const q = on2(t), x = lerp(300, 470, ss(pr(q, 2.4, 6.4))), j = 16 * Math.abs(Math.sin(q * 7)); part(P, handCircle(205, 690, 46, 250, 0, 24), fo(K.sun, 251, { p: 1 }), lo(252, { w: 5 }));
        part(P, smooth([[40, 930], [330, 895], [620, 935], [1040, 890], [1060, 1100], [30, 1100]], 6), fo(K.leaf, 253, { p: 1 }), lo(254, { w: 6 }));
        if (t > 4.2) person(P, { kind: 'boy', x: x - 225 + 60 * ss(pr(q, 4.2, 5.2)), y: 985 - 14 * Math.abs(Math.sin(q * 7 + 1)), s: 1.02, run: Math.floor(q * 6) % 2, armR: 'up', expr: 'laugh', seed: 400 });
        const c = person(P, { ...LITTLE, x, y: 985 - j, s: 1.2, run: Math.floor(q * 6) % 2, armR: 'up', expr: 'laugh' }); kite(P, 790 + 30 * Math.sin(q * 2.2), 690 + 26 * Math.sin(q * 3.1), 1.15, c.hands.R[0], c.hands.R[1], 260); }, 246); }
    const sw = Math.floor(t * 3) % 2; person(P, { kind: 'mum', x: 255, y: 1770, s: 1.7, armR: told ? (sw ? 'talk' : 'wave') : 'cup', armL: told ? (sw ? 'down' : 'talk') : 'cup', look: told ? 0.8 : 1.2, expr: told ? (Math.floor(t * 4) % 2 ? 'talk' : 'happy') : blink(t, [1.2], 'smile'), seed: 710 });
    person(P, { kind: 'girl', x: 800, y: 1770, s: 2.1, armL: 'cup', armR: 'cup', look: told ? (Math.floor(t * 1.3) % 3 ? -0.4 : -1.4) : -1.3, expr: told ? 'smile' : t > 0.6 ? 'talk' : 'smile', seed: 300 }); table(1590, K.teal);
    [-1, 1].forEach((d, i) => part(P, [[800, 1500], [800 + d * 150, 1478], [800 + d * 158, 1596], [800, 1612]], fo(K.blush, 270 + i, { p: 1, ang: d * 0.4 }), lo(272 + i, { w: 7 })));      // the book from behind, open toward her
    const f = told ? 1 : 0; pen(P2, 830 + f * 46 * Math.sin(on2(t) * 17), 1492 + f * 7 * Math.sin(on2(t) * 29), -0.42, 0.95, 120);
    if (told) { for (let i = 0; i < 3; i++) { const u = (t * 1.5 + i / 3) % 1, x = 560 + 36 * i; line(P2.l, curve([[x, 1490 - 90 * u], [x + 14, 1476 - 90 * u], [x + 24, 1494 - 90 * u], [x + 38, 1478 - 90 * u]]), lo(280 + i, { w: 6, col: K.white, p: 1 - u })); } const u = (t * 0.8) % 1; tear(P2, 925 + 26 * u, 1300 + 60 * u * u, 1.2 * (1 - u * 0.5), 290); }
  }, 'turn', [[0.05, 'write', { dur: 0.25 }], [0.4, 'write', { dur: 0.35 }], [0.6, 'pop', { pan: 0.4 }], [2.2, 'pop', { pan: -0.2 }], ...[2.5, 3.2, 3.9, 4.6, 5.3, 6.0].map(a => [a, 'scribble', { dur: 0.55, pan: 0.4 }]), [3.0, 'bounce', { pan: -0.3 }], [4.2, 'pop', { hi: 1, pan: -0.4 }], [5.0, 'bounce', { pan: -0.3 }]]],
  [12.0, t => { wash('earth'); fx({ vig: 0.45 }); floor('#6b4a3c', 1540, 47, 0.6); head(['وحتّى سطرٌ واحد'], { y: 336, size: 122, stroke: 7, t, in: 0 }); head(['يكفي'], { y: 484, size: 156, stroke: 9, t, in: 0.25, seed: 34 });
    part(P, [[95, 615], [985, 603], [990, 782], [90, 796]], fo(K.white, 300, { p: 1, gap: 7, w: 12 }), lo(301, { w: 8 })); line(P.l, [[150, 752], [930, 744]], lo(302, { w: 4, col: K.lilac, p: 0.7 }));
    const u = pr(t, 0.45, 1.35), tip = words(TOP, ['كنتُ أغشّ في اللعب!'], [690], { right: 925, size: 92, weight: 500, col: '#33506e', stroke: 1.5, reveal: u, seed: 304 }); if (tip && t < 1.5) pen(P2, tip[0] - 2, 716 + 9 * Math.sin(on2(t) * 23), -0.95, 1.1, 120);
    const ha = t > 1.4, j = ha ? 12 * Math.abs(Math.sin(on2(t) * 9)) : 0; person(P, { kind: 'mum', x: 310, y: 1600 - j, s: 1.85, armR: ha ? 'reach' : 'cup', armL: ha ? 'hip' : 'cup', look: 1, expr: ha ? 'laugh' : 'smile', r: ha ? -0.03 : 0, seed: 710 });
    person(P, { kind: 'girl', x: 770, y: 1605 - (ha ? 12 - j : 0), s: 2.15, armL: ha ? 'cup' : 'down', armR: ha ? 'cup' : 'down', look: -0.8, expr: ha ? 'laugh' : 'smile', r: ha ? 0.04 : 0, seed: 300 });
  }, 'turn', [[0, 'write', { dur: 0.3 }], [0.45, 'pencil', { dur: 0.9 }], [1.4, 'pop'], [1.55, 'bounce'], [1.9, 'bounce'], [2.25, 'bounce']]],
  [15.0, buy('rose'), 'turn', buyEv],
] };
