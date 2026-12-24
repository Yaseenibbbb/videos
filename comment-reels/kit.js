// Shared stage for the comment reels: layers, wax headlines, night washes, props, the closing question, scene changes.
// Words stay between y = 250 and y = 1250 (the Reels interface covers the rest).
import { layer, clear, line, fill, ellipse, handCircle, smooth, CAM, BOIL, W, H } from './crayon.js';
import { group, clearGroup, part, tube, curve } from './rig.js';
import { person } from './people.js';
import { PAL } from './pal.js';
import { clamp, lerp, hash, ss, eo, back } from '/core/lib.js';
export { line, fill, ellipse, handCircle, smooth, part, tube, curve, person, clamp, lerp, hash, ss, eo, back, W, H, BOIL };
export const K = PAL.crayon;
const BOOK = new Image(); BOOK.src = 'img/book.webp'; export const ready = BOOK.decode();
const TURN = 0.4;
export const pr = (t, a, b) => clamp((t - a) / (b - a));
export const on2 = t => Math.floor(t * 12) / 12;
const WASHES = { rose: [0.74, 0.27, 0.36], blood: [0.46, 0.10, 0.17], plum: [0.36, 0.20, 0.42], night: [0.15, 0.17, 0.33], deep: [0.10, 0.11, 0.20], teal: [0.10, 0.27, 0.30], earth: [0.33, 0.19, 0.17] };
export const BG = group(), P = group(), P2 = group(), WAX = layer(), WASH = layer(), TOP = layer(), TOPT = layer();
const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return { c, g: c.getContext('2d') }; };
const SA = mk(), SB = mk(), OUT = mk(), IMG = mk();
export const lo = (seed, e = {}) => ({ w: 7, col: K.ink, seed, ...e });
export const fo = (col, seed, e = {}) => ({ col, p: 0.8, gap: 9, w: 12, seed, over: 4, ...e });
export const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
export const rr = (x0, y0, x1, y1, r = 30) => { const o = []; [[x1 - r, y0 + r, -90], [x1 - r, y1 - r, 0], [x0 + r, y1 - r, 90], [x0 + r, y0 + r, 180]].forEach(([x, y, a]) => { for (let i = 0; i <= 5; i++) { const b = (a + i * 18) * Math.PI / 180; o.push([x + Math.cos(b) * r, y + Math.sin(b) * r]); } }); return o; };
export const blink = (t, ts, e) => ts.some(b => t > b && t < b + 0.13) ? 'sleep' : e;
// draw only inside a shape (portraits)
export function clipTo(C, poly, fn) { const L = [C.k, C.f, C.l]; L.forEach(({ g }) => { g.save(); g.beginPath(); poly.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.clip(); }); fn(); L.forEach(({ g }) => g.restore()); }

// —— words: Marhey, whole shaped words, boiling on twos; opens right → left ——
export function words(L, lines, ys, o = {}) {
  const g = L.g, size = o.size || 96, st = BOIL.step, seed = o.seed || 1, cx = o.cx ?? W / 2, pop = o.s ?? 1;
  if ((o.reveal ?? 1) <= 0 || pop <= 0.01) return;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = o.a ?? 1;
  g.font = `${o.weight || 700} ${size}px 'Marhey'`; g.direction = 'rtl'; g.textBaseline = 'middle'; g.textAlign = 'center'; g.lineJoin = 'round';
  const sp = g.measureText(' ').width, Ws = lines.map(l => l.split(' ').reduce((a, w) => a + g.measureText(w).width + sp, -sp));
  let budget = (o.reveal ?? 1) * Ws.reduce((a, b) => a + b, 0), tip = null;
  lines.forEach((l, i) => {
    const w = Ws[i], y = ys[i], right = o.right ?? cx + w / 2; let x = right;
    g.save(); const shown = clamp(budget / w); budget -= w;
    if (shown > 0 && (shown < 1 || !tip || i === lines.length - 1)) tip = [right - w * shown, y];
    if (shown < 1) { g.beginPath(); g.rect(right - w * shown - (shown > 0 ? 4 : 0), y - size, w * shown + size, size * 2); g.clip(); }
    if (shown > 0) l.split(' ').forEach((word, k) => {
      const ww = g.measureText(word).width, h = seed + i * 31 + k * 7, j = o.still ? 0.5 : 1.8;
      g.save(); g.translate(cx + (x - ww / 2 - cx) * pop + (hash(h + st * 1.3) - .5) * j, y + (hash(h + 5 + st * 2.1) - .5) * j);
      g.rotate((hash(h + 9) - .5) * (o.still ? 0.01 : 0.04)); g.scale(pop, pop);
      g.fillStyle = g.strokeStyle = o.col || K.white; g.fillText(word, 0, 0);
      if (o.stroke) { g.lineWidth = o.stroke; g.strokeText(word, 0, 0); }
      g.restore(); x -= ww + sp;
    });
    g.restore();
  });
  g.restore(); return tip;
}
// white wax headline: the wash runs off it. `in` = local time it pops in
export function head(lines, o = {}) { const s = o.t === undefined ? 1 : back(pr(o.t, o.in || 0, (o.in || 0) + 0.28)); return words(WAX, lines, lines.map((_, i) => (o.y ?? 360) + i * (o.lh ?? 142)), { size: 118, stroke: 7, seed: 21, ...o, s }); }

