// «حكاية أمي» sales film, crayon picture-book style. Three interchangeable hooks, one body.
// Safe zone for ads: every word, the book and the button sit between y = 250 and y = 1250 (Reels interface covers the rest).
import { layer, clear, line, fill, dab, ellipse, handCircle, smooth, CAM, BOIL, W, H } from './crayon.js';
import { group, clearGroup, part, curve, erase, tube } from './rig.js';
import { person } from './people.js';
import { PAL } from './pal.js';
import { clamp, lerp, hash, track, ss, eo, back } from '/core/lib.js';
const K = PAL.crayon;
export const HOOK = new URLSearchParams(location.search).get('hook') || 'a';
const BOOK = new Image(); BOOK.src = 'img/book.webp';
export const ready = BOOK.decode();
const TURN = 0.4;
export const BODY0 = 4.0;
export const SC = [['hook', 0], ['quiz', 3.6], ['sofa', 10.4], ['product', 13.6], ['write', 17.8], ['legacy', 22.8], ['cta', 26.0]];
export const DUR = 31.5;
const at = Object.fromEntries(SC);
const pr = (t, a, b) => clamp((t - a) / (b - a));
const on2 = t => Math.floor(t * 12) / 12;
const WASHES = { rose: [0.74, 0.27, 0.36], teal: [0.20, 0.50, 0.49], plum: [0.49, 0.30, 0.55], blue: [0.24, 0.44, 0.66] };

// —— layers ——
const BG = group(), P = group(), WAX = layer(), WASH = layer(), TOP = layer(), TOPT = layer();
const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return { c, g: c.getContext('2d') }; };
const SA = mk(), SB = mk(), OUT = mk(), IMG = mk();
const lo = (seed, e = {}) => ({ w: 7, col: K.ink, seed, ...e });
const fo = (col, seed, e = {}) => ({ col, p: 0.72, gap: 10, w: 12, seed, over: 5, ...e });
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const closed = p => [...p, p[0]];
const full = pts => pts.map(([x, y]) => [x, y]);

// —— words: Marhey, whole shaped words, boiling on twos; opens right → left ——
function words(L, lines, ys, o = {}) {
  const g = L.g, size = o.size || 96, st = BOIL.step, seed = o.seed || 1, cx = o.cx ?? W / 2, pop = o.s ?? 1;
  if ((o.reveal ?? 1) <= 0 || pop <= 0.01) return;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  g.font = `${o.weight || 700} ${size}px 'Marhey'`; g.direction = 'rtl'; g.textBaseline = 'middle'; g.textAlign = 'center'; g.lineJoin = 'round';
  const sp = g.measureText(' ').width, Ws = lines.map(l => l.split(' ').reduce((a, w) => a + g.measureText(w).width + sp, -sp));
  let budget = (o.reveal ?? 1) * Ws.reduce((a, b) => a + b, 0), tip = null;
  lines.forEach((l, i) => {
    const w = Ws[i], y = ys[i], right = o.right ?? cx + w / 2; let x = right;
    g.save(); const shown = clamp(budget / w); budget -= w;
    if (shown > 0 && (shown < 1 || !tip || i === lines.length - 1)) tip = [right - w * shown, y];
    if (shown < 1) { g.beginPath(); g.rect(right - w * shown - (shown > 0 ? 4 : 0), y - size, w * shown + size, size * 2); g.clip(); }
    if (shown > 0) l.split(' ').forEach((word, k) => {
      const ww = g.measureText(word).width, h = seed + i * 31 + k * 7;
      g.save(); g.translate(cx + (x - ww / 2 - cx) * pop + (hash(h + st * 1.3) - .5) * 1.8, y + (hash(h + 5 + st * 2.1) - .5) * 1.8);
      g.rotate((hash(h + 9) - .5) * 0.04); g.scale(pop, pop);
      g.fillStyle = g.strokeStyle = o.col || K.white; g.fillText(word, 0, 0);
      if (o.stroke) { g.lineWidth = o.stroke; g.strokeText(word, 0, 0); }
      g.restore(); x -= ww + sp;
    });
    g.restore();
  });
  g.restore(); return tip;
}
// headline: white wax, revealed because the wash runs off it
const head = (lines, o = {}) => words(WAX, lines, o.ys || lines.map((_, i) => (o.y ?? 360) + i * (o.lh ?? 128)), { size: 100, stroke: 5, seed: 21, ...o });

// —— the wash: a wide wet sweep, ragged at the bottom ——
let washCol = WASHES.rose;
function wash(col, u, yb = 1090) {
  washCol = WASHES[col]; if (u <= 0) return;
  const g = WASH.g; g.setTransform(1, 0, 0, 1, 0, 0);
  const edge = lerp(W + 60, -60, u);
  g.beginPath(); g.moveTo(edge, -20); g.lineTo(W + 60, -20);
  for (let x = W + 60; x >= edge; x -= 14) g.lineTo(x, yb + 16 * Math.sin(x * 0.027 + 2) + 8 * Math.sin(x * 0.11) + 5 * Math.sin(x * 0.31));
  g.closePath(); g.fillStyle = 'rgba(0,0,0,0.86)'; g.fill();
  for (let k = 0; k < 22; k++) { const y = lerp(0, yb, (k + hash(k * 3.1)) / 22); g.strokeStyle = `rgba(0,0,0,${0.06 + 0.1 * hash(k * 2.3)})`; g.lineWidth = 4 + 9 * hash(k * 1.7); g.beginPath(); g.moveTo(edge, y); g.lineTo(W + 60, y + (hash(k) - .5) * 14); g.stroke(); }
}
// floor: crayon ground under the figures
function floor(col, y = 1120, seed = 40) { fill(BG.f, rect(-30, y, W + 30, H + 30), fo(col, seed, { p: 0.5, gap: 15, w: 17, ang: 0.12, over: 0 })); }

