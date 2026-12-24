// «كم زيارةً بقيت لكما؟»: two visits a year for twenty years is forty. Then they go out, one by one
import { K, BG, P, P2, TOP, wash, lamp, floor, head, words, person, part, line, fill, heart, rect, rr, smooth, handCircle, lo, fo, blink, pr, ss, eo, back, lerp, hash, on2, ask, askEv, fx } from '../kit.js';
const COL = 8, pos = i => [176 + (i % COL) * 104, 700 + Math.floor(i / COL) * 104];
const gone = i => i < 39 ? 0.55 + 2.55 * (1 - Math.pow(1 - (i + 1) / 39, 0.62)) : 5.05;      // when each visit is used up: slowly, then all at once
const house = t => { fill(BG.f, rect(40, 760, 420, 1240), fo('#6b5a86', 50, { p: 0.95, gap: 9, w: 13 })); part(BG, [[10, 770], [230, 610], [450, 770]], fo(K.rose, 51, { p: 0.95 }), lo(52, { w: 8 })); part(BG, rect(130, 850, 335, 1240), fo(K.sun, 53, { p: 1, gap: 7, w: 12 }), lo(54, { w: 8 })); };
export default { dur: 19, amb: { wind: [0, 19] }, scenes: [
  [0, t => { wash('night'); fx({ vig: 0.7 }); lamp(300, 1020, 0.42, 0.8); floor('#453f63', 1240, 44, 0.6);
    head(['كم زيارةً بقيت'], { y: 350, size: 128, stroke: 8 }); head(['لكما معًا؟'], { y: 505, size: 138, stroke: 8, t, in: 0.2, seed: 31 });
    house(t); person(P, { kind: 'oldmum', x: 232, y: 1255, s: 1.12, armR: Math.floor(t * 4) % 2 ? 'wave' : 'talk', look: 1, expr: blink(t, [1.2], t > 1.6 ? 'sad' : 'smile'), seed: 700 });
    const x = 610 + 95 * on2(t), step = Math.abs(Math.sin(on2(t) * 6)); person(P, { kind: 'daughter', x, y: 1330 - 10 * step, s: 1.5, look: 1, expr: 'sad', armR: 'down', run: step > 0.5, seed: 600 });
    part(P, rr(x + 50, 1200 - 10 * step, x + 175, 1318 - 10 * step, 14), fo(K.orange, 60, { p: 1 }), lo(61, { w: 7 })); line(P.l, [[x + 85, 1200 - 10 * step], [x + 88, 1172 - 10 * step], [x + 138, 1172 - 10 * step], [x + 140, 1200 - 10 * step]], lo(62, { w: 8 }));
  }, 'cut', [[0.02, 'write', { dur: 0.45 }], [0.2, 'write', { dur: 0.3 }], [0.5, 'step'], [1.02, 'step'], [1.54, 'step'], [2.06, 'step'], [2.55, 'step']]],
  [3.0, t => { wash('night'); fx({ vig: 0.5 }); floor('#3a3757', 1660, 46, 0.6);
    head(['إن زرتها'], { y: 330, size: 108, stroke: 6, t, in: 0 }); head(['مرّتين كلّ سنة'], { y: 460, size: 122, stroke: 7, t, in: 0.25, seed: 32 });
    if (t > 1.45) head(['لعشرين سنةً قادمة'], { y: 590, size: 104, stroke: 6, t, in: 1.45, seed: 34 });
    person(P, { kind: 'daughter', x: 440, y: 1690, s: 1.2, armR: 'reach', look: 1, expr: blink(t, [1.0], 'smile'), seed: 600 }); if (true) person(P, { kind: 'oldmum', x: 655, y: 1690, s: 1.2, armL: 'reach', look: -1, expr: blink(t, [2.2], 'happy'), seed: 700 });
    for (let i = 0; i < 40; i++) { const [x, y] = pos(i), a = 1.9 + i * 0.032; heart(P, x, y + 30, 1.12 * back(pr(t, a, a + 0.2)), 300 + i * 3, i % 2 ? K.rose : K.blush); }
  }, 'turn', [[0, 'write', { dur: 0.3 }], [0.25, 'write', { dur: 0.35 }], [1.45, 'write', { dur: 0.4 }], ...Array.from({ length: 20 }, (_, i) => [1.92 + i * 0.064, 'tick', { pan: (i % 4 - 1.5) * 0.3 }])]],
  [7.2, t => { floor('#2b2940', 1660, 46, 0.6); wash('deep'); fx({ vig: 0.7 }); const last = t > 3.35, out = pr(t, 5.05, 5.25);
    person(P, { kind: 'daughter', x: 440, y: 1690, s: 1.2, armR: 'reach', look: 1, expr: out > 0 ? 'cry' : last ? 'sad' : 'smile', seed: 600 }); if (out <= 0) person(P, { kind: 'oldmum', x: 655, y: 1690, s: 1.2, armL: 'reach', look: -1, expr: last ? 'sad' : 'smile', seed: 700 });
    if (!last) { head(['أربعون زيارةً'], { y: 370, size: 138, stroke: 8, t, in: 0, seed: 35 }); head(['فقط.'], { y: 525, size: 150, stroke: 9, t, in: 0.45, seed: 38 }); }
    else { head(['ولن يخبرك أحد'], { y: 370, size: 116, stroke: 7, t, in: 3.35, seed: 36 }); head(['أنّها الأخيرة'], { y: 515, size: 134, stroke: 8, t, in: 3.75, seed: 37 }); }
    for (let i = 0; i < 40; i++) {
      const [x0, y0] = pos(i), y = y0 + 30, u = pr(on2(t), gone(i), gone(i) + 0.22);
      if (i === 39) { const m = ss(pr(t, 3.25, 3.75)), b = 1 + 0.08 * Math.max(0, Math.sin((t - 3.4) * 7)); if (out < 1) heart(P, lerp(x0, 540, m), lerp(y, 900, m), lerp(1.12, 4.2, m) * b * (1 - out), 420, K.rose, m > 0.3 ? { gap: 9, w: 13 } : {}); continue; }
      if (u < 1) heart(P, x0, y, 1.12 * (1 - 0.35 * u), 300 + i * 3, u > 0 ? '#6d6480' : i % 2 ? K.rose : K.blush);
      else if (!last) line(P.l, [[x0 - 20, y - 14], [x0 + 20, y + 18]], lo(500 + i, { w: 8, col: '#8d84a3', p: 1 }));
    }
    if (last) lamp(500, lerp(1150, 1480, ss(out)), lerp(0.5, 0.2, ss(out)), 0.45 + 0.4 * out);
  }, 'cut', [[0, 'doom'], [0.45, 'write', { dur: 0.2 }], ...Array.from({ length: 39 }, (_, i) => [gone(i), 'out', { pan: (i % 8 - 3.5) * 0.2 }]), [3.4, 'beat'], [3.95, 'beat'], [4.5, 'beat'], [5.05, 'doom']]],
  [13.2, ask(['كم مرّةً', 'ترى أمّك', 'في السنة؟'], 'night'), 'turn', askEv(3)],
] };