// —— light: a wet wash over the whole page, and a lamp that leaves the rest in the dark ——
let washCol, FX;
export function wash(col, yb = H + 60) {
  washCol = WASHES[col]; const g = WASH.g; g.setTransform(1, 0, 0, 1, 0, 0); g.beginPath(); g.moveTo(-60, -20); g.lineTo(W + 60, -20);
  for (let x = W + 60; x >= -60; x -= 14) g.lineTo(x, yb + 16 * Math.sin(x * 0.027 + 2) + 8 * Math.sin(x * 0.11) + 5 * Math.sin(x * 0.31));
  g.closePath(); g.fillStyle = 'rgba(0,0,0,0.88)'; g.fill();
  for (let k = 0; k < 22; k++) { const y = lerp(0, yb, (k + hash(k * 3.1)) / 22); g.strokeStyle = `rgba(0,0,0,${0.06 + 0.1 * hash(k * 2.3)})`; g.lineWidth = 4 + 9 * hash(k * 1.7); g.beginPath(); g.moveTo(-60, y); g.lineTo(W + 60, y + (hash(k) - .5) * 14); g.stroke(); }
}
export const lamp = (x, y, r, k) => { FX.lamp = [x / W, 1 - y / H, r, k]; };
export const floor = (col, y = 1120, seed = 40, p = 0.55) => fill(BG.f, rect(-30, y, W + 30, H + 30), fo(col, seed, { p, gap: 14, w: 17, ang: 0.12, over: 0 }));