// —— props ——
function ball(C, x, y, r, seed = 310) {
  part(C, handCircle(x, y, r, seed, 0, 26), fo(K.orange, seed + 1, { p: 0.95, gap: 6, w: 9 }), lo(seed + 2));
  line(C.l, ellipse(x, y, r, r * 0.3, 16, 0.3, Math.PI - 0.3), lo(seed + 3, { w: 6, col: K.sun }));
}
function heart(C, x, y, s, seed, col = K.rose) {
  if (s <= 0.02) return;
  const h = smooth([[x, y - 10 * s], [x + 18 * s, y - 30 * s], [x + 40 * s, y - 14 * s], [x + 28 * s, y + 14 * s], [x, y + 38 * s], [x - 28 * s, y + 14 * s], [x - 40 * s, y - 14 * s], [x - 18 * s, y - 30 * s]], 4);
  part(C, h, fo(col, seed, { p: 0.95, gap: 6, w: 8, over: 2 }), lo(seed + 1, { w: 5 }));
}
function star(C, x, y, r, seed) {
  if (r <= 1) return; const s = [];
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; s.push([x + Math.cos(a) * q, y + Math.sin(a) * q]); }
  part(C, s, fo(K.sun, seed, { p: 0.95, gap: 6, w: 8, over: 2 }), lo(seed + 1, { w: 5 }));
}
function plane(C, x, y, s, seed) {
  if (s <= 0.02) return; const q = pts => pts.map(([a, b]) => [x + a * s, y + b * s]);
  part(C, q([[-90, 0], [90, -60], [10, 60]]), fo(K.sky, seed, { p: 0.85, gap: 7, w: 9, over: 2 }), lo(seed + 1));
  part(C, q([[-90, 0], [90, -60], [-20, 24]]), fo(K.white, seed + 2, { p: 1, gap: 6, w: 9, over: 1 }), lo(seed + 3));
}
// the journal as a crayon prop: cream cover, rose corner, small mark
function journal(C, x, y, s, r = 0, seed = 900) {
  const c = Math.cos(r), n = Math.sin(r), q = pts => pts.map(([a, b]) => [x + (a * c - b * n) * s, y + (a * n + b * c) * s]);
  part(C, q(rect(-42, -58, 42, 58)), fo(K.white, seed, { p: 1, gap: 6, w: 10, over: 1 }), lo(seed + 1, { w: 6 }));
  fill(C.f, q([[-42, 58], [-42, 14], [-18, 24], [2, 58]]), fo(K.rose, seed + 2, { p: 0.9, gap: 5, w: 7, over: 1 }));
  fill(C.f, q([[42, -58], [42, -26], [22, -36], [10, -58]]), fo(K.blush, seed + 3, { p: 0.95, gap: 5, w: 7, over: 1 }));
  line(C.l, q(ellipse(2, 4, 17, 17, 20)), lo(seed + 4, { w: 5, col: K.rose }));
  line(C.l, q([[-20, -30], [22, -31]]), lo(seed + 5, { w: 7, col: K.rose }));
}
// the whole sofa stands behind the people; they sit on its cushion with their legs in front of it
function sofa() {
  [[130, 1200], [950, 1200]].forEach(([x, y], k) => part(BG, rect(x - 16, y, x + 16, y + 48), fo(K.brown, 340 + k, { p: 0.95, gap: 6, w: 9 }), lo(342 + k)));
  part(BG, smooth([[70, 1080], [60, 880], [300, 846], [540, 858], [780, 846], [1020, 880], [1010, 1080]], 4), fo(K.teal, 310, { p: 0.82, ang: 0.2 }), lo(311, { w: 8 }));
  part(BG, smooth([[96, 1110], [984, 1110], [988, 1212], [92, 1212]], 3), fo(K.teal, 350, { p: 0.95, ang: 0.1 }), lo(351, { w: 8 }));
  [[104, 536], [544, 976]].forEach(([x0, x1], k) => part(BG, smooth([[x0, 1040], [x1, 1040], [x1 + 4, 1126], [x0 - 4, 1126]], 4), fo(K.teal, 344 + k, { p: 0.88, ang: 0.3 }), lo(346 + k, { w: 7 })));
  [[70, 1040], [1010, 1040]].forEach(([x, y], k) => { part(BG, rect(x - 52, y, x + 52, 1212), fo(K.teal, 358 + k, { p: 0.95, ang: 1.3 }), lo(360 + k, { w: 8 })); part(BG, handCircle(x, y, 74, 352 + k, 0, 28), fo(K.teal, 354 + k, { p: 0.95 }), lo(356 + k, { w: 8 })); });
}
const qmark = (x, y, size, u, col, seed) => words(TOP, ['؟'], [y], { cx: x, size, s: back(u), col, stroke: size * 0.07, seed });
const blink = (t, ts, e) => ts.some(b => t > b && t < b + 0.13) ? 'happy' : e;

