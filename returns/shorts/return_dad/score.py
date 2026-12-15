# RETURN DAD · original score, scored to picture like a film cue, then the final mix.
# Every section starts ON a cut and its tempo is fitted so the next cut falls on a beat. The band stops dead for the two songs (a joke needs silence).
# in: edit.json (cuts), voice.wav, bed.wav (sound effects only)   out: public/return_dad/final_mix.wav + music.wav
import json, sys, wave
import numpy as np
from scipy.signal import butter, sosfilt, resample_poly
P = "public/return_dad/"; SR = 48000
E = json.load(open("shorts/return_dad/edit.json")); cut = {s["id"].split()[0]: s["t0"] for s in E["shots"]}; TOT = E["total"]; N = int(TOT * SR)
rng = np.random.default_rng(7); M = np.zeros((2, N + SR * 3))
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def filt(x, lo=None, hi=None, o=2):
    if lo: x = sosfilt(butter(o, lo, "highpass", fs=SR, output="sos"), x)
    if hi: x = sosfilt(butter(o, hi, "lowpass", fs=SR, output="sos"), x)
    return x
def put(x, t, g=1.0, pan=0.0):
    i = int(t * SR)
    if i < 0 or i >= M.shape[1]: return
    x = x[: M.shape[1] - i]; M[0, i:i + len(x)] += x * g * np.cos((pan + 1) * np.pi / 4) * 1.2; M[1, i:i + len(x)] += x * g * np.sin((pan + 1) * np.pi / 4) * 1.2
tt = lambda d: np.arange(int(d * SR)) / SR
def pizz(m, d=.45):   # plucked string section: three detuned strings, body knock
    t = tt(d); f = hz(m); x = sum(sum(np.sin(2 * np.pi * f * (1 + c) * h * t + h * c * 900) * np.exp(-t * (6 + 5.5 * h)) / h ** 1.25 for h in range(1, 9)) for c in (-.0016, 0, .0019))
    return (x / 3 + filt(rng.normal(size=len(t)), 300, 2400) * np.exp(-t * 90) * .5) * np.minimum(1, t * 700)
def bass(m, d=.5):
    t = tt(d); f = hz(m); return (np.sin(2 * np.pi * f * t) + .5 * np.sin(4 * np.pi * f * t) * np.exp(-t * 9) + .22 * np.sin(6 * np.pi * f * t) * np.exp(-t * 16)) * np.exp(-t * 4.2) * np.minimum(1, t * 350) * np.minimum(1, (d - t) * 60)
def marimba(m, d=.6):
    t = tt(d); f = hz(m); return (np.sin(2 * np.pi * f * t) * np.exp(-t * 7) + .35 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t * 26) + .12 * np.sin(2 * np.pi * f * 9.2 * t) * np.exp(-t * 60)) * np.minimum(1, t * 1500)
def box(m, d=1.6):
    t = tt(d); f = hz(m); return (np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * f * 2.005 * t) * np.exp(-t * 4) + .22 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 14)) * np.exp(-t * 2.6) * np.minimum(1, t * 900)
def reed(m, d, vib=5.4, bend=0.0):   # bassoon / clarinet colour
    t = tt(d); f = hz(m + bend * np.clip(t / d, 0, 1) ** 1.6) * (1 + .006 * np.sin(2 * np.pi * vib * t) * np.clip(t * 4 - .6, 0, 1)); ph = 2 * np.pi * np.cumsum(f) / SR
    return filt(sum(np.sin(ph * h) * a for h, a in [(1, 1), (2, .28), (3, .62), (4, .16), (5, .34), (7, .16), (9, .07)]), None, 2600) * np.minimum(1, t * 30) * np.minimum(1, (d - t) * 22) * .5
def brass(m, d, bend=0.0):
    t = tt(d); f = hz(m + bend * np.clip(t / d, 0, 1)); ph = 2 * np.pi * np.cumsum(np.full(len(t), 1.0) * f) / SR; x = sum(np.sin(ph * h) / h ** .85 for h in range(1, 13)); e = np.minimum(1, t * 28) * np.minimum(1, (d - t) * 18)
    return filt(x, None, 1900) * e * .42