// —— props ——
export function heart(C, x, y, s, seed, col = K.rose, e = {}) {
  if (s <= 0.02) return;
  part(C, smooth([[x, y - 10 * s], [x + 18 * s, y - 30 * s], [x + 40 * s, y - 14 * s], [x + 28 * s, y + 14 * s], [x, y + 38 * s], [x - 28 * s, y + 14 * s], [x - 40 * s, y - 14 * s], [x - 18 * s, y - 30 * s]], 4), fo(col, seed, { p: 0.95, gap: 6, w: 8, over: 2, ...e }), lo(seed + 1, { w: 5 }));
}
export function tear(C, x, y, s, seed) { if (s > 0.05) part(C, smooth([[x, y - 20 * s], [x + 11 * s, y + 4 * s], [x, y + 16 * s], [x - 11 * s, y + 4 * s]], 5), fo(K.sky, seed, { p: 1, gap: 4, w: 6, over: 0 }), lo(seed + 1, { w: 4 })); }
export function plate(C, x, y, s, seed, food) {
  if (s <= 0.03) return;
  part(C, ellipse(x, y, 74 * s, 24 * s, 28), fo(K.white, seed, { p: 1, gap: 6, w: 9, over: 1 }), lo(seed + 1, { w: 6 }));
  if (food) { part(C, smooth([[x - 46 * s, y - 2 * s], [x - 30 * s, y - 30 * s], [x, y - 42 * s], [x + 30 * s, y - 30 * s], [x + 46 * s, y - 2 * s], [x, y + 8 * s]], 5), fo(K.sun, seed + 2, { p: 0.95, gap: 6, w: 8, over: 1 }), lo(seed + 3, { w: 5 })); [[-16, -20], [12, -26], [22, -10]].forEach(([a, b], i) => part(C, handCircle(x + a * s, y + b * s, 8 * s, seed + 4 + i, 0, 12), fo(i % 2 ? K.leaf : K.orange, seed + 7 + i, { p: 1, gap: 4, w: 6, over: 0 }), null)); }
  else line(C.l, ellipse(x, y, 48 * s, 14 * s, 24), lo(seed + 10, { w: 4, col: K.lilac, p: 0.7 }));
}
export function steam(x, y, t, seed) { [-18, 14].forEach((d, i) => line(P.l, curve([[x + d, y], [x + d + 14 * Math.sin(on2(t) * 3 + i), y - 34], [x + d - 12 * Math.sin(on2(t) * 3 + i), y - 66], [x + d + 6, y - 96]]), lo(seed + i, { w: 6, col: K.white, p: 0.75 }))); }
export function clock(x, y, r, h, seed) {
  part(BG, handCircle(x, y, r, seed, 0, 32), fo(K.white, seed + 1, { p: 1, gap: 6, w: 9 }), lo(seed + 2, { w: 8 }));
  for (let i = 0; i < 12; i += 3) { const a = i * Math.PI / 6; line(BG.l, [[x + Math.cos(a) * r * .78, y + Math.sin(a) * r * .78], [x + Math.cos(a) * r * .92, y + Math.sin(a) * r * .92]], lo(seed + 3 + i, { w: 6 })); }
  [[h / 12, 0.48, 9], [h, 0.74, 6]].forEach(([u, l, w], i) => { const a = u * 6.283 - Math.PI / 2; line(BG.l, [[x, y], [x + Math.cos(a) * r * l, y + Math.sin(a) * r * l]], lo(seed + 20 + i, { w, p: 1, wob: 0.3, col: i ? K.rose : K.ink })); });
}
// a framed portrait: `who` is what person() draws, shown from the chest up
export function portrait(C, x, y, w, h, who, seed, o = {}) {
  const c = Math.cos(o.r || 0), n = Math.sin(o.r || 0), px = x, py = y - h / 2 - 60, q = pts => pts.map(([a, b]) => { const X = a + x - px, Y = b + y - py; return [px + X * c - Y * n, py + X * n + Y * c]; });
  line(C.l, q([[-w * 0.3, -h / 2 - 6], [0, -h / 2 - 60], [w * 0.3, -h / 2 - 6]]), lo(seed, { w: 6, col: K.sun }));
  part(C, q(rect(-w / 2 - 26, -h / 2 - 26, w / 2 + 26, h / 2 + 26)), fo(o.frame || K.sun, seed + 1, { p: 1, gap: 7, w: 11 }), lo(seed + 2, { w: 8 }));
  const inner = q(rect(-w / 2, -h / 2, w / 2, h / 2)); part(C, inner, fo(o.bg || K.blush, seed + 3, { p: 0.85, gap: 9, w: 13, over: 0 }), lo(seed + 4, { w: 6 }));
  if (who) { const s = h / 215, f = q([[0, h * 0.09 + 334 * s]])[0]; clipTo(C, inner, () => person(C, { x: f[0], y: f[1], s, r: o.r || 0, ...who })); line(C.l, [...inner, inner[0]], lo(seed + 5, { w: 7 })); }
}
export function photoBook(x, y, h, r = 0, s = 1) { const g = IMG.g, w = h * BOOK.width / BOOK.height; if (s <= 0.02) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.translate(x, y); g.rotate(r); g.scale(s, s); g.shadowColor = 'rgba(0,0,0,0.5)'; g.shadowBlur = 30; g.shadowOffsetY = 14; g.drawImage(BOOK, -w / 2, -h / 2, w, h); g.restore(); }

// —— the closing card, the same in every film: the question, an empty comment waiting for an answer, a small signature ——
export function ask(lines, col, o = {}) {
  return t => {
    wash(col); FX.vig = 0.55; const n = lines.length, y0 = n > 2 ? 335 : 385;
    lines.forEach((l, i) => head([l], { y: y0 + i * 146, size: o.size || 120, t, in: 0.05 + i * 0.22, seed: 21 + i * 9 }));
    const u = back(pr(t, 0.75, 1.05)), y = 845; if (u > 0.03) {
      part(P, rr(540 - 440 * u, y - 74 * u, 540 + 440 * u, y + 74 * u, 70 * u), fo(K.white, 900, { p: 1, gap: 7, w: 12 }), lo(901, { w: 9 }));
      part(P, smooth([[830, y + 66], [905, y + 66], [925, y + 122]], 3), fo(K.white, 902, { p: 1, gap: 6, w: 9, over: 0 }), lo(903, { w: 8 })); fill(P.f, rect(836, y + 48, 900, y + 74), fo(K.white, 904, { p: 1, gap: 5, w: 8, over: 0 }));
      if (t > 1.15 && Math.floor(t * 2.2) % 2 === 0) line(P.l, [[930, y - 40], [930, y + 40]], lo(906, { w: 8, col: K.rose, p: 1, wob: 0.2 }));
      if (t > 1.15) [0, 1, 2].forEach(k => part(P, handCircle(850 - k * 52, y + 4 - 14 * Math.max(0, Math.sin(on2(t) * 6 - k * 0.9)), 13, 907 + k, 0, 14), fo(K.lilac, 910 + k, { p: 1, gap: 4, w: 6, over: 0 }), null));
    }
    const v = back(pr(t, 1.5, 1.85)); photoBook(240, 1130, 290, -0.05, v);
    if (v > 0.05) { words(TOP, ['حكاية أمي'], [1085], { cx: 660, size: 84, stroke: 4, s: v, seed: 920 }); words(TOP, ['كتابٌ تكتبه أمّك بخطّ يدها'], [1180], { cx: 660, size: 50, weight: 500, stroke: 1.5, s: v, seed: 921 }); }
  };
}
export const askEv = n => [...Array.from({ length: n }, (_, i) => [0.05 + i * 0.22, 'write', { dur: 0.25 }]), [0.8, 'pop'], [1.55, 'paper', { dur: 0.35, pan: -0.4 }], [2.0, 'beat'], [3.2, 'beat'], [4.4, 'beat']];