// ———————————————————————— HOOKS ————————————————————————
const hooks = {
  // A: the challenge. Mum's face fills the frame and looks straight at you
  a(t) {
    wash('rose', 1, 1300);
    head(['٣ أسئلة عن أمّك'], { size: 122, y: 350, stroke: 7, s: 1 + 0.05 * (1 - eo(t / 0.4)) });
    if (t > 0.75) head(['كم تعرف منها؟'], { size: 122, y: 500, stroke: 7, s: back(pr(t, 0.75, 1.05)), seed: 33 });
    const look = t < 1.3 ? 0 : t < 1.75 ? -1 : t < 2.2 ? 1 : 0;
    const bob = 6 * Math.sin(on2(t) * 5);
    person(P, { kind: 'oldmum', x: 540, y: 2345 + bob, s: 4.0, r: 0.012 * Math.sin(on2(t) * 3.1), look: look * 1.3, expr: blink(t, [0.5, 2.5], t > 2.7 ? 'laugh' : 'smile'), seed: 700 });
    [[180, 800, 220, 0.25, K.sun, -1], [905, 770, 260, 0.5, K.white, 1], [150, 1090, 180, 0.95, K.sky, 1]].forEach(([x, y, s, a, c, d], i) => qmark(x, y + 10 * Math.sin(on2(t) * 4 + i * 2), s, i === 1 ? 1 : pr(t, a, a + 0.25), c, 60 + i));
  },
  // B: the gift. Flowers wilt in two seconds; the journal lands where they stood
  b(t) {
    wash('teal', 1, 1130); floor(K.brown, 1120, 44);
    if (t < 1.85) head(['وردٌ لأمّك', 'مرّةً أخرى؟'], { size: 122, y: 350, lh: 150, stroke: 7, s: 1 + 0.05 * (1 - eo(t / 0.4)) });
    else { head(['الورد يذبل'], { size: 122, y: 350, stroke: 7, s: back(pr(t, 1.85, 2.1)) }); head(['وحكايتها تبقى'], { size: 122, y: 500, stroke: 7, s: back(pr(t, 2.25, 2.55)), seed: 35 }); }
    const w = ss(pr(on2(t), 0.45, 1.9)), sx0 = lerp(540, 300, ss(pr(t, 1.9, 2.25)));
    const base = [sx0, 1010], cols = [K.rose, K.sun, K.rose, K.lilac, K.blush];
    [[-190, -240], [-95, -330], [10, -370], [115, -320], [200, -230]].forEach(([dx, dy], i) => {
      const side = i < 2 ? -1 : i > 2 ? 1 : 0.5, x = base[0] + dx * (1 + 0.25 * w) + side * 40 * w, y = base[1] + dy + w * (190 + 60 * hash(i + 2)) + 4 * Math.sin(on2(t) * 4 + i);
      const mid = [base[0] + dx * 0.55 + side * 60 * w, base[1] + dy * 0.75 - 30 * w];
      line(P.l, curve([base, mid, [x, y]]), lo(500 + i, { col: w > 0.6 ? K.brown : K.leaf, w: 12 }));
      const r = 58 * (1 - 0.42 * w), col = cols[i];
      for (let k = 0; k < 6; k++) { if (w > 0.25 + 0.13 * k && k > 1) continue; const a = k * Math.PI / 3 + i; part(P, handCircle(x + Math.cos(a) * r * 0.75, y + Math.sin(a) * r * 0.75, r * 0.55, 510 + i * 7 + k, 0, 16), fo(col, 520 + i * 7 + k, { p: 0.95, gap: 7, w: 9, over: 2 }), lo(530 + i * 7 + k, { w: 5 })); }
      part(P, handCircle(x, y, r * 0.42, 560 + i, 0, 16), fo(w > 0.6 ? K.brown : K.orange, 565 + i, { p: 0.95, gap: 5, w: 7, over: 1 }), lo(570 + i, { w: 5 }));
      for (let k = 2; k < 6; k++) {                                   // petals: fall, sway, settle
        const t0 = 0.45 + 1.45 * (0.25 + 0.13 * k), u = pr(on2(t), t0 - 0.1, t0 + 0.55); if (u <= 0) continue;
        const px = x + (hash(i * 9 + k) - .5) * 260 + 26 * Math.sin(u * 7 + k), py = lerp(y, 1175 + 90 * hash(i + k * 5), u * u);
        part(P, ellipse(px, py, 25, 14, 14, 0, 6.28, u * 3 + k), fo(col, 580 + i * 9 + k, { p: 0.95, gap: 6, w: 8, over: 1 }), lo(600 + i * 9 + k, { w: 4 }));
      }
    });
    const v = smooth([[base[0] - 90, 960], [base[0] + 90, 960], [base[0] + 120, 1080], [base[0] + 70, 1210], [base[0] - 70, 1210], [base[0] - 120, 1080]], 4);
    part(P, v, fo(K.sky, 620, { p: 0.95 }), lo(621, { w: 8 }));
    line(P.l, [[base[0] - 105, 1050], [base[0], 1066], [base[0] + 106, 1050]], lo(622, { col: K.white, w: 10 }));
    if (t > 2.15) bookImg(730, 965, 580, 0.05, t - 2.15);
  },
  // C: the reversal. Mum is scribbled over and the girl she was jumps out
  c(t) {
    wash('blue', 1, 1200); floor(K.leaf, 1185, 46);
    head(['قبل أن تكون أمّك'], { size: 116, y: 350, stroke: 7, s: 1 + 0.05 * (1 - eo(t / 0.4)) });
    if (t > 1.55) head(['من كانت؟'], { size: 146, y: 510, stroke: 8, s: back(pr(t, 1.55, 1.85)), seed: 37 });
    if (t < 1.5) person(P, { kind: 'oldmum', x: 540, y: 1360, s: 1.98, armL: 'hip', armR: t > 0.35 ? 'wave' : 'down', expr: blink(t, [0.7], 'smile'), seed: 700, r: 0.02 * Math.sin(on2(t) * 6) });
    else {
      const j = Math.abs(Math.sin(Math.PI * (on2(t) - 1.5) / 0.62)), g = person(P, { kind: 'girl', x: 500, y: 1400 - 60 * j, s: 2.45 * back(pr(t, 1.45, 1.75)), armL: 'wave', armR: 'up', expr: j > 0.3 ? 'laugh' : 'happy', seed: 300, run: j > 0.35 });
      ball(P, g.hands.R[0] + 130, Math.max(690, g.hands.R[1] + 40 - 120 * j), 66);
    }
    const u = pr(t, 1.0, 1.5), out = pr(t, 1.5, 1.8);                  // the scribble that swaps them
    if (u > 0 && out < 1) for (let k = 0; k < 3; k++) { const pts = []; for (let i = 0; i <= 44; i++) pts.push([540 + (i % 2 ? 1 : -1) * (230 + 60 * hash(i + k * 50)), 640 + i * 17 + 20 * hash(i * 3 + k)]); line(TOP, pts, { col: [K.sun, K.rose, K.white][k], w: 44 * (1 - out), p: 1, seed: 640 + k, draw: clamp(u * 1.5 - k * 0.2) }); }
  },
};

