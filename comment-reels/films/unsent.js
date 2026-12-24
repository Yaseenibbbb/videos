// «كم مرّةً كتبتها ثمّ مسحتها؟»: a message to Mum, typed and deleted, until there is nobody to read it
import { K, BG, P, P2, TOP, TOPT, wash, lamp, head, words, person, part, line, rr, rect, clipTo, ellipse, handCircle, lo, fo, pr, ss, back, on2, blink, ask, askEv, fx } from '../kit.js';
const type = (t, a, b, c, d) => t < c ? pr(t, a, b) : 1 - pr(t, c, d);                    // typed a→b, waits, deleted c→d
const caret = (t, x, y, h, busy) => { if (busy || Math.floor(t * 2.4) % 2 === 0) line(P2.l, [[x, y - h], [x, y + h]], lo(80, { w: 8, col: K.rose, p: 1, wob: 0.2 })); };
const field = (y, u, txt, t, busy, size = 56) => { part(P, rr(180, y - 52, 910, y + 52, 50), fo(K.white, 82, { p: 1, gap: 7, w: 11 }), lo(83, { w: 7 })); const tip = u > 0.01 ? words(TOP, [txt], [y + 2], { right: 870, size, weight: 500, col: K.ink, stroke: 1.5, reveal: u, still: true, seed: 84 }) : null; caret(t, (tip ? tip[0] : 878) - 8, y, 32, busy); };
const M = [['هل أكلت؟', 1], ['نعم', 0], ['هل وصلت؟', 1], ['نعم', 0], ['اشتقتُ إليك', 1], ['حسنًا', 0], ['وأنا أيضًا، اشتقتُ إليكِ', 0]], WD = [290, 170, 300, 170, 330, 200, 610];
function tick(x, y, n, col) { for (let i = 0; i < n; i++) line(P2.l, [[x + i * 16, y], [x + 9 + i * 16, y + 11], [x + 28 + i * 16, y - 13]], lo(90 + i, { w: 6, col, p: 1, wob: 0.2 })); }
function chat(t, at, o) {
  part(P, rr(110, 232, 970, 1300, 66), fo('#3a2a3c', 60, { p: 1, gap: 8, w: 13 }), lo(61, { w: 9 })); part(P, rr(136, 258, 944, 1274, 46), fo(o.dim ? '#8f879c' : '#d9d2e6', 62, { p: 1, gap: 8, w: 13, over: 0 }), lo(63, { w: 5 }));
  part(P, rr(136, 258, 944, 398, 40), fo(o.dim ? '#5b4d66' : K.teal, 64, { p: 1, gap: 7, w: 12, over: 0 }), lo(65, { w: 5 }));
  const c = handCircle(862, 328, 54, 66, 0, 26); part(P, c, fo(o.dim ? '#a79aa0' : K.blush, 67, { p: 1, gap: 6, w: 9, over: 0 }), null); clipTo(P, c, () => person(P, { kind: 'oldmum', x: 862, y: 338 + 334 * 0.92, s: 0.92, expr: 'smile', seed: 700, alt: o.dim ? { hairC: '#7d7280', dress: '#7d7280', cardigan: '#a79aa0' } : {} })); line(P.l, [...c, c[0]], lo(68, { w: 6 }));
  words(TOP, ['أمّي'], [314], { right: 785, size: 54, stroke: 3, still: true, seed: 70 }); words(TOP, [o.seen], [370], { right: 785, size: 42, weight: 500, stroke: 1.5, still: true, seed: 71, col: o.dim ? K.sun : K.white });
  M.forEach(([s, her], i) => { const u = back(pr(t, at[i], at[i] + 0.2)); if (at[i] === undefined || u < 0.03) return; const y = 460 + i * 107, w = WD[i], x0 = her ? 910 - w : 170; const cx = x0 + w / 2;
    part(P, rr(cx - w / 2 * u, y - 43 * u, cx + w / 2 * u, y + 43 * u, 30 * u), fo(her ? K.white : o.dim && i < 6 ? '#8fb0c4' : K.sky, 100 + i * 2, { p: 1, gap: 7, w: 11, over: 1 }), lo(101 + i * 2, { w: 6 })); words(TOP, [s], [y + 2], { cx, size: 52, weight: 500, col: K.ink, stroke: 1.5, s: u, still: true, seed: 120 + i });
    if (!her) tick(x0 + w + 20, y + 12, i === 6 ? 1 : 2, i === 6 ? '#5b4d66' : '#3f7fa8'); });
}
const keys = (a, b, n, type = 'key') => Array.from({ length: n }, (_, i) => [a + (b - a) * i / n, type]);
const AT = [0.1, 0.65, 1.1, 1.6, 2.2, 5.0];
export default { dur: 20.4, amb: { wind: [9, 15] }, scenes: [
  [0, t => { wash('night'); fx({ vig: 0.9 }); lamp(540, 900, 0.44, 0.7); head(['كم مرّةً كتبتها'], { y: 335, size: 124, stroke: 7 }); head(['ثمّ مسحتها؟'], { y: 485, size: 136, stroke: 8, t, in: 0.25, seed: 31 });
    const del = t > 1.65, u = type(t, 0, 0.95, 1.65, 2.3); person(P, { kind: 'daughter', x: 540, y: 2230 + 4 * Math.sin(on2(t) * 3), s: 3.1, expr: del ? 'sad' : 'smile', look: 0, seed: 600 });
    part(P, rr(60, 640, 1020, 830, 90), fo(K.white, 40, { p: 1, gap: 7, w: 13 }), lo(41, { w: 10 })); const tip = u > 0.01 ? words(TOP, ['اشتقتُ إليكِ يا أمّي'], [738], { right: 960, size: 92, col: K.ink, stroke: 3, reveal: u, seed: 42 }) : null; caret(t, (tip ? tip[0] : 965) - 10, 738, 52, t < 1 || (del && t < 2.3));
  }, 'cut', [...keys(0, 0.95, 11), [0.25, 'write', { dur: 0.3 }], ...keys(1.65, 2.3, 13, 'del')]],
  [2.8, t => { wash('teal'); chat(t, AT, { seen: 'متّصلة الآن' }); const typing = t > 2.9 && t < 4.75; field(1212, typing ? type(t, 2.9, 3.6, 4.1, 4.7) : 0, 'وأنا أيضًا، اشتقتُ إليكِ', t, t > 2.9 && t < 3.6 || t > 4.1 && t < 4.7); },
    'turn', [[0.1, 'msg'], [0.65, 'send'], [1.1, 'msg'], [1.6, 'send'], [2.2, 'msg'], ...keys(2.9, 3.6, 9), ...keys(4.1, 4.7, 12, 'del'), [5.0, 'send']]],
  [8.9, t => { wash('deep'); fx({ vig: 0.9 }); lamp(540, 760, 0.42, 0.65); const at = AT.map(() => -1); at[6] = 2.75;
    chat(t, at, { dim: true, seen: t > 0.75 ? 'آخر ظهور: قبل ٣ سنوات' : '' }); field(1212, t > 1.6 && t < 2.75 ? pr(t, 1.6, 2.5) : 0, 'وأنا أيضًا، اشتقتُ إليكِ', t, t > 1.6 && t < 2.5); },
    'cut', [[0, 'doom'], [0.75, 'tick'], ...keys(1.6, 2.5, 11), [2.75, 'send'], [3.9, 'beat'], [4.9, 'beat']]],
  [14.8, ask(['ما الجملة التي', 'لم تقلها', 'لأمّك؟'], 'night'), 'turn', askEv(3)],
] };
