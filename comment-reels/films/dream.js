// «أمّك أخفت عنك حلمًا»: what she wanted, the drawer it went into, and who it turned into
import { K, BG, P, P2, wash, lamp, floor, head, person, part, line, smooth, handCircle, ellipse, rect, rr, lo, fo, blink, pr, ss, back, lerp, on2, hash, ask, askEv, fx } from '../kit.js';
import { star, baby } from '../props.js';
const YOUNG = { kind: 'daughter', seed: 640, alt: { dress: K.rose } };
const sky = t => { for (let i = 0; i < 16; i++) line(BG.l, [[60 + 960 * hash(i * 3), 600 + 420 * hash(i * 7)], [66 + 960 * hash(i * 3), 604 + 420 * hash(i * 7)]], lo(400 + i, { w: 9 + 4 * Math.sin(on2(t) * 3 + i), col: K.white, p: 0.8 })); };
const chest = (C, y, open) => { part(C, rr(560, y, 960, y + 340, 16), fo(K.brown, 100, { p: 1 }), lo(101, { w: 8 })); [0, 1].forEach(i => { const o = i ? 0 : open * 46; part(C, rr(590, y + 30 + i * 150 + o, 930, y + 160 + i * 150 + o, 12), fo('#96603f', 103 + i * 3, { p: 1 }), lo(104 + i * 3, { w: 7 })); part(C, handCircle(760, y + 95 + i * 150 + o, 14, 110 + i, 0, 14), fo(K.sun, 112 + i, { p: 1, gap: 4, w: 6 }), lo(114 + i, { w: 5 })); }); };
const THINGS = [
  t => { const x = 780 + 20 * Math.sin(on2(t) * 2), y = 800; part(P, [[x - 120, y - 10], [x + 130, y - 90], [x + 30, y + 80], [x - 6, y + 22]], fo(K.white, 200, { p: 1, gap: 7, w: 10 }), lo(201)); line(P.l, [[x + 130, y - 90], [x - 6, y + 22], [x - 30, y + 78], [x - 50, y + 6]], lo(202)); [0, 1, 2].forEach(i => line(P.l, [[x - 150 - i * 36, y + 40 + i * 16], [x - 170 - i * 36, y + 48 + i * 16]], lo(203 + i, { col: K.white, w: 6 }))); },
  () => { part(P, rect(650, 680, 940, 910), fo(K.white, 210, { p: 1, gap: 7, w: 10 }), lo(211, { w: 9, col: K.brown })); part(P, handCircle(730, 760, 34, 212, 0, 20), fo(K.sun, 213, { p: 1 }), null); part(P, smooth([[660, 900], [740, 820], [800, 860], [860, 800], [930, 900]], 5), fo(K.leaf, 214, { p: 1 }), null); line(P.l, [[690, 1050], [740, 915]], lo(215, { w: 12, col: K.brown })); line(P.l, [[900, 1050], [850, 915]], lo(216, { w: 12, col: K.brown })); },
  () => { part(P, smooth([[790, 890], [640, 850], [620, 700], [790, 740]], 3), fo(K.white, 220, { p: 1, gap: 7, w: 10 }), lo(221)); part(P, smooth([[790, 890], [940, 850], [960, 700], [790, 740]], 3), fo(K.white, 222, { p: 1, gap: 7, w: 10 }), lo(223)); [0, 1, 2].forEach(i => { line(P.l, [[660, 750 + i * 32], [760, 775 + i * 32]], lo(224 + i, { w: 5, col: K.lilac })); line(P.l, [[820, 775 + i * 32], [920, 750 + i * 32]], lo(228 + i, { w: 5, col: K.lilac })); }); }];