// ———————————————————————— BODY ————————————————————————
const QS = [
  { l: ['ما كانت لعبتها', 'المفضّلة؟'], col: 'plum', n: '١' },
  { l: ['من كانت', 'أقرب صديقاتها؟'], col: 'teal', n: '٢' },
  { l: ['ما الحلم الذي', 'لم تخبرك به؟'], col: 'blue', n: '٣' }];
const QL = [2.35, 2.2, 2.25], Q0 = [0, 2.35, 4.55];
// the real product photograph, dropped in with weight
function bookImg(x, y, h, r, t, o = {}) {
  const u = clamp(t / 0.32), s = o.still ? 1 : lerp(1.7, 1, u * u) * (1 + 0.035 * Math.sin(clamp((t - 0.32) / 0.3) * Math.PI)), g = IMG.g, w = h * BOOK.width / BOOK.height;
  if (t < 0) return;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.translate(x, y); g.rotate(r + (1 - u) * -0.12); g.scale(s, s); g.globalAlpha = clamp(u * 3);
  g.shadowColor = 'rgba(40,15,20,0.45)'; g.shadowBlur = 34 + 40 * (1 - u); g.shadowOffsetY = 16 + 50 * (1 - u); g.shadowOffsetX = -8; g.drawImage(BOOK, -w / 2, -h / 2, w, h); g.restore(); g.shadowColor = 'transparent';
}
const scenes = {
  hook: t => hooks[HOOK](t),
  quiz(t) {
    const i = t < Q0[1] ? 0 : t < Q0[2] ? 1 : 2, q = QS[i], u = t - Q0[i];
    if (i) { wash(QS[i - 1].col, 0); }
    wash(q.col, i ? eo(pr(u, 0, 0.35)) : 1, 1190); floor(K.sun, 1180, 42);
    // the count
    part(P, handCircle(540, 268, 62, 70 + i, 0, 30), fo(K.sun, 71 + i, { p: 1, gap: 7, w: 10 }), lo(72 + i));
    words(TOP, [q.n], [272], { size: 86, col: K.ink, stroke: 3, s: back(pr(u, 0.02, 0.25)), seed: 74 });
    head(q.l, { size: 112, y: 412, lh: 134, stroke: 6, seed: 80 + i });
    const puzzled = u > 1.0;
    const m = person(P, { kind: 'oldmum', x: 235, y: 1745, s: 1.75, armR: 'down', look: 1, expr: blink(t, [0.7, 3.1, 5.5], i === 2 && u > 0.8 ? 'happy' : 'smile'), seed: 700, r: 0.015 * Math.sin(on2(t) * 3) });
    person(P, { kind: 'daughter', x: 850, y: 1770, s: 1.75, armL: puzzled ? 'call' : 'down', look: -1.2, expr: puzzled ? 'talk' : 'smile', seed: 600, r: puzzled ? -0.05 : 0 });
    // what she remembers, in her thought bubble
    const bs = back(pr(u, 0.12, 0.4)); if (bs > 0.05) {
      const bx = 545, by = 848;
      [[330, 1075, 17], [368, 1036, 26]].forEach(([x, y, r], k) => part(P, handCircle(x, y, r * bs, 92 + k, 0, 18), fo(K.white, 94 + k, { p: 1, gap: 6, w: 9 }), lo(96 + k)));
      part(P, smooth(Array.from({ length: 22 }, (_, k) => { const a = k * Math.PI / 11, r = k % 2 ? 1.04 : 0.96; return [bx + Math.cos(a) * 345 * r * bs, by + Math.sin(a) * 190 * r * bs]; }), 5), fo(K.white, 98, { p: 1, gap: 7, w: 12 }), lo(99, { w: 8 }));
      const d = back(pr(u, 0.4, 0.7));
      if (i === 0 && d > 0.05) { const j = Math.abs(Math.sin(on2(u) * 4.2)); const g = person(P, { kind: 'girl', x: 450, y: 1000, s: 1.12 * d, armR: 'up', expr: 'happy', seed: 300 }); ball(P, g.hands.R[0] + 14, g.hands.R[1] - 24 - 34 * j, 30 * d); }
      if (i === 1 && d > 0.05) { person(P, { kind: 'girl', x: 400, y: 1002, s: 1.08 * d, armR: 'reach', expr: 'laugh', seed: 300 }); const C = { kind: 'girl', x: 590, y: 1002, s: 1.08 * d, armL: 'reach', expr: 'happy', seed: 330, alt: { dress: K.teal, hair: 'long', shoes: K.brown } }; person(P, C); heart(P, 495, 800, 0.8 * d, 336); }
      if (i === 2 && d > 0.05) { const v = on2(u); line(P.l, curve([[300, 960], [380, 850], [470, 960], [540, 860 - 10 * Math.sin(v * 4)]]), lo(341, { col: K.lilac, w: 6, draw: d })); plane(P, 590, 830 - 12 * Math.sin(v * 4), 1.05 * d, 342); star(P, 385, 755, 34 * d, 346); star(P, 480, 715, 22 * d, 348); star(P, 335, 880, 20 * d, 350); }
      qmark(770, 850, 230, pr(u, 0.85, 1.1), K.rose, 88);
    }
  },
  sofa(t) {
    wash('rose', eo(pr(t, 0.1, 0.55)), 1200); floor(K.sun, 1195, 43);
    head(['الإجابات كلّها عندها'], { size: 98, y: 390, stroke: 6 });
    if (t > 1.0) head(['تنتظر من يسألها'], { size: 98, y: 525, stroke: 6, s: back(pr(t, 1.0, 1.3)), seed: 24 });
    sofa();
    const g = ss(pr(on2(t), 1.3, 1.95)), got = t > 1.9;
    const m = person(P, { kind: 'oldmum', x: 300, y: 1262, s: 1.55, lap: true, armR: got ? 'cup' : 'reach', armL: got ? 'cup' : 'table', look: got ? 0 : 1, expr: got ? 'laugh' : blink(t, [0.8], 'smile'), seed: 700 });
    const d = person(P, { kind: 'daughter', x: 785, y: 1262, s: 1.5, lap: true, armL: got ? 'table' : 'reach', armR: 'table', look: -1, expr: got ? 'happy' : 'smile', seed: 600 });
    const a = [d.hands.L[0] - 14, d.hands.L[1] - 24], b = [306, 1052];
    journal(P, lerp(a[0], b[0], g), lerp(a[1], b[1], g) - 50 * Math.sin(g * Math.PI), 1.5, -0.08 * (1 - g));
    if (got) [[130, 800, 0], [480, 780, 0.15], [545, 690, 0.3]].forEach(([x, y, k], i) => heart(P, x, y - 40 * pr(t, 1.9 + k, 3.2), 1.0 * back(pr(t, 1.95 + k, 2.2 + k)), 360 + i * 3, i === 1 ? K.sun : K.white));
  },
  product(t) {
    wash('plum', 1, H + 60);
    // rays behind the book
    for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283 + 0.1 * Math.sin(BOIL.step * 0.5), r0 = 350, r1 = r0 + (i % 2 ? 330 : 480) * eo(pr(t, 0.45, 0.85)); if (r1 > r0 + 5) line(BG.l, [[540 + Math.cos(a) * r0, 890 + Math.sin(a) * r0 * 1.15], [540 + Math.cos(a) * r1, 890 + Math.sin(a) * r1 * 1.15]], { col: i % 2 ? K.sun : K.blush, w: 20, p: 1, seed: 380 + i }); }
    erase(BG.l, rect(0, 0, W, 585));
    if (t < 2.25) { head(['كتابٌ تكتبه أمّك'], { size: 112, y: 355, stroke: 6 }); head(['بخطّ يدها'], { size: 128, y: 495, stroke: 7, s: back(pr(t, 0.75, 1.05)), seed: 25 }); }
    else { head(['٢٢ فصلًا من حياتها'], { size: 104, y: 355, stroke: 6, s: back(pr(t, 2.25, 2.5)), seed: 26 }); head(['من طفولتها إلى أحلامها'], { size: 88, y: 490, stroke: 5, s: back(pr(t, 2.5, 2.75)), seed: 27 }); }
    bookImg(540, 905, 640, -0.035, t - 0.4);
    const pp = k => back(pr(t, 2.55 + k * 0.17, 2.8 + k * 0.17));
    ball(P, 150, 760, 58 * Math.max(0.01, pp(0)), 392);
    { const s = pp(1), q = pts => pts.map(([a, b]) => [930 + a * s, 740 + b * s]); if (s > 0.05) { part(P, q(rect(-62, -20, 62, 80)), fo(K.sky, 396, { p: 0.95 }), lo(397)); part(P, q([[-82, -16], [0, -90], [82, -16]]), fo(K.rose, 398, { p: 0.95 }), lo(399)); part(P, q(rect(-16, 24, 18, 80)), fo(K.brown, 400, { p: 0.95, gap: 6, w: 8 }), lo(401, { w: 5 })); } }
    heart(P, 150, 1080, 1.75 * pp(2), 404); star(P, 935, 1085, 78 * pp(3), 408);
  },
  write(t) {
    wash('teal', 1, H + 60);
    if (t < 2.7) head(['سؤالٌ بسيط', 'في كلّ مرّة'], { size: 112, y: 345, lh: 138, stroke: 6 });
    else head(['وحتّى سطرٌ واحد', 'يكفي'], { size: 112, y: 345, lh: 138, stroke: 6, s: back(pr(t, 2.7, 2.95)), seed: 28 });
    // the open journal
    const u = back(pr(t, 0, 0.3)), x0 = 540 - 490 * u, x1 = 540 + 490 * u;
    part(P, [[x0 - 14, 628], [x1 + 14, 628], [x1 + 14, 1262], [x0 - 14, 1262]], fo(K.rose, 420, { p: 1 }), lo(421, { w: 8 }));
    part(P, smooth([[540, 640], [420, 616], [x0 + 8, 624], [x0, 630], [x0, 1240], [x0 + 8, 1246], [420, 1232], [540, 1252]], 4), fo(K.white, 422, { p: 1, gap: 8, w: 13 }), lo(423));
    part(P, smooth([[540, 640], [660, 616], [x1 - 8, 624], [x1, 630], [x1, 1240], [x1 - 8, 1246], [660, 1232], [540, 1252]], 4), fo(K.white, 424, { p: 1, gap: 8, w: 13 }), lo(425));
    if (t > 0.25) {
      words(TOP, ['ما كانت لعبتكِ', 'المفضّلة؟'], [705, 775], { cx: 785, size: 60, col: K.rose, stroke: 2, seed: 430 });
      [905, 1000, 1095, 1190].forEach((y, i) => line(P.l, [[590, y], [985, y + 2]], lo(432 + i, { w: 4, p: 0.55, col: K.lilac })));
      const rv = pr(t, 0.75, 2.9), tip = words(TOP, ['كنّا نلعب بالكرة', 'أمام بيتنا', 'حتّى المغرب'], [872, 967, 1062], { right: 975, size: 54, weight: 500, col: K.ink, stroke: 1.5, seed: 440, reveal: rv }) || [975, 872];
      // her hand and the pencil follow the last stroke
      const hx = tip[0], hy = tip[1] + 14 + 5 * Math.sin(on2(t) * 22) * (rv < 1 ? 1 : 0), off = 150 * ss(pr(t, 2.95, 3.4));
      const X = hx + off * 0.7, Y = hy + off * 1.4;
      if (t > 0.5) {
        part(P2, tube([[X + 8, Y + 12], [X + 92, Y + 132]], 20), fo(K.sun, 450, { p: 1, gap: 6, w: 8, over: 1 }), lo(451, { w: 5 }));
        part(P2, [[X - 4, Y - 6], [X + 18, Y + 8], [X + 1, Y + 20]], fo(K.ink, 452, { p: 1, gap: 4, w: 6, over: 0 }), lo(453, { w: 4 }));
        part(P2, tube(curve([[X + 78, Y + 104], [X + 180, Y + 250], [X + 330, Y + 560]]), 74, 110), fo(K.lilac, 454, { p: 0.95 }), lo(455, { w: 8 }));
        part(P2, handCircle(X + 62, Y + 82, 42, 456, 0, 24), fo(K.peach, 457, { p: 0.85, gap: 7, w: 10 }), lo(458));
      }
    }
    // the memory comes alive on the facing page
    const m = back(pr(t, 1.7, 2.05)); if (m > 0.05) {
      const j = Math.abs(Math.sin(Math.PI * on2(t - 1.7) / 0.75));
      fill(P.f, ellipse(290, 1165, 200, 42, 30), fo(K.leaf, 460, { p: 0.7, ang: 0.1 }));
      const g = person(P, { kind: 'girl', x: 265, y: 1165 - 16 * j, s: 1.62 * m, armR: 'up', expr: j > 0.4 ? 'laugh' : 'happy', seed: 300 }); ball(P, g.hands.R[0] + 18, g.hands.R[1] - 34 - 60 * j, 40 * m);
    }
  },
  legacy(t) {
    wash('rose', 1, 1200); floor(K.sun, 1195, 43);
    head(['حكايةٌ تبقى'], { size: 118, y: 375, stroke: 7 });
    if (t > 0.6) head(['لأولادك وأحفادك'], { size: 108, y: 520, stroke: 6, s: back(pr(t, 0.6, 0.9)), seed: 29 });
    sofa(); const L = t > 1.2, b = k => 6 * Math.abs(Math.sin(on2(t) * 5 + k)) * (L ? 1 : 0);
    person(P, { kind: 'son', x: 205, y: 1258, s: 1.28, lap: true, armL: 'table', armR: 'table', look: 1, expr: L ? 'laugh' : 'smile', seed: 800 });
    person(P, { kind: 'daughter', x: 878, y: 1258, s: 1.28, lap: true, armL: 'table', armR: 'table', look: -1, expr: L ? 'happy' : 'smile', seed: 600 });
    person(P, { kind: 'oldmum', x: 540, y: 1258, s: 1.42, lap: true, armL: 'table', armR: 'table', expr: L ? 'laugh' : 'talk', seed: 700 });
    person(P, { kind: 'boy', x: 368, y: 1400 - b(3) * 2, s: 1.28, armR: 'reach', look: 1, expr: L ? 'laugh' : 'smile', seed: 400 });
    person(P, { kind: 'girl', x: 716, y: 1400 - b(4) * 2, s: 1.28, armL: 'reach', look: -1, expr: L ? 'happy' : 'smile', seed: 320 });
    journal(P, 542, 1075, 1.35, 0.03);
    [[150, 0.9], [360, 1.15], [735, 1.0], [940, 1.3], [640, 1.5]].forEach(([x, a], i) => heart(P, x, 760 - 50 * pr(t, a, 3.2) - (i % 2) * 40, 0.9 * back(pr(t, a, a + 0.25)), 470 + i * 3, i % 2 ? K.sun : K.white));
  },
  cta(t) {
    wash('rose', 1, H + 60);
    head(['أهدِ أمّك حكايتها'], { size: 114, y: 350, stroke: 7, s: 1 + 0.06 * (1 - eo(t / 0.35)) });
    for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283 + 0.1 * Math.sin(BOIL.step * 0.5); line(BG.l, [[540 + Math.cos(a) * 280, 700 + Math.sin(a) * 300], [540 + Math.cos(a) * (i % 2 ? 390 : 450), 700 + Math.sin(a) * (i % 2 ? 400 : 460)]], { col: K.sun, w: 15, p: 1, seed: 480 + i }); }
    erase(BG.l, rect(0, 0, W, 440)); erase(BG.l, rect(0, 975, W, H));
    const wv = Math.floor(t * 4) % 2;
    person(P, { kind: 'oldmum', x: 160, y: 1105, s: 1.22, armL: 'hip', armR: 'talk', look: 1, expr: blink(t, [1.4, 3.6], 'smile'), seed: 700 });
    person(P, { kind: 'daughter', x: 920, y: 1105, s: 1.22, armR: wv ? 'wave' : 'talk', look: -1, expr: 'happy', seed: 600 });
    bookImg(540, 700, 510, 0.03 * Math.sin(on2(t) * 1.6), t, { still: true });
    // the button: drawn, filled, then a heartbeat
    const u = back(pr(t, 0.5, 0.8)), beat = t > 1.2 ? 1 + 0.045 * Math.max(0, Math.sin((t - 1.2) * 5.2)) : 1, k = u * beat;
    if (k > 0.05) {
      const bw = 330 * k, bh = 74 * k, y = 1050, b = smooth([[540 - bw, y - bh * 0.6], [540 - bw * 0.93, y - bh], [540 + bw * 0.93, y - bh], [540 + bw, y - bh * 0.6], [540 + bw, y + bh * 0.6], [540 + bw * 0.93, y + bh], [540 - bw * 0.93, y + bh], [540 - bw, y + bh * 0.6]], 5);
      part(P2, b, fo(K.sun, 490, { p: 1, gap: 7, w: 13, ang: 0.15 }), lo(491, { w: 9 }));
      fill(P2.f, b, fo(K.sun, 492, { p: 1, gap: 7, w: 13, ang: 1.2 }));
      words(TOPT, ['اطلبه الآن'], [y + 2], { size: 88, col: K.ink, stroke: 4, s: k, seed: 494 });
    }
    words(TOPT, ['شحن مجاني'], [1195], { cx: 785, size: 66, col: K.white, stroke: 3, seed: 496, s: back(pr(t, 0.9, 1.15)) });
    const v = back(pr(t, 1.1, 1.35)); if (v > 0.02) { const g = TOPT.g; g.save(); g.setTransform(v, 0, 0, v, 320, 1195); g.font = "700 66px 'El Messiri'"; g.direction = 'ltr'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = g.strokeStyle = K.white; g.lineWidth = 2; g.fillText('hikaytomi.com', 0, 0); g.strokeText('hikaytomi.com', 0, 0); g.restore(); }
  },
};
const P2 = group();   // things that sit above printed words (the writing hand, the button)

