// Small helpers served to the films as /core/lib.js (easing, hashing, 1-D noise, keyframe tracks)
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, u) => a + (b - a) * u;
export const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export const vnoise = x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash(i), hash(i + 1), u); };
export const ss = u => { u = clamp(u); return u * u * (3 - 2 * u); };
export const eo = u => 1 - Math.pow(1 - clamp(u), 3);
export const back = u => { u = clamp(u); const c = 1.9; return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); };
export const track = keys => t => {
  if (t <= keys[0][0]) return keys[0][1]; const n = keys.length;
  for (let i = 1; i < n; i++) if (t <= keys[i][0]) { const u = ss((t - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0])); return keys[i][1].map((v, k) => lerp(keys[i - 1][1][k], v, u)); }
  return keys[n - 1][1];
};