// —— timeline: film = { dur, scenes: [[start, draw(t), 'cut'|'turn', [[t, type, opts]]]], amb } ——
export const events = f => ({ amb: f.amb || {}, ev: f.scenes.flatMap(([t0, , how, evs = []], i) => { const d = i && how !== 'cut' ? TURN * 0.5 : 0; return [...(d ? [{ t: t0, type: 'page' }] : []), ...evs.map(([t, type, o = {}]) => ({ t: +(t0 + d + t).toFixed(3), type, ...o }))]; }) });
function drawScene(comp, draw, t, seed) {
  CAM.x = W / 2; CAM.y = H / 2; CAM.s = 1; BOIL.amp = 1; FX = { vig: 0.35, lamp: [0.5, 0.5, 1, 0] };
  [BG, P, P2].forEach(clearGroup); [WAX, WASH, TOP, TOPT].forEach(clear); IMG.g.setTransform(1, 0, 0, 1, 0, 0); IMG.g.clearRect(0, 0, W, H);
  draw(Math.max(0, t));
  comp.paperCam(500 + seed * 700, 500, 1.6); comp.begin(); comp.crayon(WAX.c, { gain: 1.3 }); comp.wash(WASH.c, { color: washCol, resist: 0.97, edge: 1.2, gran: 0.6 });
  comp.group(BG); comp.group(P); comp.crayon(WAX.c, { gain: 1.3 });
  comp.image(IMG.c); comp.crayon(TOP.c, { gain: 1.2 }); comp.group(P2); comp.crayon(TOPT.c, { gain: 1.25 }); comp.finish({ ...FX, keep: WAX.c });
}
const snap = S => { S.g.setTransform(1, 0, 0, 1, 0, 0); S.g.drawImage(document.getElementById('gl'), 0, 0); };
export function frame(comp, f, t) {
  const SC = f.scenes; let i = SC.length - 1; while (t < SC[i][0] - 1e-6) i--;
  const [t0, draw, how] = SC[i], off = k => k && SC[k][2] !== 'cut' ? TURN * 0.5 : 0, u0 = (t - t0) / TURN;
  if (!i || how === 'cut' || u0 >= 1) return drawScene(comp, draw, t - t0 - off(i), i);
  drawScene(comp, SC[i - 1][1], t0 - SC[i - 1][0] - off(i - 1), i - 1); snap(SA); drawScene(comp, draw, 0, i); snap(SB);   // page turn over the spine
  const u = ss(u0), th = u * Math.PI / 2, c = Math.cos(th), sn = Math.sin(th), g = OUT.g, ex = W * c;
  g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(SB.c, 0, 0);
  const sh = g.createLinearGradient(ex, 0, ex + 160 * sn + 1, 0); sh.addColorStop(0, `rgba(10,5,15,${0.5 * sn})`); sh.addColorStop(1, 'rgba(10,5,15,0)'); g.fillStyle = sh; g.fillRect(ex, 0, 170, H);
  for (let x = 0; x < W; x += 6) { const hh = H * (1 + 0.1 * (x / W) * sn); g.drawImage(SA.c, x, 0, 6, H, x * c, (H - hh) / 2, 6 * c + 1, hh); }
  const sd = g.createLinearGradient(0, 0, ex + 1, 0); sd.addColorStop(0, 'rgba(10,5,15,0)'); sd.addColorStop(1, `rgba(10,5,15,${0.35 * sn})`); g.fillStyle = sd; g.fillRect(0, 0, ex, H);
  comp.begin(); comp.image(OUT.c); comp.finish({ vig: 0, emb: 0 });
}
export const fx = o => Object.assign(FX, o);