def snap(): t = tt(.12); return filt(rng.normal(size=len(t)), 1400, 5200) * (np.exp(-t * 70) + .5 * np.exp(-((t - .012) * 400) ** 2)) * .9
def hat(o=False): t = tt(.22 if o else .06); return filt(rng.normal(size=len(t)), 7000) * np.exp(-t * (16 if o else 75)) * .5
def kick(): t = tt(.28); return np.sin(2 * np.pi * (48 * t + 34 * (1 - np.exp(-t * 34)) / 12)) * np.exp(-t * 13) * 1.2
def snare(): t = tt(.2); return (filt(rng.normal(size=len(t)), 900, 7500) * np.exp(-t * 24) * .8 + np.sin(2 * np.pi * 190 * t) * np.exp(-t * 32) * .5)
def wood(f=900): t = tt(.1); return np.sin(2 * np.pi * f * t) * np.exp(-t * 55)
def cym(d=1.4): t = tt(d); return filt(rng.normal(size=len(t)), 4200) * np.exp(-t * 3.4) * .5

def grid(a, b, bpm):  # tempo fitted to the section
    n = max(1, round((b - a) * bpm / 60)); return n, (b - a) / n
SW = .64  # swung eighths
def sneak(a, b, bpm=122, root=38, lift=0, lead=True):  # tiptoe comedy in D minor: walking bass, off-beat pizzicato, marimba question, finger snaps
    n, q = grid(a, b, bpm); walk = [0, 3, 5, 6, 7, 5, 3, 1]; mot = [(0, 12), (SW, 15), (1, 19), (2 + SW, 18), (3, 17), (4, 15), (4 + SW, 12), (6, 10), (6 + SW, 11), (7, 12)]
    for i in range(n):
        t = a + i * q; put(bass(root + walk[i % 8], q * .95), t, .62); put(snap(), t, .26 if i % 2 else 0, .25); put(hat(), t + SW * q, .16, -.3)
        for m in (12, 15, 19): put(pizz(root + 12 + m - 12 + lift, .2), t + SW * q, .16, -.35 + .1 * (m - 12))
    if lead:
        for k in range(0, n, 8):
            for u, m in mot:
                if k + u < n - .2: put(marimba(root + 24 + m), a + (k + u) * q, .34, .3); put(pizz(root + 24 + m, .25), a + (k + u) * q, .12, .35)
