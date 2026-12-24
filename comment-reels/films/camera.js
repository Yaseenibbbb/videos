// «أين أمّك في الصور؟»: she is in none of them, because she took them all
import { K, BG, P, P2, wash, lamp, floor, head, person, part, line, heart, rect, lo, fo, blink, pr, ss, back, on2, lerp, ask, askEv, fx } from '../kit.js';
import { photo, camera, flash, cake, star } from '../props.js';
const G = { kind: 'girl', seed: 300 }, B = { kind: 'boy', seed: 400 }, D = { kind: 'daughter', seed: 600 }, S = { kind: 'son', seed: 800 };
const SHOTS = [
  (x, y, k, r) => photo(P, x, y, 330 * k, 250 * k, r, K.blush, [{ ...G, dy: -10 * k, s: 0.95 * k, expr: 'laugh', armL: 'up', armR: 'up' }], 200, q => cake(P, ...q([[0, 100 * k]])[0], 0.8 * k, 210)),
  (x, y, k, r) => photo(P, x, y, 330 * k, 250 * k, r, K.sky, [{ ...B, dx: -66 * k, dy: 5 * k, s: 0.9 * k, expr: 'happy' }, { ...G, dx: 72 * k, dy: 12 * k, s: 0.85 * k, expr: 'laugh' }], 230),
  (x, y, k, r) => photo(P, x, y, 330 * k, 250 * k, r, K.leaf, [{ ...D, dy: -5 * k, s: 0.95 * k, expr: 'happy', armR: 'wave' }], 260, q => star(P, ...q([[-108 * k, -60 * k]])[0], 34 * k, 270)),
  (x, y, k, r) => photo(P, x, y, 330 * k, 250 * k, r, K.sun, [{ ...S, dx: -80 * k, dy: -15 * k, s: 0.85 * k, expr: 'happy' }, { ...B, dx: 10 * k, dy: 40 * k, s: 0.75 * k, expr: 'smile' }, { ...G, dx: 95 * k, dy: 30 * k, s: 0.75 * k, expr: 'laugh' }], 290)];
const AT = [[280, 760, -0.05], [800, 770, 0.04], [285, 1120, 0.04], [795, 1130, -0.05]];
export default { dur: 19, amb: { birds: [3, 6.4] }, scenes: [
  [0, t => { wash('teal'); fx({ vig: 0.6 }); head(['أين أمّك'], { y: 340, size: 136, stroke: 8 }); head(['في الصور؟'], { y: 500, size: 148, stroke: 9, t, in: 0.2, seed: 31 });
    SHOTS.forEach((f, i) => { const s = i ? back(pr(t, 0.35 + i * 0.4, 0.55 + i * 0.4)) : 1; if (s > 0.1) f(AT[i][0], AT[i][1], 1.06 * s, AT[i][2]); });
  }, 'cut', [[0.02, 'write', { dur: 0.25 }], [0.2, 'write', { dur: 0.3 }], ...[1, 2, 3].map(i => [0.35 + i * 0.4, 'paper', { dur: 0.25, pan: i % 2 ? 0.4 : -0.4 }])]],
  [3.0, t => { wash('rose'); floor('#7d9a5a', 1420, 45, 0.7); head(['كانت دائمًا'], { y: 345, size: 118, stroke: 7, t, in: 0.05 }); head(['خلف الكاميرا'], { y: 495, size: 144, stroke: 8, t, in: 0.4, seed: 33 });
    person(P, { kind: 'girl', x: 800, y: 1480, s: 2.3, armL: 'up', armR: 'up', look: -1, expr: 'laugh', seed: 300 });
    const m = person(P, { kind: 'mum', x: 310, y: 1490, s: 2.05, armL: 'call', armR: 'call', expr: 'smile', look: 1, seed: 710 }); camera(P2, m.head[0] + 8, m.head[1] + 14, 1.15, 180);
    [1.3, 2.4].forEach((a, i) => { if (t > a && t < a + 0.2) flash(P2, m.head[0] + 8, m.head[1] + 14, 210, 200 + i * 20); });
  }, 'turn', [[0.05, 'write', { dur: 0.3 }], [0.4, 'write', { dur: 0.35 }], [1.3, 'click', { pan: -0.4 }], [2.4, 'click', { pan: -0.4 }]]],
  [6.4, t => { wash('night'); fx({ vig: 0.8 }); lamp(540, 900, 0.5, 0.65); head(['صوّرتْ كلّ لحظاتك'], { y: 345, size: 112, stroke: 7, t, in: 0.05 }); if (t > 1.9) head(['ولم يصوّرها أحد'], { y: 490, size: 126, stroke: 8, t, in: 1.9, seed: 34 });
    AT.forEach(([x, y, r], i) => { const u = ss(pr(t, 0.15 + i * 0.3, 0.45 + i * 0.3)), away = ss(pr(t, 1.8, 2.3)); if (u > 0.02) SHOTS[i](lerp(540, x, u) + (x < 540 ? -60 : 60) * away, y - 20 + (y < 900 ? -70 : 130) * away * 0.6, 1.1 * u * (1 - 0.22 * away), r); });
    const e = back(pr(t, 2.0, 2.35)); if (e > 0.1) photo(P2, 540, 935, 360 * e, 400 * e, 0.02 * Math.sin(on2(t) * 2), '#8b8198', [], 320);
  }, 'turn', [[0.05, 'write', { dur: 0.35 }], ...[0, 1, 2, 3].map(i => [0.15 + i * 0.3, 'paper', { dur: 0.25, pan: i % 2 ? 0.4 : -0.4 }]), [1.9, 'doom'], [2.05, 'paper', { dur: 0.3 }], [3.1, 'beat']]],
  [10.6, t => { wash('earth'); lamp(540, 900, 0.6, 0.4); head(['صوّرها اليوم'], { y: 420, size: 148, stroke: 9, t, in: 0.05 }); const shot = t > 0.85;
    photo(P, 540, 960, 620, 640, -0.02, shot ? K.sun : '#8b8198', shot ? [{ kind: 'mum', seed: 710, dx: -110, dy: -60, s: 1.75, expr: 'happy' }, { ...G, dx: 140, dy: 70, s: 1.75, expr: 'laugh' }] : [], 340);
    if (t > 0.75 && t < 0.95) flash(P2, 540, 900, 420, 360); if (t > 1.3) heart(P2, 850, 640, 1.5 * back(pr(t, 1.3, 1.6)), 380);
  }, 'cut', [[0.05, 'write', { dur: 0.3 }], [0.75, 'click'], [1.3, 'pop']]],
  [13.2, ask(['كم صورةً', 'عندك مع أمّك؟'], 'teal'), 'turn', askEv(2)],
] };
