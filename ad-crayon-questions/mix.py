"""Sound for the ad: effects only (no voice, no music), one per action on screen. python mix.py events.json out.wav"""
import sys, json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
from scipy.ndimage import uniform_filter1d
SR = 48000; E = json.load(open(sys.argv[1])); D = E['dur']; N = int(D * SR); rng = np.random.default_rng(12)
def flt(x, f, kind, o=2): return sosfilt(butter(o, f, kind, fs=SR, output='sos'), x)
bp = lambda x, a, b: flt(x, [a, b], 'band'); lp = lambda x, a: flt(x, a, 'low'); hp = lambda x, a: flt(x, a, 'high')
nz = lambda d: rng.standard_normal(int(d * SR)); T = lambda d: np.arange(int(d * SR)) / SR
def fade(x, a=.004, b=.03):
    ia, ib = int(a * SR), min(len(x), int(b * SR)); x[:ia] *= np.linspace(0, 1, ia); x[-ib:] *= np.linspace(1, 0, ib); return x
def scratch(d, v=1.0, lo=1400, hi=6500):                # one crayon pass over toothy paper
    n = nz(d); r = SR // 180; g = uniform_filter1d((rng.random(len(n) // r + 2) ** 3).repeat(r)[:len(n)], r // 3)
    return fade((lp(bp(n, lo, hi), hi * .7) * (.3 + 1.7 * g) + bp(n, 300, 900) * .35) * np.sin(np.linspace(0, np.pi, len(n))) ** .5 * v * .2)
def strokes(d, rate, v=1.0, **k):
    out = np.zeros(int((d + .3) * SR)); t = 0
    while t < d: L = (.75 + .5 * rng.random()) / rate; s = scratch(L, v * (.6 + .4 * rng.random()), **k); i = int(t * SR); out[i:i + len(s)] += s[:len(out) - i]; t += L * 1.05
    return out
def pop(hi=0):
    t = T(.14); f = (520 if not hi else 760) * (1 + 1.1 * np.exp(-t / .018)); f = f[0] + f[-1] - f   # rising bubble
    return fade(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .035) * .42, .002)
def tick(): t = T(.05); return fade((np.sin(2 * np.pi * 1900 * t) * np.exp(-t / .007) + bp(nz(.05), 2000, 7000) * np.exp(-t / .004) * .5) * .22, .001, .01)
def click(): return np.concatenate([tick(), np.zeros(int(.05 * SR)), tick() * .7]) * 1.5
def thump():
    t = T(.5); f = 62 + 90 * np.exp(-t / .03); b = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .11)
    return fade(b * .95 + lp(nz(.5), 1500) * np.exp(-t / .03) * .7 + bp(nz(.5), 1500, 6000) * np.exp(-t / .012) * .25, .001)
def beat():
    a = T(.16); b = np.sin(2 * np.pi * (58 + 40 * np.exp(-a / .02)) * a) * np.exp(-a / .045) + np.sin(2 * np.pi * 150 * a) * np.exp(-a / .03) * .35; b = fade(b * .75, .003)
    return np.concatenate([b, np.zeros(int(.09 * SR)), b * .7])
def bounce(): t = T(.2); f = 130 + 130 * np.exp(-t / .02); return fade(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .05) * .5 + bp(nz(.2), 500, 2500) * np.exp(-t / .01) * .2, .001)
def paper(d): n = nz(d); c = (rng.random(len(n)) < .004) * rng.standard_normal(len(n)) * 4; return fade((hp(n, 900) * .16 + bp(c, 1500, 8000)) * np.sin(np.linspace(0, np.pi, len(n))) * .45)
def page():
    out = np.zeros(int(.8 * SR)); w = bp(nz(.38), 350, 5000) * np.sin(np.linspace(0, np.pi, int(.38 * SR))) ** 1.5 * .24
    t = T(.2); f = lp(nz(.2), 1700) * np.exp(-t / .025) * .6 + np.sin(2 * np.pi * 95 * t) * np.exp(-t / .05) * .3
    out[:len(w)] += w; i = int(.32 * SR); out[i:i + len(f)] += f; return out
def brush(d): n = nz(d + .15); return fade((lp(n, 1800) * .5 + bp(n, 1800, 5200) * .22) * np.sin(np.linspace(0, np.pi, len(n))) ** .7 * .32, .02, .1)
def petal(): return fade(bp(nz(.13), 700, 4000) * np.hanning(int(.13 * SR)) * .16)
mk = dict(write=lambda e: strokes(e['dur'], 11, .8), scribble=lambda e: strokes(e['dur'], 13, 1.25), pencil=lambda e: strokes(e['dur'], 8, .75, lo=2500, hi=9000), pop=lambda e: pop(e.get('hi', 0)), tick=lambda e: tick(), click=lambda e: click(), beat=lambda e: beat(),
          thump=lambda e: thump(), bounce=lambda e: bounce(), paper=lambda e: paper(e['dur']), page=lambda e: page(), brush=lambda e: brush(e['dur']), petal=lambda e: petal())
buf = np.zeros((N, 2))
for e in E['ev']:
    x = mk[e['type']](e); i = int(e['t'] * SR); p = (e.get('pan', 0) + 1) * np.pi / 4; n = min(len(x), N - i)
    if n > 0: buf[i:i + n] += x[:n, None] * np.array([np.cos(p), np.sin(p)]) * 1.414
t_ = np.arange(N) / SR; room = lp(rng.standard_normal(N), 650) * .11 * (.7 + .3 * np.sin(2 * np.pi * t_ / 6.1)) + bp(rng.standard_normal(N), 1500, 5000) * .004; buf[:, 0] += room; buf[:, 1] += np.roll(room, 1500)      # quiet room, so gaps are not dead
for t0 in np.arange(.6, D - .8, .95):                                                                       # sparrows outside the window
    if rng.random() < .7:
        for k in range(rng.integers(1, 4)):
            t = T(.09); c = fade(np.sin(2 * np.pi * np.cumsum(3900 + 1500 * np.sin(np.pi * t / .09)) / SR) * np.sin(np.pi * t / .09) * .085); i = int((t0 + k * .13) * SR); buf[i:i + len(c), 0] += c * .5; buf[i:i + len(c), 1] += c
buf[-int(.4 * SR):] *= np.linspace(1, 0, int(.4 * SR))[:, None]
k = np.sqrt(np.mean(buf ** 2)) * 9; buf = np.tanh(buf / k) * k                                             # round the transients so loudness can come up
sf.write(sys.argv[2], (buf / np.abs(buf).max() * .9).astype(np.float32), SR); print(sys.argv[2], D)
