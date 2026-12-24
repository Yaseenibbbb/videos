// «أمّي! أمّي!»: everybody asks her for something; nobody asks how she is
import { K, BG, P, P2, wash, lamp, floor, head, person, part, line, heart, tear, lo, fo, blink, pr, ss, back, on2, hash, ask, askEv, fx } from '../kit.js';
import { bubble } from '../props.js';
const Q = [[210, 640, 330, 'أين قميصي؟', 1], [870, 660, 320, 'ما الغداء؟', -1], [190, 830, 300, 'أنا جائع!', 1], [885, 850, 330, 'أين شاحني؟', -1], [200, 1025, 330, 'أمّي! أمّي!', 1], [880, 1040, 330, 'من أخذ هذا؟', -1], [230, 1210, 390, 'أين المفاتيح؟', 1], [850, 1225, 390, 'متى نخرج؟', -1], [540, 1385, 400, 'أمّي! أمّي!', 0], [250, 1510, 380, 'لا أجده!', 0], [830, 1530, 400, 'هل كويتِه؟', 0]];
const at = i => i < 2 ? -1 : 0.25 + 3.0 * (1 - Math.pow(1 - (i - 1) / 9, 1.7));
export default { dur: 19, amb: { clock: [4.3, 7.8] }, scenes: [
  [0, t => { wash('blood'); fx({ vig: 0.7 }); const j = 10 * pr(t, 1, 3.6) * (hash(Math.floor(t * 12)) - 0.5); head(['الكلّ يسأل أمّك'], { y: 380, size: 142, stroke: 8 });
    person(P, { kind: 'mum', x: 540 + j, y: 1790, s: 2.7, look: Math.floor(t * 2.6) % 2 ? 1.5 : -1.5, expr: t < 1.4 ? 'smile' : t < 2.9 ? 'sad' : 'sleep', armL: t > 1.4 ? 'table' : 'talk', armR: t > 1.4 ? 'table' : 'talk', seed: 710 });
    Q.forEach(([x, y, w, s, d], i) => bubble(P, x, y, w, s, back(pr(t, at(i), at(i) + 0.18)), 200 + i * 6, { d, size: 58, h: 118, col: i % 3 === 1 ? K.sun : i % 3 === 2 ? K.blush : K.white }));
  }, 'cut', [[0.02, 'pop', { pan: -0.5 }], [0.1, 'pop', { pan: 0.5 }], ...Q.slice(2).map((q, i) => [at(i + 2), 'pop', { pan: (q[0] - 540) / 700, hi: i % 2 }])]],
  [4.1, t => { wash('deep'); fx({ vig: 0.9 }); lamp(540, 1080, 0.34, 0.85); floor('#2f2c48', 1450, 46, 0.6); head(['ولا أحد يسألها:'], { y: 345, size: 122, stroke: 7, t, in: 0.35 }); if (t > 1.5) head(['«كيف حالكِ أنتِ؟»'], { y: 500, size: 124, stroke: 7, t, in: 1.5, seed: 33, col: K.sun });
    person(P, { kind: 'mum', x: 540, y: 1510, s: 2.05, armL: 'table', armR: 'table', look: t > 0.8 && t < 1.4 ? -1.4 : t < 2.4 && t > 1.4 ? 1.4 : 0, expr: blink(t, [2.4], 'sad'), seed: 710 });
  }, 'cut', [[0, 'doom'], [0.35, 'write', { dur: 0.35 }], [1.5, 'write', { dur: 0.45 }], [2.7, 'beat']]],
  [8.2, t => { wash('earth'); lamp(540, 1050, 0.55, 0.55); floor('#6b4a3c', 1450, 47, 0.6); head(['سؤالٌ واحد'], { y: 345, size: 130, stroke: 8, t, in: 0.05 }); if (t > 2.0) head(['يكفيها'], { y: 500, size: 156, stroke: 9, t, in: 2.0, seed: 35 });
    const joy = t > 2.0; person(P, { kind: 'boy', x: 790, y: 1520, s: 2.1, armL: 'reach', look: -1, expr: t > 0.6 && t < 1.5 ? 'talk' : 'smile', seed: 400 });
    const m = person(P, { kind: 'mum', x: 320, y: 1520, s: 2.0, armR: joy ? 'reach' : 'cup', armL: 'cup', look: 1.2, expr: t < 0.9 ? 'sad' : joy ? 'happy' : 'smile', seed: 710 });
    bubble(P, 760, 840, 460, 'كيف حالكِ أنتِ؟', back(pr(t, 0.6, 0.85)), 280, { d: 1, size: 60, h: 124 });
    if (joy) { const u = pr(on2(t), 2.2, 3.4); if (u > 0 && u < 1) tear(P2, m.head[0] + 34, m.head[1] + 30 + 200 * u * u, 1.2, 290); heart(P2, 545, 1010 - 16 * Math.sin(on2(t) * 3), 1.6 * back(pr(t, 2.1, 2.4)), 296); }
  }, 'turn', [[0.05, 'write', { dur: 0.3 }], [0.6, 'pop', { pan: 0.4 }], [2.0, 'pop'], [2.1, 'write', { dur: 0.25 }], [2.8, 'beat'], [3.4, 'beat']]],
  [13.2, ask(['متى آخر مرّةٍ', 'سألتَ أمّك:', 'كيف حالكِ؟'], 'plum'), 'turn', askEv(3)],
] };