export default { dur: 20, amb: { }, scenes: [
  [0, t => { wash('plum'); fx({ vig: 0.7 }); lamp(620, 900, 0.5, 0.6); head(['أمّك أخفت عنك'], { y: 340, size: 128, stroke: 8 }); head(['حلمًا'], { y: 505, size: 176, stroke: 10, t, in: 0.2, seed: 31 });
    const p = person(P, { ...YOUNG, x: 470, y: 1590, s: 2.3, armR: 'up', look: 1, expr: blink(t, [0.9], t > 1.5 ? 'sad' : 'smile') }); star(P2, p.hands.R[0] + 40, p.hands.R[1] - 45, 92 + 6 * Math.sin(on2(t) * 6), 180, K.sun, 0.12 * Math.sin(on2(t) * 3));
  }, 'cut', [[0.02, 'write', { dur: 0.3 }], [0.2, 'doom'], [0.5, 'tick'], [1.5, 'beat']]],
  [2.8, t => { wash('night'); fx({ vig: 0.5 }); sky(t); floor('#3f3a5e', 1450, 45, 0.6); const i = t < 1.15 ? 0 : t < 2.2 ? 1 : 2;
    head(['ربّما أرادت أن'], { y: 345, size: 108, stroke: 6, t, in: 0.05 }); head([['تسافر', 'ترسم', 'تكتب'][i]], { y: 500, size: 170, stroke: 10, t: t - [0.15, 1.15, 2.2][i], in: 0, seed: 33 + i });
    person(P, { ...YOUNG, x: 330, y: 1510, s: 2.0, armR: 'talk', look: 1.2, expr: blink(t, [1.7], i === 2 ? 'happy' : 'smile') }); if (t > 0.2) THINGS[i](t); star(P, 520, 1290, 0, 1);
  }, 'turn', [[0.05, 'write', { dur: 0.3 }], [0.2, 'pop'], [1.15, 'pop'], [1.5, 'brush', { dur: 0.4, pan: 0.4 }], [2.2, 'pop'], [2.5, 'pencil', { dur: 0.4, pan: 0.4 }]]],
  [6.6, t => { wash('deep'); fx({ vig: 0.7 }); lamp(470, 1000, 0.48, 0.7); floor('#2f2c48', 1450, 46, 0.6); head(['ثمّ جئتَ أنت'], { y: 350, size: 138, stroke: 8, t, in: 0.05 }); if (t > 1.7) head(['فخبّأت حلمها'], { y: 505, size: 132, stroke: 8, t, in: 1.7, seed: 34 });
    const o = ss(pr(t, 1.6, 1.9)) * (1 - ss(pr(t, 2.7, 2.9))), u = ss(pr(on2(t), 1.9, 2.6)); chest(BG, 1110, o);
    if (t < 2.62) star(P2, lerp(760, 760, u), lerp(940 + 8 * Math.sin(on2(t) * 3), 1150, u), lerp(84, 34, u), 180);
    person(P, { kind: 'mum', x: 310, y: 1510, s: 2.05, armL: 'cup', armR: 'cup', look: t > 1.6 && t < 2.9 ? 1.4 : 0, expr: t > 1.6 && t < 2.9 ? 'sad' : blink(t, [0.9], 'smile'), seed: 710 }); baby(P2, 312, 1085, 1.35, 240);
  }, 'turn', [[0.05, 'write', { dur: 0.3 }], [1.6, 'slide', { dur: 0.3, pan: 0.4 }], [1.7, 'write', { dur: 0.3 }], [2.8, 'thump', { pan: 0.4 }], [3.3, 'beat']]],
  [10.7, t => { wash('rose'); fx({ vig: 0.4 }); floor('#f2c14e', 1450, 47, 0.6); head(['وصرتَ أنت'], { y: 345, size: 124, stroke: 7, t, in: 0.05 }); head(['حلمها'], { y: 505, size: 172, stroke: 10, t, in: 0.5, seed: 36 });
    person(P, { kind: 'mum', x: 330, y: 1500, s: 2.0, armR: 'reach', look: 1, expr: t > 0.9 ? 'happy' : 'smile', seed: 710 }); const j = 26 * Math.abs(Math.sin(on2(t) * 5)); const g = person(P, { kind: 'girl', x: 750, y: 1500 - j, s: 2.35, armL: 'up', armR: 'up', expr: 'laugh', seed: 300 });
    star(P2, 750, 1500 - j - 296, 58 * back(pr(t, 0.5, 0.8)), 180, K.white); for (let i = 0; i < 6; i++) { const a = i * 1.047 + on2(t) * 0.8; if (t > 0.8) star(BG, 750 + 285 * Math.cos(a), 960 + 270 * Math.sin(a), 36, 260 + i * 2); }
  }, 'turn', [[0.05, 'write', { dur: 0.3 }], [0.5, 'pop'], [0.8, 'pop', { hi: 1 }], [1.3, 'bounce'], [1.9, 'bounce'], [2.5, 'bounce']]],
  [14.2, ask(['ماذا كانت أمّك', 'تحلم أن تكون؟'], 'plum', { size: 124 }), 'turn', askEv(2)],
] };