function drawScene(comp, name, t) {
  CAM.x = W / 2; CAM.y = H / 2; CAM.s = 1; BOIL.amp = 1;
  [BG, P, P2].forEach(clearGroup); [WAX, WASH, TOP, TOPT].forEach(clear);
  IMG.g.setTransform(1, 0, 0, 1, 0, 0); IMG.g.clearRect(0, 0, W, H);
  scenes[name](Math.max(0, t));
  comp.paperCam(500 + name.length * 700, 500, 1.6); comp.begin();
  comp.crayon(WAX.c, { gain: 1.3 }); comp.wash(WASH.c, { color: washCol, resist: 0.97, edge: 1.2, gran: 0.6 });
  comp.crayon(WAX.c, { gain: 1.3 });                                   // a second pass keeps the words clean white
  comp.group(BG); comp.group(P);
  comp.image(IMG.c); comp.crayon(TOP.c, { gain: 1.2 }); comp.group(P2); comp.crayon(TOPT.c, { gain: 1.25 });
  comp.finish({ vig: 0.2 });
}
const snap = S => { S.g.setTransform(1, 0, 0, 1, 0, 0); S.g.drawImage(document.getElementById('gl'), 0, 0); };
export function frame(comp, t) {
  let i = SC.length - 1; while (t < SC[i][1] - 1e-6) i--;
  const [name, t0] = SC[i], u0 = (t - t0) / TURN;
  if (!i || u0 >= 1) return drawScene(comp, name, t - t0 - (i ? TURN * 0.5 : 0));
  // page turn: the old page folds away over the spine
  drawScene(comp, SC[i - 1][0], t0 - SC[i - 1][1] - (i > 1 ? TURN * 0.5 : 0)); snap(SA);
  drawScene(comp, name, t - t0 - TURN * 0.5); snap(SB);
  const u = ss(u0), th = u * Math.PI / 2, c = Math.cos(th), sn = Math.sin(th), g = OUT.g, ex = W * c;
  g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(SB.c, 0, 0);
  const sh = g.createLinearGradient(ex, 0, ex + 160 * sn + 1, 0); sh.addColorStop(0, `rgba(60,30,20,${0.35 * sn})`); sh.addColorStop(1, 'rgba(60,30,20,0)'); g.fillStyle = sh; g.fillRect(ex, 0, 170, H);
  for (let x = 0; x < W; x += 6) { const k = 1 + 0.1 * (x / W) * sn, hh = H * k; g.drawImage(SA.c, x, 0, 6, H, x * c, (H - hh) / 2, 6 * c + 1, hh); }
  const sd = g.createLinearGradient(0, 0, ex + 1, 0); sd.addColorStop(0, 'rgba(60,30,20,0)'); sd.addColorStop(1, `rgba(60,30,20,${0.22 * sn})`); g.fillStyle = sd; g.fillRect(0, 0, ex, H);
  comp.begin(); comp.image(OUT.c); comp.finish({ vig: 0, emb: 0 });
}

