# RETURN DAD post: plate -> soft dissolves between places -> grade -> captions coloured by speaker -> mux. usage: post.py plate.mp4 mix.wav out.mp4 [fps] [scale]
import sys, json, subprocess, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont
plate, mix, out = sys.argv[1:4]; FPS = int(sys.argv[4]) if len(sys.argv) > 4 else 60; K = float(sys.argv[5]) if len(sys.argv) > 5 else 1
E = json.load(open("shorts/return_dad/edit.json"))
pr = json.loads(subprocess.check_output(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=width,height", "-of", "json", plate]))["streams"][0]; W, H = pr["width"], pr["height"]; K = W / 1080
DIS = int(round(.13 * FPS)); cuts = {int(np.ceil(s["t0"] * FPS - 1e-6)) for s in E["shots"] if s["cut"]}
COL = {"narrator": (255, 255, 255), "clerk": (255, 128, 178), "max": (255, 224, 60), "dad": (255, 165, 60)}
# groups of one or two short words, never across a sentence or a speaker
G = []; w = E["words"]; i = 0
while i < len(w):
    a = w[i]; n = w[i + 1] if i + 1 < len(w) else None; t = a["t"]
    if n and n["s"] == a["s"] and t[-1] not in ".,?!" and len(t) + len(n["t"]) <= 9 and n["b"] - a["a"] < .62: G.append([a["a"], n["b"], t + " " + n["t"], a["who"]]); i += 2
    else: G.append([a["a"], a["b"], t, a["who"]]); i += 1
for g, h in zip(G, G[1:]): g[1] = min(h[0], g[1] + .28)
def font(px): return ImageFont.truetype("C:/Windows/Fonts/ariblk.ttf", px)
cache = {}
def cap(k):
    if k in cache: return cache[k]
    t = G[k][2].replace(",", "").rstrip("."); who = G[k][3]; big = who == "dad"; px = int((136 if big else 114) * K); f = font(px); st = max(2, int(18 * K))
    while f.getlength(t) > 940 * K: px = int(px * .93); f = font(px)
    b = f.getbbox(t, stroke_width=st); p = int(26 * K); im = Image.new("RGBA", (b[2] - b[0] + 2 * p, b[3] - b[1] + 2 * p), (0, 0, 0, 0)); d = ImageDraw.Draw(im); x, y = p - b[0], p - b[1]
    d.text((x, y + int(8 * K)), t, font=f, fill=(20, 10, 26, 150), stroke_width=st, stroke_fill=(20, 10, 26, 150)); d.text((x, y), t, font=f, fill=COL[who] + (255,), stroke_width=st, stroke_fill=(27, 18, 32, 255)); cache[k] = np.array(im); return cache[k]
x = np.arange(256) / 255; hi = np.clip((x - .85) / .15, 0, 1); curve = x - hi * (x - .85) * .25; LUT = []
for c in range(3): sh = np.clip(1 - x * 1.7, 0, 1) ** 1.5; LUT.append(np.clip((curve + sh * [-.022, 0, .05][c]) * .985 + .012, 0, 1) * 255)
LUT = np.stack(LUT, 1).round().astype(np.uint8)[:, None, :].reshape(1, 256, 3)
yy, xx = np.mgrid[0:H, 0:W]; vig = (1 - .13 * np.clip(((xx / W - .5) ** 2 * 1.5 + (yy / H - .46) ** 2) * 2.3 - .28, 0, 1)); vig = (vig * 256).astype(np.uint16)[..., None]
def grade(f): b = cv2.GaussianBlur(f, (0, 0), 1.3 * max(K, .4)); f = cv2.addWeighted(f, 1.55, b, -.55, 0); f = cv2.LUT(f, LUT); return (f.astype(np.uint16) * vig >> 8).astype(np.uint8)
# the two whip pans between the boxes get real directional blur, sized by the camera's speed
S13 = next(s for s in E["shots"] if s["id"].startswith("13")); wd = lambda n: next(q["a"] for q in E["words"] if q["s"] == 13 and q["t"].lower().startswith(n)); L13 = min(q["a"] for q in E["words"] if q["s"] == 13)
WH = [(wd("rich") - .2 - .04, .30), (wd("and") - .1 - .04, .32)]
def whip(t):
    for a, d in WH:
        u = (t - a) / d
        if 0 < u < 1: return 30 * u * u * (1 - u) ** 2 * 1.45 / d / FPS * 620 * K * .5 * 1.2
    return 0
rd = subprocess.Popen(["ffmpeg", "-v", "error", "-i", plate, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
wr = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-i", mix, "-map", "0:v", "-map", "1:a", "-c:v", "libx264", "-crf", "16", "-preset", "medium", "-pix_fmt", "yuv420p", "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", "-vf", "scale=out_color_matrix=bt709", "-af", "loudnorm=I=-14:TP=-1.5:LRA=9", "-ar", "48000", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", "-shortest", out], stdin=subprocess.PIPE)
prev = hold = None; st0 = f = 0
while True:
    b = rd.stdout.read(W * H * 3)
    if len(b) < W * H * 3: break
    fr = np.frombuffer(b, np.uint8).reshape(H, W, 3)
    if f in cuts and prev is not None: hold, st0 = prev, f
    o = fr
    if hold is not None and f - st0 < DIS: k = (f - st0 + 1) / (DIS + 1); k = k * k * (3 - 2 * k); o = cv2.addWeighted(hold, 1 - k, fr, k, 0)
    prev = fr; t = f / FPS; v = whip(t)
    if v > 3: n = int(v) | 1; o = cv2.blur(o, (n, 1))
    o = grade(o); k = next((j for j, g in enumerate(G) if g[0] - .02 <= t < g[1]), None)
    if k is not None:
        c = cap(k); age = t - G[k][0] + .02; u = min(1, age / .12); s = 1 + .16 * (1 - u) ** 2 * np.cos(u * 4) if u < 1 else 1.0
        if G[k][3] == "dad": s *= 1 + .05 * np.sin(age * 34)
        if abs(s - 1) > .002: c = cv2.resize(c, None, fx=s, fy=s, interpolation=cv2.INTER_LINEAR)
        h, w2 = c.shape[:2]; y0, x0 = int(1352 * K - h / 2), (W - w2) // 2; X0 = max(0, x0); c = c[:, X0 - x0:X0 - x0 + W]; a = c[..., 3:].astype(np.float32) / 255; o = o.copy(); R = o[y0:y0 + h, X0:X0 + c.shape[1]]; R[:] = (R * (1 - a) + c[..., :3] * a).astype(np.uint8)
    wr.stdin.write(o.tobytes()); f += 1
wr.stdin.close(); wr.wait(); print("frames", f, "captions", len(G), "longest", max(len(g[2]) for g in G))
