"""RETURN DAD: check -> render -> finish -> inspect.   python build.py check|stills|render|finish|inspect|score|all
Run inside returns/. Needs Node, FFmpeg/FFprobe and requirements.txt. Captions use Arial Black (Windows font path in post.py)."""
import json, math, shutil, subprocess as sp, sys
from pathlib import Path
F, OUT, N, STEP = "shorts/return_dad", Path("out"), 2523, 240
NPX = shutil.which("npx") or "npx"; OUT.mkdir(exist_ok=True)
def run(a, **k): return sp.run([str(x) for x in a], check=True, **k)
def frames(p):
    r = sp.run(["ffprobe", "-v", "error", "-count_packets", "-select_streams", "v", "-show_entries", "stream=nb_read_packets", "-of", "csv=p=0", str(p)], capture_output=True, text=True)
    s = r.stdout.strip().strip(","); return int(s) if s.isdigit() else 0
def node(src, *a):
    js = OUT / (src + ".cjs"); run([NPX, "esbuild", f"{F}/{src}.ts", "--bundle", "--platform=node", f"--outfile={js}", "--log-level=error"])
    return run(["node", js, *a], capture_output=True, text=True, encoding="utf8").stdout
def check():
    run([NPX, "tsc", "--noEmit", "-p", "."]); print(node("check")); Path(F, "edit.json").write_text(node("check", "dump"), encoding="utf8")
    rig = [l for l in node("rig").splitlines() if "resting" not in l]; print("\n".join(rig))
def stills():  # one picture per shot at several moments: look at ALL of them
    for k in (8, 50, 93):
        p = OUT / f"k{k}.json"; p.write_text(json.dumps({"mids": True, "k": k / 100}))
        run([NPX, "remotion", "render", f"{F}/index.ts", "Mids", OUT / f"mids{k:02d}", f"--props={p}", "--sequence", "--image-format=jpeg", "--scale=0.4", "--gl=angle", "--concurrency=1", "--timeout=120000"])
def render():  # in chunks: every chunk is counted, a broken one is retried, finished ones are kept
    ch = OUT / "chunks"; ch.mkdir(exist_ok=True); run([NPX, "remotion", "bundle", f"{F}/index.ts", f"--out-dir={OUT / 'bundle'}"], stdout=sp.DEVNULL); L = []
    for a in range(0, N, STEP):
        b = min(N, a + STEP) - 1; p = ch / f"{a:04d}.mp4"; L.append(p)
        for _ in range(3):
            if frames(p) == b - a + 1: break
            sp.run([NPX, "remotion", "render", str(OUT / "bundle"), "ReturnDad", str(p), f"--frames={a}-{b}", "--crf=10", "--gl=angle", "--concurrency=2", "--timeout=120000", "--muted"], stdout=sp.DEVNULL)
        assert frames(p) == b - a + 1, f"chunk {a} failed"; print("ok", a, b, flush=True)
    (ch / "list.txt").write_text("".join(f"file '{p.name}'\n" for p in L)); run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", ch / "list.txt", "-c", "copy", OUT / "plate.mp4"]); assert frames(OUT / "plate.mp4") == N
def score(): run([sys.executable, f"{F}/score.py"])  # writes a NEW mix over public/return_dad/final_mix.wav
def finish():  # uses the published mix
    run([sys.executable, f"{F}/post.py", OUT / "plate.mp4", "public/return_dad/final_mix.wav", OUT / "master.mp4", 60])
    run(["ffmpeg", "-v", "error", "-y", "-i", OUT / "master.mp4", "-c:v", "libx264", "-crf", "21", "-preset", "slow", "-pix_fmt", "yuv420p", "-c:a", "copy", "-movflags", "+faststart", OUT / "Return-Dad.mp4"])
def inspect(p=None):  # frozen frames, one-frame jumps outside cuts, loop seam
    import cv2, numpy as np
    p = p or (OUT / "Return-Dad.mp4"); c = cv2.VideoCapture(str(p)); D = []; first = prev = None
    while True:
        ok, f = c.read()
        if not ok: break
        g = cv2.resize(f, (180, 320), interpolation=cv2.INTER_AREA).astype(np.float32)
        if prev is None: first = g
        else: D.append(float(np.abs(g - prev).mean()))
        prev = g
    D = np.array(D); cuts = {math.ceil(s["t0"] * 60 - 1e-6) for s in json.loads(Path(F, "edit.json").read_text(encoding="utf8"))["shots"]}
    bad = [round((i + 1) / 60, 2) for i in range(2, len(D) - 2) if D[i] > 3 * np.median(D[max(0, i - 4):i + 5]) + 1.2 and min(abs(i + 1 - k) for k in cuts) > 8]
    print(json.dumps({"frames": len(D) + 1, "frozen": int((D < .02).sum()), "jumps_outside_cuts_s": bad, "loop_difference": round(float(np.abs(prev - first).mean()), 2)}))
if __name__ == "__main__":
    s = sys.argv[1] if len(sys.argv) > 1 else "check"
    if s == "all": [f() for f in (check, render, finish, inspect)]
    elif s == "inspect": inspect(*sys.argv[2:3])
    else: {"check": check, "stills": stills, "render": render, "finish": finish, "score": score}[s]()