// —— events for the mix (scene-local times + scene start + half a page turn) ——
export const EV = [];
const ev = (sc, t, type, o = {}) => EV.push({ t: +(at[sc] + t + (sc === 'hook' ? 0 : TURN * 0.5)).toFixed(3), type, ...o });
if (HOOK === 'a') { ev('hook', 0.02, 'write', { dur: 0.5 }); ev('hook', 0.25, 'pop'); ev('hook', 0.78, 'write', { dur: 0.45 }); ev('hook', 0.95, 'pop'); ev('hook', 1.3, 'tick'); ev('hook', 1.75, 'tick'); ev('hook', 2.2, 'tick'); ev('hook', 2.7, 'pop'); }
if (HOOK === 'b') { ev('hook', 0.02, 'write', { dur: 0.6 }); for (let i = 0; i < 9; i++) ev('hook', 0.65 + i * 0.14, 'petal', { pan: (i % 3 - 1) * 0.4 }); ev('hook', 1.86, 'write', { dur: 0.3 }); ev('hook', 2.15 + 0.3, 'thump', { pan: 0.2 }); }
if (HOOK === 'c') { ev('hook', 0.02, 'write', { dur: 0.5 }); ev('hook', 1.0, 'scribble', { dur: 0.75 }); ev('hook', 1.52, 'pop'); [2.12, 2.74, 3.36].forEach(t => ev('hook', t, 'bounce')); }
SC.slice(1).forEach(([n, t]) => EV.push({ t, type: 'page' }));
Q0.forEach((q, i) => { if (i) ev('quiz', q, 'brush', { dur: 0.4 }); ev('quiz', q + 0.05, 'tick'); ev('quiz', q + 0.15, 'write', { dur: 0.6 }); ev('quiz', q + 0.4, 'pop'); ev('quiz', q + 0.88, 'pop', { hi: 1 }); });
ev('sofa', 0.1, 'brush', { dur: 0.5 }); ev('sofa', 1.0, 'write', { dur: 0.4 }); ev('sofa', 1.3, 'paper', { dur: 0.5 }); ev('sofa', 1.95, 'pop'); ev('sofa', 2.1, 'pop', { hi: 1 }); ev('sofa', 2.25, 'pop', { hi: 1 });
ev('product', 0.70, 'thump'); ev('product', 0.75, 'scribble', { dur: 0.4 }); ev('product', 2.25, 'write', { dur: 0.6 }); [0, 1, 2, 3].forEach(k => ev('product', 2.58 + k * 0.17, 'pop', { hi: k % 2, pan: k % 2 ? 0.5 : -0.5 }));
ev('write', 0, 'paper', { dur: 0.35 }); ev('write', 0.75, 'pencil', { dur: 2.15, pan: 0.35 }); ev('write', 1.72, 'pop', { pan: -0.4 }); [2.45, 3.2, 3.95].forEach(t => ev('write', t, 'bounce', { pan: -0.4 })); ev('write', 2.7, 'write', { dur: 0.4 });
ev('legacy', 0.6, 'write', { dur: 0.4 }); [0.9, 1.0, 1.15, 1.3, 1.5].forEach((t, i) => ev('legacy', t, 'pop', { hi: i % 2, pan: (i - 2) * 0.3 }));
ev('cta', 0.02, 'write', { dur: 0.5 }); ev('cta', 0.5, 'scribble', { dur: 0.35 }); ev('cta', 0.62, 'pop'); ev('cta', 0.92, 'pop', { hi: 1 }); ev('cta', 1.12, 'pop', { hi: 1 }); ev('cta', 1.3, 'beat'); [2.71, 3.92].forEach(t => ev('cta', t, 'beat'));   // the button's pulse
