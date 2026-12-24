// «كانت تطبخ لخمسة»: one table, one camera; the chairs empty and she still sets five plates
import { K, BG, P, wash, lamp, head, person, part, line, fill, plate, steam, rect, rr, lo, fo, blink, pr, back, ss, on2, floor, clock, ask, askEv, fx } from '../kit.js';
const X = [136, 334, 540, 746, 952];
const WHO = [{ kind: 'daughter', y: 1275, s: 1.36, seed: 600, small: { kind: 'girl', s: 1.42, seed: 300, y: 1175 } }, { kind: 'son', y: 1275, s: 1.36, seed: 800, small: { kind: 'boy', s: 1.42, seed: 400, y: 1175 } }, null, { kind: 'daughter', y: 1275, s: 1.36, seed: 640, alt: { dress: K.orange }, small: { kind: 'girl', s: 1.45, seed: 330, y: 1180, alt: { dress: K.teal, hair: 'long' } } }, { kind: 'son', y: 1275, s: 1.36, seed: 840, alt: { dress: K.sun }, small: { kind: 'boy', s: 1.4, seed: 430, y: 1175, alt: { dress: K.orange } } }];
function room(t, o) {
  X.forEach((x, i) => { if (i !== 2) part(BG, rr(x - 74, 800, x + 74, 1130, 34), fo(K.brown, 20 + i * 3, { p: 0.95, ang: 1.3 }), lo(21 + i * 3, { w: 8 })); if (i !== 2) part(BG, rr(x - 44, 838, x + 44, 960, 20), fo(o.dark || '#4f2f2a', 60 + i * 3, { p: 1 }), lo(61 + i * 3, { w: 5 })); });
  WHO.forEach((w, i) => { if (!w || !o.sit.includes(i)) return; const { small, ...big } = w, q = o.small ? { ...big, alt: undefined, ...small } : big, j = o.lively ? 7 * Math.abs(Math.sin(on2(t) * 5 + i * 1.7)) : 0; person(P, { ...q, x: X[i], y: q.y - j, look: i < 2 ? 1 : -1, armL: 'cup', armR: 'cup', expr: o.lively ? (Math.floor(t * 2.5 + i) % 3 ? 'happy' : 'laugh') : 'smile' }); });
  person(P, { kind: o.old ? 'oldmum' : 'mum', x: 540, y: 1235, s: 1.38, seed: o.old ? 700 : 710, armL: o.armL || 'table', armR: o.armR || 'table', ...o.mum });
  part(P, rect(20, 1080, 1060, 1130), fo(K.brown, 100, { p: 1, ang: 0.05 }), lo(101, { w: 8 })); part(P, rect(50, 1130, 1030, 1460), fo(o.cloth || K.rose, 102, { p: 0.9, ang: 1.2, gap: 10 }), lo(103, { w: 8 }));
}
export default { dur: 18.4, amb: { birds: [0, 3], clock: [5.9, 12.6] }, scenes: [
  [0, t => { wash('rose'); floor('#f2c14e', 1400, 47, 0.65); head(['كانت أمّك'], { y: 350, size: 128, stroke: 8 }); head(['تطبخ لخمسة'], { y: 505, size: 142, stroke: 8, t, in: 0.15, seed: 31 });
    room(t, { small: true, lively: true, sit: [0, 1, 3, 4], mum: { expr: Math.floor(t * 2) % 3 ? 'happy' : 'laugh' } }); X.forEach((x, i) => { plate(P, x, 1072, 1.05, 110 + i * 14, true); if (i % 2 === 0) steam(x, 1015, t, 190 + i * 3); });
  }, 'cut', [[0.02, 'write', { dur: 0.3 }], [0.15, 'write', { dur: 0.35 }], ...[0.3, 0.55, 0.9, 1.15, 1.4, 1.75, 2.0, 2.35, 2.6].map((a, i) => [a, i % 3 ? 'spoon' : 'plate', { pan: (i % 5 - 2) * 0.35 }])]],
  [3.0, t => { wash('plum'); floor('#7d6a9a', 1400, 47, 0.65); fx({ vig: 0.5 }); head(['ثمّ لثلاثة'], { y: 430, size: 156, stroke: 9, t, in: 0.05 });
    room(t, { sit: [0, 3], old: true, mum: { look: t < 1.2 ? -1.2 : 1.4, expr: blink(t, [1.1], 'smile') } }); [0, 2, 3].forEach(i => plate(P, X[i], 1072, 1.05, 110 + i * 14, true));
  }, 'cut', [[0, 'doom'], [0.05, 'write', { dur: 0.35 }], [0.9, 'spoon', { pan: -0.6 }], [1.8, 'spoon', { pan: 0.4 }]]],
  [5.7, t => { wash('night'); floor('#3d3a5c', 1400, 47, 0.65); fx({ vig: 0.8 }); lamp(540, 960, 0.34, 0.8); head(['ثمّ لنفسها'], { y: 430, size: 156, stroke: 9, t, in: 0.05 });
    room(t, { sit: [], old: true, mum: { look: t < 1.4 ? 0 : t < 2.1 ? -1.5 : 1.5, expr: blink(t, [1.35, 2.05], 'sad') } }); plate(P, 540, 1072, 1.05, 138, true);
  }, 'cut', [[0, 'doom'], [0.05, 'write', { dur: 0.35 }], [1.2, 'spoon']]],
  [8.6, t => { wash('deep'); floor('#2b2940', 1400, 47, 0.65); fx({ vig: 0.8 }); lamp(540, 960, 0.40 - 0.02 * Math.sin(on2(t) * 3), 0.8); head(['وما زالت تضع'], { y: 360, size: 124, stroke: 7, t, in: 0.05 }); head(['خمسة أطباق'], { y: 510, size: 142, stroke: 8, t, in: 0.5, seed: 33 });
    const n = [2, 1, 3, 0, 4], a = k => 0.7 + k * 0.42; let look = 0; n.forEach((i, k) => { if (k && t > a(k) - 0.1) look = i < 2 ? -1.4 : 1.4; }); if (t > 2.9) look = 0;
    room(t, { sit: [], old: true, mum: { look, expr: t > 3.0 ? 'cry' : 'sad' }, armL: look < 0 ? 'reach' : 'table', armR: look > 0 ? 'reach' : 'table' }); n.forEach((i, k) => plate(P, X[i], 1072 - 60 * (1 - ss(pr(t, a(k), a(k) + 0.16))), 1.05 * back(pr(t, a(k) - 0.05, a(k) + 0.16)), 110 + i * 14, false));
  }, 'cut', [[0.05, 'write', { dur: 0.35 }], [0.5, 'write', { dur: 0.3 }], ...[0, 1, 2, 3, 4].map(k => [0.84 + k * 0.42, 'plate', { pan: [0, -0.3, 0.3, -0.7, 0.7][k] }])]],
  [12.8, ask(['ما الطبق الذي', 'لا يطبخه أحدٌ', 'مثلها؟'], 'plum'), 'turn', askEv(3)],
] };
