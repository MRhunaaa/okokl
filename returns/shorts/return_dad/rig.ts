// rig audit on every frame: reach, joint jumps, wrist twist, elbow fold, leg reach. Prints the worst value per shot, person and fault.
import { SHOTS, endOf } from "./shots";
import { LOOKS, anchors, wrist } from "./toon";
const hyp = Math.hypot, out: string[] = []; let frames = 0;
for (let i = 0; i < SHOTS.length; i++) { const s = SHOTS[i], d = endOf(i) - s.t0, f0 = Math.ceil(s.t0 * 60), f1 = Math.ceil(endOf(i) * 60), W = new Map<string, [number, number]>(), P = new Map<string, number[][]>();
  const say = (k: string, v: number, t: number, lim: number) => { if (v > lim && v > (W.get(k)?.[0] ?? 0)) W.set(k, [v, t]); };
  for (let f = f0; f < f1; f++) { const t = f / 60 - s.t0; frames++; s.cast(t, d).forEach((a, n) => { const L = LOOKS[a.who], p = a.pose, A = anchors(L, p), id = a.who + n, w = L.w;
    for (const q of ["L", "R"] as const) { const sg = q === "L" ? -1 : 1, T = p[q] ?? [sg * 98 * w, -22], g = [A.hip[0] + T[0], A.hip[1] + T[1]], J = A[q], H = q === "L" ? p.hL : p.hR, pr = q === "L" ? p.propL : p.propR, an = q === "L" ? p.aL : p.aR;
      const kk = id + q + "T", pg = P.get(kk)?.[0]; P.set(kk, [T as number[]]); if (pg && hyp(T[0] - pg[0], T[1] - pg[1]) < 0.4) say(`${id} ${q} resting hand off target (${T.map((v) => v.toFixed(0))})`, hyp(J.e[0] - g[0], J.e[1] - g[1]), t, 14);
      const u = [J.S[0] - J.k[0], J.S[1] - J.k[1]], v = [J.e[0] - J.k[0], J.e[1] - J.k[1]], lu = hyp(...u as [number, number]), lv = hyp(...v as [number, number]), fold = (Math.acos(Math.max(-1, Math.min(1, (u[0] * v[0] + u[1] * v[1]) / (lu * lv || 1)))) * 180) / Math.PI;
      say(`${id} ${q} elbow folded under 35`, 180 - fold, t, 145);
      const fa = Math.atan2(v[1], v[0]) + Math.PI / 2, use = pr ? pr.a : an; if (use !== undefined && !pr) { let x = ((wrist(use, fa) - fa) * 180) / Math.PI; x = Math.abs(((x + 540) % 360) - 180); say(`${id} ${q} wrist twist ${H}`, x, t, 70); } }
    if (p.legs !== false) for (const z of [0, 1]) { const ft = p.feet?.[z]; if (ft && !p.sit) { const l = hyp(ft[0] + Math.sin(ft[2]) * 24 - (A.hip[0] + (z ? 1 : -1) * (p.side ? 9 : 34) * w), ft[1] - Math.cos(ft[2]) * 24 - A.hip[1] + 4); say(`${id} leg ${z} overstretch`, l - 106.4, t, 7); } }
    const j = [A.head, A.L.S, A.L.k, A.L.e, A.R.S, A.R.k, A.R.e], nm = ["head", "L sh", "L elbow", "L hand", "R sh", "R elbow", "R hand"], h = P.get(id) ?? []; h.push(j.flat()); if (h.length > 3) h.shift(); P.set(id, h);
    if (h.length === 3) nm.forEach((k, m) => { const D = (a: number, b: number) => hyp(h[b][m * 2] - h[a][m * 2], h[b][m * 2 + 1] - h[a][m * 2 + 1]), ac = hyp(h[2][m * 2] - 2 * h[1][m * 2] + h[0][m * 2], h[2][m * 2 + 1] - 2 * h[1][m * 2 + 1] + h[0][m * 2 + 1]); say(`${id} ${k} jump`, D(1, 2), t, 34); say(`${id} ${k} jerk`, ac, t, 14); }); }); }
  for (const [k, [v, t]] of W) out.push(`${s.id.padEnd(14)} ${k.padEnd(34)} ${v.toFixed(0).padStart(4)}  at ${(s.t0 + t).toFixed(2)}`); }
console.log(out.join("\n")); console.log("frames", frames, "faults", out.length);
