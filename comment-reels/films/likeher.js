// «لن أصبح مثل أمّي!»: the light one. Then the lights, the biscuit tin, and the mirror
import { K, BG, P, P2, wash, lamp, floor, head, person, part, line, smooth, handCircle, ellipse, rect, rr, curve, clipTo, lo, fo, blink, pr, ss, back, on2, lerp, ask, askEv, fx } from '../kit.js';
import { bubble } from '../props.js';
const ME = { kind: 'daughter', seed: 600 };
const bulb = (x, y, on) => { line(BG.l, [[x, -10], [x, y - 60]], lo(150, { w: 7 })); part(BG, smooth([[x - 26, y - 60], [x + 26, y - 60], [x + 70, y], [x - 70, y]], 2), fo(K.teal, 151, { p: 1 }), lo(152)); part(BG, handCircle(x, y + 16, 26, 153, 0, 18), fo(on ? K.sun : '#6d6480', 154, { p: 1, gap: 5, w: 7 }), lo(155, { w: 6 })); if (on) for (let i = 0; i < 5; i++) { const a = 0.4 + i * 0.58; line(BG.l, [[x + Math.cos(a) * 56, y + 16 + Math.sin(a) * 56], [x + Math.cos(a) * 92, y + 16 + Math.sin(a) * 92]], lo(156 + i, { w: 8, col: K.sun, p: 1 })); } };
export default { dur: 19.4, amb: { birds: [0, 13.4] }, scenes: [
  [0, t => { wash('teal'); floor('#7d9a5a', 1450, 44, 0.7); head(['«لن أصبح'], { y: 340, size: 142, stroke: 8 }); head(['مثل أمّي!»'], { y: 500, size: 152, stroke: 9, t, in: 0.2, seed: 31 });
    const st = Math.floor(t * 4) % 2; person(P, { kind: 'girl', x: 380, y: 1510 - 8 * st, s: 3.0, armL: 'hip', armR: st ? 'up' : 'hip', look: 1, expr: t < 1.7 ? 'call' : 'smile', seed: 300 });
    person(P, { kind: 'mum', x: 830, y: 1520, s: 1.95, armL: 'hip', armR: 'hip', look: -1, expr: blink(t, [1.1], t > 1.4 ? 'happy' : 'smile'), seed: 710 });
  }, 'cut', [[0.02, 'write', { dur: 0.25 }], [0.2, 'write', { dur: 0.3 }], [0.5, 'step'], [1.0, 'step'], [1.5, 'step'], [2.0, 'step']]],
  [2.7, t => { const on = t < 2.05; wash(on ? 'rose' : 'night'); floor(on ? '#f2c14e' : '#3f3a5e', 1450, 45, 0.6); head(['بعد عشرين سنة:'], { y: 350, size: 120, stroke: 7, t, in: 0.05 }); bulb(860, 610, on);
    bubble(P, 735, 800, 530, 'أطفئوا الأنوار!', back(pr(t, 0.6, 0.85)), 230, { d: -1, size: 72, h: 140 }); person(P, { ...ME, x: 300, y: 1510, s: 1.95, armL: 'hip', armR: t > 1.6 ? 'up' : 'talk', look: 1, expr: t < 0.6 ? 'smile' : on ? 'call' : 'happy' });
    person(P, { kind: 'boy', x: 800, y: 1515, s: 2.05, look: -1, expr: on ? 'smile' : 'laugh', armL: 'down', seed: 400 });
  }, 'turn', [[0.05, 'write', { dur: 0.35 }], [0.6, 'pop'], [2.05, 'click', { pan: 0.4 }]]],
  [6.2, t => { wash('earth'); fx({ vig: 0.5 }); const op = t > 1.35, u = ss(pr(t, 1.35, 1.6)); if (!op) head(['علبة بسكويت؟'], { y: 430, size: 148, stroke: 9, t, in: 0.05 }); else { head(['لا.'], { y: 330, size: 124, stroke: 8, t, in: 1.35, seed: 33 }); head(['إبرٌ وخيوط!'], { y: 490, size: 154, stroke: 9, t, in: 1.6, seed: 34 }); }
    floor(K.brown, 1330, 46, 0.9); const x = 540, y = 1130, lid = pts => pts.map(([a, b]) => [a + 60 * u, b - 250 * u]);
    part(P, rr(x - 270, y - 60, x + 270, y + 210, 40), fo(K.sky, 160, { p: 1 }), lo(161, { w: 9 })); part(P, ellipse(x, y + 85, 120, 66, 30), fo(K.white, 162, { p: 1 }), lo(163, { w: 6 })); [-52, 0, 52].forEach((d, i) => { part(P, handCircle(x + d, y + 85, 27, 164 + i, 0, 18), fo(K.orange, 167 + i, { p: 1, gap: 5, w: 7 }), lo(170 + i, { w: 5 })); });
    part(P, ellipse(x, y - 60, 270, 74, 40), fo(op ? '#4d6f88' : K.sky, 174, { p: 1 }), lo(175, { w: 8 }));
    if (op) { [[-150, K.rose], [-40, K.leaf], [75, K.sun], [175, K.lilac]].forEach(([d, c], i) => { const q = y - 60 - 62 * back(pr(t, 1.4 + i * 0.09, 1.7 + i * 0.09)); part(P, rect(x + d - 34, q - 40, x + d + 34, y - 40), fo(c, 180 + i, { p: 1, gap: 5, w: 8, ang: 0.05 }), lo(184 + i, { w: 6 })); part(P, ellipse(x + d, q - 40, 44, 13, 20), fo(K.brown, 188 + i, { p: 1, gap: 5, w: 7 }), lo(192 + i, { w: 5 })); }); part(P, smooth([[x - 262, y - 50], [x - 130, y - 4], [x, y + 13], [x + 130, y - 4], [x + 262, y - 50], [x + 262, y - 20], [x, y + 50], [x - 262, y - 20]], 4), fo(K.sky, 196, { p: 1 }), null); line(P.l, ellipse(x, y - 60, 270, 74, 30, 0, Math.PI), lo(197, { w: 8 })); }
    part(op ? P2 : P, lid(ellipse(x, y - 78, 284, 80, 40)), fo(K.sky, 198, { p: 1, gap: 8, w: 12 }), lo(199, { w: 9 })); if (op) line(P2.l, lid(ellipse(x, y - 78, 220, 56, 36)), lo(200, { w: 6, col: K.white }));
  }, 'turn', [[0.05, 'write', { dur: 0.3 }], [0.8, 'tick'], [1.05, 'tick'], [1.35, 'plate'], [1.6, 'pop'], [1.8, 'pop', { hi: 1 }]]],
  [9.9, t => { wash('plum'); fx({ vig: 0.5 }); lamp(620, 950, 0.55, 0.45); floor('#5a4770', 1500, 47, 0.6); head(['ثمّ نظرت'], { y: 340, size: 122, stroke: 7, t, in: 0.05 }); head(['في المرآة'], { y: 490, size: 142, stroke: 8, t, in: 0.4, seed: 36 });
    const M = ellipse(730, 1000, 235, 370, 44); part(P, ellipse(730, 1000, 272, 408, 44), fo(K.sun, 210, { p: 1 }), lo(211, { w: 9 })); part(P, M, fo('#cfe0ea', 212, { p: 1, gap: 8, w: 12, over: 0 }), lo(213, { w: 6 }));
    const mum = t > 1.15, w = mum && Math.floor(t * 4) % 2; clipTo(P, M, () => person(P, mum ? { kind: 'oldmum', x: 730, y: 1720, s: 2.1, armL: w ? 'wave' : 'talk', expr: t > 2 ? 'happy' : 'smile', look: -1, seed: 700 } : { ...ME, x: 730, y: 1720, s: 2.1, look: -1, expr: 'smile' }));
    line(P.l, [...M, M[0]], lo(214, { w: 7 })); person(P, { ...ME, x: 235, y: 1600, s: 2.0, look: 1.4, armR: t > 2.2 ? 'talk' : 'down', expr: t < 1.15 ? 'smile' : t < 2.0 ? 'call' : 'laugh' });
  }, 'turn', [[0.05, 'write', { dur: 0.3 }], [0.4, 'write', { dur: 0.3 }], [1.15, 'pop'], [1.25, 'pop', { hi: 1 }]]],
  [13.8, ask(['ما الذي', 'ورثتَه عن أمّك؟'], 'teal', { size: 122 }), 'turn', askEv(2)],
] };
