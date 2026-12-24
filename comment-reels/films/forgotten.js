// «ما اسم والدة جدّتك؟»: a wall of portraits; the oldest has no face left, and one day neither will Mum's
import { K, BG, P, P2, TOP, wash, lamp, head, words, person, part, line, portrait, handCircle, rect, lo, fo, blink, pr, ss, lerp, on2, hash, ask, askEv, fx } from '../kit.js';
const GREY = '#a79aa0', DUST = '#7d7280';
const LOST = { kind: 'oldmum', seed: 760, expr: 'blank', alt: { hairC: DUST, dress: DUST, cardigan: GREY } };
const GRAN = { kind: 'oldmum', seed: 740, alt: { hairC: '#c9bfbd', dress: K.teal, cardigan: K.leaf } };
export default { dur: 19, amb: { wind: [0, 13.6], clock: [8.2, 13.4] }, scenes: [
  [0, t => { wash('teal'); fx({ vig: 0.9 }); lamp(540, 900, 0.36 + 0.02 * Math.sin(on2(t) * 7), 0.75);
    head(['ما اسم'], { y: 325, size: 124, stroke: 7 }); head(['والدة جدّتك؟'], { y: 475, size: 146, stroke: 8, t, in: 0.15, seed: 31 });
    portrait(P, 540, 960, 400, 500, LOST, 300, { r: 0.05 * Math.sin(on2(t) * 2.6) * Math.exp(-t * 0.35), bg: '#b8a89a', frame: K.brown });
    const u = pr(t, 1.1, 1.4); if (u > 0) words(TOP, ['؟'], [1062], { cx: 540, size: 180, col: K.rose, stroke: 11, s: 1 + 0.6 * (1 - ss(u)), a: u, seed: 60 });
  }, 'cut', [[0.02, 'creak'], [0.05, 'write', { dur: 0.3 }], [0.15, 'write', { dur: 0.35 }], [1.2, 'doom'], [1.7, 'creak']]],
  [2.9, t => { wash('teal'); fx({ vig: 0.7 }); lamp(540, 900, 0.62, 0.55);
    if (t < 2.55) { head(['كانت تضحك'], { y: 325, size: 116, stroke: 7, t, in: 0.05 }); head(['وتخاف وتحلم'], { y: 460, size: 122, stroke: 7, t, in: 0.65, seed: 32 }); }
    else { head(['ولم يكتب أحد'], { y: 325, size: 116, stroke: 7, t, in: 2.55, seed: 34 }); head(['عنها سطرًا'], { y: 460, size: 126, stroke: 7, t, in: 2.95, seed: 35 }); }
    const gone = t > 2.6, F = [[790, 735, 'أمّك', { kind: 'oldmum', seed: 700, expr: blink(t, [1.0], 'smile') }], [290, 735, 'جدّتك', { ...GRAN, expr: blink(t, [1.7], 'smile') }], [540, 1130, 'والدتها', gone ? LOST : { ...LOST, expr: t < 0.65 ? 'laugh' : t < 1.25 ? 'sad' : 'happy' }]];
    F.forEach(([x, y, n, who], i) => { portrait(P, x, y, 250, 270, who, 320 + i * 20, { bg: i === 2 ? '#b8a89a' : K.blush, frame: i === 2 ? K.brown : K.sun }); words(TOP, [n], [y + 212], { cx: x, size: 60, stroke: 3, seed: 70 + i, col: i === 2 && gone ? DUST : K.white }); });
  }, 'turn', [[0.05, 'write', { dur: 0.3 }], [0.65, 'write', { dur: 0.35 }], [0.65, 'pop'], [1.25, 'pop', { hi: 1 }], [2.55, 'out'], [2.6, 'doom'], [2.95, 'write', { dur: 0.3 }]]],
  [8.0, t => { wash('deep'); fx({ vig: 0.9 }); const u = pr(on2(t), 1.5, 2.9), cold = u > 0.45; lamp(540, 900, lerp(0.46, 0.26, ss(pr(t, 1.4, 4.2))), 0.85);
    if (t < 2.75) head(['بعد مئة عام'], { y: 420, size: 150, stroke: 9, t, in: 0.05 }); else { head(['من سيعرف'], { y: 320, size: 132, stroke: 8, t, in: 2.75, seed: 33 }); head(['أمّك؟'], { y: 500, size: 160, stroke: 9, t, in: 3.1, seed: 34 }); }
    const who = u >= 0.9 ? LOST : { kind: 'oldmum', seed: 700, expr: u < 0.2 ? blink(t, [0.9], 'smile') : u < 0.9 ? 'sad' : 'blank', alt: cold ? { hairC: DUST, dress: DUST, cardigan: GREY } : {} };
    portrait(P, 540, 960, 400, 500, who, 300, { bg: cold ? '#b8a89a' : K.blush, frame: cold ? K.brown : K.sun, r: 0.012 * Math.sin(on2(t) * 2) });
    for (let i = 0; i < 46; i++) { const a = 1.5 + hash(i) * 1.6, v = pr(on2(t), a, a + 1.6); if (v > 0 && v < 1) part(P2, handCircle(360 + 360 * hash(i * 3) + 60 * Math.sin(v * 5 + i), 760 + 400 * hash(i * 7) - 190 * v, (4 + 6 * hash(i * 5)) * (1 - v * 0.6), 500 + i, 0, 10), fo(i % 3 ? GREY : K.sun, 560 + i, { p: 0.9, gap: 4, w: 5, over: 0 }), null); }   // she turns to dust
  }, 'turn', [[0.05, 'write', { dur: 0.35 }], [1.5, 'dust', { dur: 2.2 }], [2.8, 'doom'], [3.1, 'write', { dur: 0.2 }]]],
  [13.4, ask(['أيّ حكايةٍ', 'تعرفها عن', 'جدّتك؟'], 'teal'), 'turn', askEv(3)],
] };
