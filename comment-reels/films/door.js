// «أكرهكِ!»: a slammed door, a mother who waits behind it, and breakfast all the same
import { K, BG, P, P2, wash, lamp, floor, head, person, part, line, plate, steam, clock, heart, rect, lo, fo, blink, pr, ss, back, on2, hash, ask, askEv, fx } from '../kit.js';
import { bubble, door } from '../props.js';
export default { dur: 19.2, amb: { clock: [6.3, 9.4], birds: [9.6, 13.4] }, scenes: [
  [0, t => { wash('blood'); fx({ vig: 0.8 }); floor('#5e2030', 1330, 44, 0.6); const yell = t > 0.3 && t < 1.9, j = yell ? 9 * (hash(Math.floor(t * 12)) - 0.5) : 0;
    head(['قلتَ لها يومًا:'], { y: 330, size: 104, stroke: 6 }); head(['«أكرهكِ!»'], { y: 495 + j, cx: 540 + j, size: 172, stroke: 10, t, in: 0.25, seed: 31 });
    person(P, { kind: 'boy', x: 300 + j, y: 1390, s: 2.7, armL: yell ? 'up' : 'hip', armR: yell ? 'reach' : 'hip', look: 1, expr: yell ? 'call' : 'sad', seed: 400 });
    person(P, { kind: 'mum', x: 800, y: 1400, s: 1.95, armL: 'cup', armR: 'cup', look: -1, expr: t < 0.35 ? 'smile' : 'sad', r: 0.03 * ss(pr(t, 0.3, 0.6)), seed: 710 });
  }, 'cut', [[0.02, 'write', { dur: 0.25 }], [0.27, 'doom'], [0.3, 'thump'], [1.3, 'beat'], [2.0, 'beat']]],
  [2.7, t => { wash('night'); fx({ vig: 0.6 }); lamp(420, 1000, 0.46, 0.7); floor('#3f3a5e', 1400, 45, 0.6); head(['وصفقتَ الباب'], { y: 430, size: 146, stroke: 9, t, in: 0.05 });
    const k = 1 - pr(t, 0, 0.1), sh = t > 0.1 && t < 0.4 ? 10 * (hash(Math.floor(t * 24)) - 0.5) : 0; door(BG, 600 + sh + 90 * k, 660, 940 + sh, 1420, 60);
    person(P, { kind: 'mum', x: 330, y: 1450, s: 1.95, armR: t > 1.3 ? 'reach' : 'down', look: 1.4, expr: blink(t, [1.0, 2.6], 'sad'), seed: 710 });
  }, 'cut', [[0.08, 'thump'], [0.1, 'doom'], [1.5, 'knock', { pan: 0.4 }]]],
  [6.1, t => { wash('deep'); fx({ vig: 0.8 }); lamp(400, 1130, 0.36, 0.85); floor('#2f2c48', 1400, 46, 0.6); head(['فبقيتْ خلفه'], { y: 350, size: 132, stroke: 8, t, in: 0.05 }); head(['طوال الليل'], { y: 500, size: 142, stroke: 8, t, in: 0.6, seed: 33 });
    door(BG, 600, 660, 940, 1420, 60); clock(250, 740, 84, 11 + t * 2.1, 160);
    part(P, rect(250, 1290, 440, 1325), fo(K.brown, 192, { p: 1 }), lo(193)); [268, 402].forEach((x, i) => part(P, rect(x, 1325, x + 20, 1440), fo(K.brown, 194 + i, { p: 1 }), lo(196 + i)));
    const nod = ss(pr(t, 1.6, 2.4)); person(P, { kind: 'mum', x: 345, y: 1445, s: 1.8, lap: true, armL: 'table', armR: 'table', look: 1, expr: nod > 0.4 ? 'sleep' : 'sad', r: 0.09 * nod, seed: 710 });
  }, 'cut', [[0.05, 'write', { dur: 0.3 }], [0.6, 'write', { dur: 0.3 }]]],
  [9.3, t => { wash('rose'); floor('#f2c14e', 1450, 47, 0.6); head(['وفي الصباح'], { y: 345, size: 112, stroke: 7, t, in: 0.1 }); head(['كان فطورك جاهزًا'], { y: 490, size: 124, stroke: 7, t, in: 0.55, seed: 33 });
    const hug = t > 2.1; person(P, { kind: 'mum', x: 300, y: 1330, s: 1.8, armR: t > 0.7 && t < 1.7 ? 'reach' : 'down', look: 1, expr: blink(t, [1.2], hug ? 'happy' : 'smile'), seed: 710 });
    person(P, { kind: 'boy', x: 790, y: 1290, s: 2.1, look: -1, expr: hug ? 'smile' : 'sad', armL: 'table', armR: 'table', seed: 400 });
    part(P, rect(40, 1130, 1040, 1185), fo(K.brown, 100, { p: 1, ang: 0.05 }), lo(101, { w: 8 })); part(P, rect(80, 1185, 1000, 1500), fo(K.teal, 102, { p: 0.9, ang: 1.2 }), lo(103, { w: 8 }));
    const x = 430 + 360 * ss(pr(on2(t), 0.8, 1.4)); plate(P, x, 1116, 1.2, 140, true); steam(x, 1052, t, 155); if (hug) heart(P2, 545, 800 - 20 * ss(pr(t, 2.1, 3)), 1.5 * back(pr(t, 2.1, 2.4)), 170);
  }, 'turn', [[0.1, 'write', { dur: 0.3 }], [0.55, 'write', { dur: 0.35 }], [0.85, 'slide', { dur: 0.55 }], [1.4, 'plate', { pan: 0.4 }], [2.1, 'pop']]],
  [13.4, ask(['ما الكلمة التي', 'ندمتَ أنّك', 'قلتها لأمّك؟'], 'blood'), 'turn', askEv(3)],
] };