def show(a, b, bpm=132, root=43):  # game-show shop floor: G major, brass stabs on 1, four on the floor light
    n, q = grid(a, b, bpm); ch = [(0, 4, 7), (0, 4, 7), (5, 9, 12), (7, 11, 14)]
    for i in range(n):
        t = a + i * q; c = ch[(i // 2) % 4]; put(kick(), t, .5); put(snare(), t, .24 if i % 2 else 0); put(bass(root - 12 + c[0] + (7 if i % 2 else 0), q * .9), t, .55)
        for u in (0, .5): put(hat(u > 0 and i % 4 == 3), t + u * q, .2, .3)
        for m in c: put(pizz(root + 12 + m, .2), t + .5 * q, .17, -.3); put(pizz(root + 12 + m, .2), t, .08, .3)
        for j, u in enumerate((0, .5)): put(marimba(root + 24 + c[(i + j) % 3] + (12 if (i * 2 + j) % 5 == 4 else 0)), t + u * q, .26, .35)
        if i % 4 == 0: [put(brass(root + 12 + m, q * .42), t, .13, -.15) for m in c]
def grow(a, b, bpm, root, lvl):  # Monday / Tuesday / Wednesday: same tune, one step higher and busier each day
    n, q = grid(a, b, bpm); tune = [0, 4, 7, 9, 7, 4, 5, 2]
    for i in range(n):
        t = a + i * q; put(bass(root - 12 + [0, 7, 5, 7][i % 4], q * .9), t, .58); put(kick(), t, .36 + .07 * lvl); put(snare(), t, (.14 + .06 * lvl) if i % 2 else 0)
        for u, g in ((0, 1), (.5, .8)): put(marimba(root + 12 + tune[int(i * 2 + u * 2) % 8]), t + u * q, .32 * g, .25); lvl > 1 and put(pizz(root + 24 + tune[int(i * 2 + u * 2) % 8], .2), t + u * q, .16, -.3)
        for m in (4, 7, 12): put(pizz(root + m, .2), t + .5 * q, .15, -.35)
        if lvl > 2: put(brass(root + [0, 4, 7, 4][i % 4], q * .8), t, .14)
def chase(a, b, bpm=184, root=40):
    n, q = grid(a, b, bpm); run = [0, 2, 3, 5, 7, 8, 11, 12, 14, 12, 11, 8, 7, 5, 3, 2]
    for i in range(n):
        t = a + i * q; put(bass(root - 12 + [0, 7, 3, 6][i % 4], q * .8), t, .6); put(kick(), t, .42); put(snare(), t + .5 * q, .25); put(wood(1100 if i % 2 else 820), t, .2, .5)
        for u in range(2): put(pizz(root + 24 + run[(i * 2 + u) % 16], .18), t + u * .5 * q, .3, -.2 + .4 * u); put(marimba(root + 24 + run[(i * 2 + u) % 16]), t + u * .5 * q, .16, .3)
def lonely(a, b, bpm=84, root=57):  # music box + one tired reed, for the clearance bin
    n, q = grid(a, b, bpm); ar = [0, 7, 12, 15, 12, 7, 8, 3]
    for i in range(n * 2): put(box(root + 12 + ar[i % 8]), a + i * q / 2, .26, .25 * (-1) ** i)
    for k, (u, m, d) in enumerate([(0, 0, 1.9), (2, -2, 1.9), (4, -4, 1.4)]):
        if u + d <= n + .3: put(reed(root - 12 + m, d * q), a + u * q, .24, -.2)

c = cut; end = TOT
sneak(0, c["5"], 124); put(wood(700), c["5"] - .02, .5)                      # shop tiptoe until Max speaks
put(bass(38, .5), c["5"] + .02, .6); put(reed(50, .3), c["5"] + .04, .25); put(reed(49, .42, bend=-1.0), c["5"] + .42, .26)  # dry "uh-oh" under "He sings"
# 6: total silence under the song
n, q = grid(c["7"], c["8a"], 132)                                           # oom-pah aftermath
for i in range(n): put(bass(31 if i % 2 == 0 else 38, q * .7), c["7"] + i * q, .7); [put(pizz(55 + m, .18), c["7"] + (i + .5) * q, .24, -.3) for m in (0, 4, 7)]; put(marimba([67, 71, 74, 71][i % 4]), c["7"] + i * q, .28, .3)
sneak(c["8a"], c["8b"], 124, lead=False); sneak(c["8b"], c["9"], 118, 39, lead=False)
put(reed(51, .5, bend=-3), c["8c"] + .5, .3); sneak(c["9"], c["10"], 112, 38, lead=False); put(box(86), c["9"] + .5, .25)
put(bass(38, .5), c["10"] + .02, .6); put(pizz(62), c["10"] + .5, .4); put(pizz(61), c["10"] + .74, .4)
for i, (m, g) in enumerate([(50, .0), (49, -.0), (48, -2.5)]): put(brass(m, .2 if i < 2 else .55, bend=g), c["11b"] + i * .22, .3)  # wah wah waaah on the conveyor
show(c["12"], c["14"], 132)
for k in ("12",): put(cym(), c[k], .2)
grow(c["14"], c["15a"], 126, 55, 1); grow(c["15a"], c["15b"], 126, 55, 1); grow(c["15b"], c["15c"], 132, 57, 2); put(cym(), c["15b"], .12)
hold = c["15c"] + 1.0; grow(c["15c"], hold, 138, 59, 3); put(cym(), c["15c"], .16); put(reed(47, .75, bend=-1), hold + .06, .26)  # the band gives up when the couch is on the grill
chase(c["16"], c["17a"]); put(cym(), c["16"], .16)
lonely(c["17a"], c["18a"], 84); put(box(81), c["18a"] + .6, .3); lonely(c["18a"], c["18b"], 92, 59)
n, q = grid(c["18b"], c["18b"] + 1.0, 180)                                 # happy swell that climbs and never lands: cut off by the song
show(c["18b"], c["18b"] + 1.25, 144, 48); [put(brass(60 + m, .62, bend=2), c["18b"] + 1.25, .16) for m in (0, 4, 7)]
# 19: silence again
sneak(c["20"], end, 124, lead=False)

M = M[:, :N]
wet = np.zeros_like(M)                                                        # small wooden room
for d, g, sw in [(.017, .30, 0), (.029, .26, 1), (.041, .20, 0), (.063, .15, 1), (.089, .10, 0), (.127, .07, 1)]:
    k = int(d * SR); wet[:, k:] += (M[::-1] if sw else M)[:, :-k] * g
M = M + np.stack([filt(w, 250, 5200) for w in wet])
for a, b in ((c["6"], c["7"]), (c["19"], c["20"])):                          # hard band stop
    i, j = int((a - .02) * SR), int(b * SR); r = int(.05 * SR); M[:, i - r:i] *= np.linspace(1, 0, r); M[:, i:j] = 0
M /= np.abs(M).max() + 1e-9; M = np.tanh(M * 1.5) / np.tanh(1.5)

def rd(p):
    w = wave.open(p); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, w.getnchannels()).T / 32768; g = np.gcd(SR, w.getframerate()); x = resample_poly(x, SR // g, w.getframerate() // g, axis=1); x = np.vstack([x, x])[:2] if x.shape[0] == 1 else x
    o = np.zeros((2, N)); m = min(N, x.shape[1]); o[:, :m] = x[:, :m]; return o
V, S = rd(P + "voice.wav"), rd(P + "bed.wav")
V = np.stack([filt(v, 75) for v in V]); pres = filt(V[0], 2600, 6500); V = V + .22 * pres                    # clear consonants on phone speakers
act = lambda x: np.sqrt(np.mean(x[:, np.abs(x).max(0) > .02] ** 2)) if (np.abs(x) > .02).any() else 1
e = np.sqrt(np.convolve(V.mean(0) ** 2, np.ones(int(.05 * SR)) / int(.05 * SR), "same")); e = np.clip(e / (np.percentile(e[e > 1e-3], 70) + 1e-9), 0, 1)
a_, r_ = np.exp(-1 / (.012 * SR)), np.exp(-1 / (.22 * SR)); es = e[::48]; y = 0.0; du = np.empty(len(es)); A, B = a_ ** 48, r_ ** 48
for i, v in enumerate(es): y = (A if v > y else B) * (y - v) + v; du[i] = y
duck = np.repeat(du, 48)[:N]; duck = np.pad(duck, (0, N - len(duck)), mode="edge")
V *= 10 ** (-17 / 20) / act(V); MG = float(sys.argv[1]) if len(sys.argv) > 1 else -25; Mu = M * 10 ** (MG / 20) / act(M) * (1.75 - .85 * duck)   # ducks ~6 dB while somebody speaks
Sg = S * (10 ** (-5 / 20) / (np.abs(S).max() + 1e-9)) * (1 - .25 * duck)
mix = V + Mu + Sg; mix = np.where(np.abs(mix) < .7, mix, np.sign(mix) * (.7 + .28 * np.tanh((np.abs(mix) - .7) / .28)))
def wr(p, x): w = wave.open(p, "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype("<i2").T.tobytes()); w.close()
wr(P + "final_mix.wav", mix); wr(P + "music.wav", Mu); db = lambda x: 20 * np.log10(act(x) + 1e-9); print(f"voice {db(V):.1f} dB  music {db(Mu):.1f} dB  sfx peak {20*np.log10(np.abs(Sg).max()+1e-9):.1f} dB  len {N/SR:.2f}s")
