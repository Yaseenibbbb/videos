// «أمّك كذبت عليك»: three lies a mother tells, each contradicted by the picture
import { K, BG, P, P2, wash, lamp, floor, head, person, part, line, fill, plate, steam, clock, tear, rect, rr, smooth, handCircle, ellipse, lo, fo, blink, pr, ss, lerp, on2, ask, askEv, fx, words, WAX } from '../kit.js';
const said = (q, t, o = {}) => { head(['قالت:'], { y: 320, size: 80, stroke: 4, col: K.blush }); head([q], { y: 455, size: 136, stroke: 8, t, in: 0.3, seed: 33, ...o }); };
export default { dur: 20, amb: { clock: [6.6, 10.4] }, scenes: [
  [0, t => { wash('blood'); fx({ vig: 0.9 });
    head(['أمّك'], { y: 330, size: 150, stroke: 9 }); head(['كذبت عليك'], { y: 505, size: 158, stroke: 9, t, in: 0.15, seed: 31 });
    const guilty = t > 1.55; person(P, { kind: 'oldmum', x: 540, y: 2375 + 5 * Math.sin(on2(t) * 4), s: 4.0, look: t < 1.15 ? 0 : t < 1.6 ? -1.5 : 1.5, expr: guilty ? 'sad' : blink(t, [0.7], 'smile'), seed: 700, r: guilty ? 0.02 : 0 });
  }, 'cut', [[0.02, 'write', { dur: 0.3 }], [0.2, 'doom'], [1.15, 'tick'], [1.6, 'tick']]],
  [2.6, t => { wash('earth'); floor('#6b4a3c', 1400, 47, 0.6); lamp(540, 960, 0.46, 0.75); said('«لستُ جائعة»', t);
    const g = ss(pr(on2(t), 1.1, 1.8)), eat = t > 1.9;
    person(P, { kind: 'mum', x: 285, y: 1330, s: 1.75, armR: t > 0.9 && t < 2 ? 'reach' : 'down', look: 1, expr: t > 2.7 ? 'sad' : 'smile', seed: 710 });
    person(P, { kind: 'girl', x: 800, y: 1290, s: 2.0, look: -1, expr: eat ? 'laugh' : t > 1.1 ? 'smile' : 'sad', armL: eat ? 'cup' : 'down', armR: eat ? 'cup' : 'down', seed: 300 });
    part(P, rect(40, 1130, 1040, 1185), fo(K.brown, 100, { p: 1, ang: 0.05 }), lo(101, { w: 8 })); part(P, rect(80, 1185, 1000, 1470), fo(K.rose, 102, { p: 0.85, ang: 1.2 }), lo(103, { w: 8 }));
    plate(P, 300, 1118, 1.15, 110, false); if (!eat) plate(P, 790, 1118, 1.15, 125, false);
    const x = lerp(300, 790, g), y = 1112 - 10 * Math.sin(g * Math.PI); plate(P, x, y, 1.15, 140, true); steam(x, y - 60, t, 155);
  }, 'turn', [[0.3, 'write', { dur: 0.35 }], [1.1, 'slide', { dur: 0.7 }], [1.8, 'plate', { pan: 0.4 }], [2.3, 'spoon', { pan: 0.4 }], [2.75, 'spoon', { pan: 0.4 }], [3.1, 'spoon', { pan: 0.4 }]]],
  [6.4, t => { wash('night'); lamp(330, 960, 0.30, 0.9); floor('#4a4468', 1290, 44, 0.6); said('«لستُ متعبة»', t);
    clock(850, 700, 84, 1 + t * 0.62, 160);
    part(BG, rr(935, 880, 985, 1290, 14), fo(K.brown, 180, { p: 1 }), lo(181)); 
    part(P, rr(400, 1165, 990, 1235, 20), fo(K.brown, 182, { p: 1 }), lo(183)); [[430, 1235], [930, 1235]].forEach(([x, y], i) => part(P, rect(x, y, x + 30, y + 70), fo(K.brown, 184 + i, { p: 1 }), lo(186 + i)));
    part(P, rr(405, 1085, 600, 1170, 34), fo(K.white, 188, { p: 1 }), lo(189));
    person(P, { kind: 'boy', x: 850, y: 1108, s: 1.75, r: -Math.PI / 2, expr: 'sleep', seed: 400 });
    part(P, smooth([[590, 1040], [640, 1010 - 5 * Math.sin(on2(t) * 2.4)], [820, 1040], [960, 1080], [985, 1170], [590, 1178]], 5), fo(K.lilac, 190, { p: 0.95, ang: 0.3 }), lo(191, { w: 8 }));
    const nod = t % 1.5 > 0.95 ? ss(pr(t % 1.5, 0.95, 1.4)) : 0;
    part(P, rr(150, 1190, 330, 1230, 12), fo(K.brown, 192, { p: 1 }), lo(193)); [165, 300].forEach((x, i) => part(P, rect(x, 1230, x + 18, 1320), fo(K.brown, 194 + i, { p: 1 }), lo(196 + i)));
    person(P, { kind: 'mum', x: 240, y: 1320, s: 1.6, lap: true, armR: 'reach', armL: 'table', look: 1, expr: nod > 0.3 ? 'sleep' : 'sad', r: 0.03 + 0.07 * nod, seed: 710 });
  }, 'turn', [[0.3, 'write', { dur: 0.35 }]]],
  [10.2, t => { wash('deep'); said('«أنا بخير»', t); lamp(740, 980, 0.36, 0.8);
    fill(BG.f, rect(565, 640, 1110, 1310), fo(K.sun, 200, { p: 0.7, gap: 12, w: 15, over: 0 })); floor('#3b3652', 1310, 45, 0.6);
    person(P, { kind: 'girl', x: 815, y: 1370, s: 2.0, armL: Math.floor(t * 3) % 4 === 0 ? 'reach' : 'call', look: -1.4, expr: t > 1.4 ? 'talk' : 'sad', seed: 300 });
    const m = person(P, { kind: 'mum', x: 330, y: 1385, s: 1.85, armL: 'table', armR: 'table', expr: 'cry', r: 0.045 + 0.012 * Math.sin(on2(t) * 9), seed: 710 });
    [[-1, 0.3], [1, 0.8], [-1, 1.35], [1, 1.85], [-1, 2.4], [1, 2.9]].forEach(([k, a], i) => { const u = pr(on2(t), a, a + 0.85); if (u > 0 && u < 1) tear(P2, m.head[0] + k * m.R * 0.42 - 4, m.head[1] + 34 + 330 * u * u, 1.25, 210 + i * 3); });
    part(P, rect(512, 620, 572, 1395), fo(K.brown, 204, { p: 1, ang: 1.4 }), lo(205, { w: 9 })); part(P, handCircle(590, 1040, 18, 206, 0, 16), fo(K.sun, 207, { p: 1, gap: 4, w: 6 }), lo(208, { w: 5 }));
  }, 'turn', [[0.3, 'write', { dur: 0.35 }], [0.75, 'knock', { pan: 0.4 }], [1.15, 'drop', { pan: -0.4 }], [1.65, 'drop', { pan: -0.4 }], [2.2, 'drop', { pan: -0.4 }], [2.35, 'knock', { pan: 0.4 }], [2.7, 'drop', { pan: -0.4 }], [3.25, 'drop', { pan: -0.4 }]]],
  [14.4, ask(['ما الكذبة التي', 'كانت أمّك', 'تقولها لك؟'], 'blood'), 'turn', askEv(3)],
] };
