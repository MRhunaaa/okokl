// RETURN DAD · the film as data. Every pose and camera is a pure function of time in SECONDS, so it renders smooth at any frame rate.
// Motion model: human reaches are minimum-jerk curves (10x^3-15x^4+6x^5) on slightly curved paths; the hips lead, chest, head and hands follow with a lag;
// walks plant the feet (no sliding) and lift with a heel strike and a toe-off; breath, weight shift, blinks and eye darts run under everything.
import TIMING from "./timing.json";
import ENV from "./env.json";
import { HIP, U, LOOKS, anchors, type Face, type Pose, type V2, type Who } from "./toon";
import { X, COUNTER } from "./sets";

const { sin, cos, PI, min, max, abs, exp, floor, hypot } = Math;
type W3 = { w: string; start: number; end: number };
const T = TIMING as unknown as { total: number; shots: { id: number; who: string; start: number; end: number; words: W3[] }[] };
export const TOTAL = T.total + 0.45;
export const WORDS = T.shots.flatMap((s) => s.words.map((w) => ({ t: w.w, a: w.start, b: w.end, who: s.who, s: s.id })));
const at = (s: number, w?: string, n = 1) => { const sh = T.shots[s - 1]; if (!w) return sh.start; const q = sh.words.filter((v) => v.w.toLowerCase().startsWith(w.toLowerCase()))[n - 1]; if (!q) throw new Error(`no word ${w}#${n} in line ${s}: ${sh.words.map((v) => v.w).join(" ")}`); return q.start; };

// ---------------- motion maths ----------------
const cl = (x: number) => min(1, max(0, x));
export const mj = (x: number) => { const t = cl(x); return t * t * t * (10 - 15 * t + 6 * t * t); };
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
/** value track: start value, then [start, duration, value, overshoot?]. Small damped settle after a fast move, like muscle braking a limb */
type Key<V> = [number, number, V, number?];
const k1 = (t: number, v: number, ...ks: Key<number>[]) => { let a = v; for (const [t0, d, b, os = 0.05] of ks) { if (t < t0) break; const x = (t - t0) / d, u = t - t0 - d * 0.92; a = a + (b - a) * (mj(x) + (u > 0 ? os * sin(u * 15) * exp(-u * 7) : 0)); } return a; };
/** hand track: same, on a slightly curved path (arc = side bow, part of the distance) */
const k2 = (t: number, v: V2, ...ks: Key<V2>[]): V2 => { let a = v; for (const [t0, d, b, os = 0.05] of ks) { if (t < t0) break; const x = (t - t0) / d, u = t - t0 - d * 0.92, q = mj(x) + (u > 0 ? os * sin(u * 15) * exp(-u * 7) : 0), dx = b[0] - a[0], dy = b[1] - a[1], bow = 0.14 * sin(PI * mj(x)) * (dx >= 0 ? 1 : -1); a = [a[0] + dx * q + dy * bow, a[1] + dy * q - dx * bow]; } return a; };
const n1 = (t: number, s: number) => (sin(t * 1.31 + s * 5.1) + 0.6 * sin(t * 2.17 + s * 9.7) + 0.35 * sin(t * 3.71 + s * 3.3)) / 1.95; // smooth, never-repeating drift
const hash = (i: number) => { const x = sin(i * 127.1 + 311.7) * 43758.5453; return x - floor(x); };
const env = (t: number) => { const E = (ENV as unknown as { hz: number; e: number[] }), x = t * E.hz, i = floor(x), f = x - i, g = (j: number) => E.e[min(E.e.length - 1, max(0, j))]; return lerp(g(i), g(i + 1), f); };
const speaking = (T0: number, who: string) => T.shots.some((s) => s.who === who && T0 >= s.start - 0.02 && T0 <= s.end + 0.04);

// ---------------- life under every pose ----------------
type Opt = { seed: number; abs: number; voice?: string; calm?: number; sit?: boolean };
export function alive(p: Pose, o: Opt): Pose {
  const t = o.abs, s = o.seed, q = 1.5 * (0.45 + 0.55 * (o.calm ?? 1)), I = 1.55, f = { ...(p.face ?? {}) }, bz = (t * 0.3 + s * 0.31) % 1, br = bz < 0.4 ? -cos((PI * bz) / 0.4) : cos((PI * (bz - 0.4)) / 0.6), w = n1(t * 0.55 * I, s);
  // blink every 2-4.5 s: 70 ms down, 110 ms up
  let next = 0.7 + 1.3 * hash(s), lid = 0; for (let i = 0; next < t + 0.3; i++) { const d = t - next; if (d > -0.08 && d < 0.14) lid = max(lid, d < 0 ? mj((d + 0.08) / 0.08) : 1 - mj(d / 0.14)); next += 2 + 2.5 * hash(s * 7 + i); }
  if ((f.eyes ?? "open") === "open") { f.lid = max(f.lid ?? 0, lid * 0.98); const j = floor(t * 1.4 + s), e = (n: number) => (hash(n * 3.7 + s) - 0.5) * 0.16, x = cl(((t * 1.4 + s) % 1) / 0.08); f.look = [(f.look?.[0] ?? 0) + lerp(e(j - 1), e(j), x), (f.look?.[1] ?? 0) + lerp(e(j + 40), e(j + 41), x) * 0.6]; }
  let nod = 0, beat = 0; if (o.voice && speaking(t, o.voice)) { const v = env(t); f.mouth = f.mouth === "sing" ? "sing" : v > 0.12 ? "open" : f.mouth ?? "line"; f.open = min(1, v * 1.15); nod = env(t - 0.06) * 5; beat = env(t - 0.1) * 6; f.brow = (f.brow ?? 0) + 0.35 * env(t - 0.03); }
  const hx = (p.hipX ?? 0) + (p.side || p.sit ? 0 : 8 * w * q), dip = p.side || p.sit || p.legs === false ? 0 : (1.5 + 2.2 * w * w + 0.8 * br) * q, lag = p.side ? 0 : n1((t * 0.55 - 0.1) * I, s) * 8 * q, add = (h: V2 | undefined, side: number): V2 | undefined => h && [h[0] + (lag - 8 * w * q) * 0.9 + 5.2 * n1(t * 0.95 * I + side, s + 2) * q, h[1] - 3 * br * q + 5 * n1(t * 1.1 * I, s + side + 4) * q - (side > 0 ? beat : beat * 0.5)];
  return { ...p, t: t * 30, face: f, hipX: hx, hip: (p.hip ?? HIP) + dip, lean: (p.lean ?? 0) - 0.036 * n1((t * 0.55 - 0.06) * I, s) * q + 0.014 * n1(t * 1.2 * I, s + 3) * q, stretch: (p.stretch ?? 1) * (1 + 0.017 * br), head: [(p.head?.[0] ?? 0) + 4.2 * n1(t * 0.7 * I - 0.12, s) * q, (p.head?.[1] ?? 0) - 1.8 * br + nod], headA: (p.headA ?? 0) + (0.052 * n1(t * 0.85 * I, s + 6) + 0.022 * n1((t * 0.55 - 0.12) * I, s) + 0.005 * nod) * q, L: add(p.L, -1), R: add(p.R, 1) };
}

/** planted side walk / run. dist = metres already walked; returns hip, feet, arm swing. S = ground covered in one stance (u) */
export const gait = (dist: number, s: number, dir: 1 | -1, run = false): Pose => { const S = run ? 122 : 70, duty = run ? 0.36 : 0.62, cyc = (S / duty) * U * s, ph = dist / cyc;
  const foot = (o: number): [number, number, number] => { const p = (((ph + o) % 1) + 1) % 1; if (p < duty) { const x = p / duty; const heel = x < 0.16 ? -0.32 * (1 - x / 0.16) : x > 0.7 ? 0.62 * mj((x - 0.7) / 0.3) : 0; return [dir * (S / 2 - S * x), -12 - abs(heel) * 11, dir * heel]; } const x = (p - duty) / (1 - duty), q = mj(x); return [dir * (-S / 2 + S * q), -12 - 7 - (run ? 60 : 19) * sin(PI * Math.pow(x, 0.8)), dir * lerp(0.62 + (run ? 0.5 : 0) * sin(PI * x), -0.32, q)]; };
  const a = cos(ph * 2 * PI), bob = cos(ph * 4 * PI + (run ? 1.2 : 0.35));
  return { side: dir, hip: HIP + (run ? 18 : 6) + bob * (run ? 8 : 3.5), feet: [foot(0.5), foot(0)], lean: dir * (run ? 0.17 : 0.045) + 0.012 * a, head: [dir * 3, -bob * (run ? 3.5 : 1.6)], headA: -dir * (run ? 0.08 : 0.02), ...(() => { const arm = (near: boolean): V2 => { const f = near ? -a : a, S0 = near ? -56 * dir : 40 * dir; return run ? [S0 + dir * (8 + 58 * f), -84 - 30 * f] : [S0 + dir * (3 + 27 * f), -16 - 9 * max(0, f)]; }, N = arm(true), F = arm(false); return dir === 1 ? { L: N, R: F } : { L: F, R: N }; })(), hL: run ? "fist" : "relax", hR: run ? "fist" : "relax", bL: dir, bR: -dir as 1 | -1 }; };

// ---------------- scene types ----------------
export type V3 = [number, number, number];
export type Actor = { who: Who; at: V3; pose: Pose; sc?: number; back?: boolean };
export type Cam = { pos: V3; tgt: V3; fov: number; roll?: number };
export type Fx = { sign?: boolean; belt?: number; flaps?: number; beam?: { from: V3; to: V3; w: number }; notes?: { at: V3; t: number; n?: number; s?: number; dir?: V3 }; cereal?: { at: V3; t: number; dir: V3; s?: number }; smoke?: { at: V3; s: number; t: number; rise?: number }; grill?: { at: V3; s: number; fire: number }; couch?: { at: V3; s?: number; ry?: number; rz?: number }; paper?: { at: V3; burn: number; ry?: number }; bowl?: V3 | null; carts?: { at: V3; ry?: number; s?: number }[]; stars?: { at: V3; t: number }; lines?: number; ring?: { at: V3; t: number; n?: number }; bills?: { at: V3; t: number }; confetti?: { at: V3; t: number }; shake?: number };
export type Shot = { id: string; t0: number; place: keyof typeof X; cam: (t: number, d: number) => Cam; cast: (t: number, d: number) => Actor[]; fx?: (t: number, d: number) => Fx; cut?: "dis" };

/** world point of a hand (or the head) of an actor, for beams, sparks and contact checks */
export const worldOf = (a: Actor, part: "L" | "R" | "head"): V3 => { const L = LOOKS[a.who], A = anchors(L, a.pose), p = part === "head" ? A.head : A[part].e, s = L.s * (a.sc ?? 1) * U; return [a.at[0] + p[0] * s, a.at[1] - p[1] * s, a.at[2]]; };
const glide = (a: Cam, b: Cam, t: number, d: number): Cam => { const x = cl(t / d), k = lerp(x, mj(x), 0.55), v = (p: V3, q: V3): V3 => [lerp(p[0], q[0], k), lerp(p[1], q[1], k), lerp(p[2], q[2], k)]; return { pos: v(a.pos, b.pos), tgt: v(a.tgt, b.tgt), fov: lerp(a.fov, b.fov, k), roll: lerp(a.roll ?? 0, b.roll ?? 0, k) }; };
const S = X.store, TOP = COUNTER.top, A4 = X.aisle, BN = X.bin, HO = X.house, LO = X.lot;
const SIT = -22; // hips above the seat
const legSwing = (t: number, s = 0): [number, number, number][] => [[-40 + 5 * sin(t * 3.1 + s), 92 - 7 * abs(sin(t * 3.1 + s)), 0.16 * sin(t * 3.1 + s)], [40 + 5 * sin(t * 3.1 + s + 2), 92 - 7 * abs(sin(t * 3.1 + s + 2)), 0.16 * sin(t * 3.1 + s + 2)]];
const DADSEAT: V3 = [S + 0.56, TOP + 0.07, 0.52], MAXAT: V3 = [S - 0.76, 0, 0.95], DEBAT: V3 = [S - 0.27, 0, -0.78], DEBDESK: V3 = [S - 0.46, 0.06, -0.72];

// ================= the desk scene used by the first and the last shot: t runs from -1.6 (last shot) through 0 (frame 0) =================
const desk = (t: number, abst: number): Actor[] => {
  const wave = k1(t, 0, [-0.75, 0.5, 1]), sw = wave * sin((t + 0.4) * 9.5);
  return [
    { who: "clerk", at: DEBDESK, pose: alive({ over: true, lean: k1(t, -0.02, [-0.5, 0.5, 0.07]), headA: k1(t, -0.05, [-0.4, 0.5, -0.04]), R: k2(t, [84, -78], [-0.6, 0.5, [126, -196]], [1.25, 0.5, [112, -120]]), aR: 0, propR: { p: "scanner", a: k1(t, 0.2, [-0.6, 0.5, 0.62], [1.25, 0.5, 0.3]), s: 1.15 }, L: k2(t, [-60, -62], [-0.3, 0.5, [-66, -50]]), hL: "relax", face: { lid: 0.46, look: [k1(t, 0.1, [-0.5, 0.25, 0.7]), -0.1], mouth: "line", brow: k1(t, 0.3, [-0.5, 0.3, -0.1]) } }, { seed: 3, abs: abst, voice: "clerk" }) },
    { who: "dad", at: DADSEAT, pose: alive({ over: true, sit: true, hip: SIT, feet: legSwing(t), lean: 0.05 * sin(t * 3.1) + 0.03, headA: 0.1 * sin(t * 2.2 + 0.4), R: k2(t, [84, -30], [-0.75, 0.5, [134, -196]]).map((v, i) => v + (i ? 0 : 17 * sw)) as V2, hR: "open", aR: 0.1 + 0.34 * wave * sin((t + 0.34) * 9.5), L: [-92, -8], hL: "relax", aL: 0.2, sticker: "barcode", face: { eyes: t > 0.85 ? "arc" : "open", mouth: "grin", open: 0.55 + 0.2 * sin(t * 4), look: [-0.2, 0.1], brow: 0.5 } }, { seed: 5, abs: abst }) },
    { who: "max", at: MAXAT, pose: alive({ R: k2(t, [80, -78], [0.9, 0.5, [92, -104]]), propR: { p: "receipt", k: 1.0 }, aR: 0, L: [-74, -20], hL: "relax", headA: -0.03, face: { lid: 0.42, look: [k1(t, 0, [0.95, 0.12, 0.6], [1.7, 0.12, 0]), 0], mouth: "line", brow: -0.1 } }, { seed: 8, abs: abst, calm: 0.7 }) },
  ];
};
const deskCam = (t: number): Cam => glide({ pos: [S + 0.5, 1.46, 5.5], tgt: [S - 0.03, 1.16, 0], fov: 45 }, { pos: [S - 0.5, 1.4, 5.0], tgt: [S - 0.05, 1.18, 0], fov: 45 }, t + 1.6, 3.8);
const deskFx = (t: number): Fx => { const A = desk(t, t + 2), h = worldOf(A[1], "head"), g = worldOf(A[0], "R"); return { belt: 0, beam: t > -0.12 && t < 1.25 ? { from: [g[0] + 0.11, g[1] + 0.17, g[2] + 0.06], to: [h[0] - 0.02, h[1] + 0.22 + 0.07 * sin(t * 11), h[2] + 0.03], w: 0.34 } : undefined }; };

const face = (f: Face) => f;
const t2b = at(3, "He's"), t3b = at(3, "returning") - 0.18;

export const SHOTS: Shot[] = [
  // 1 "In this town, kids can return their parents."
  { id: "1 hook", t0: 0, place: "store", cam: (t) => deskCam(t), cast: (t) => desk(t, t + TOTAL), fx: (t) => deskFx(t) },

  // 2 "You just need the receipt."  the receipt never ends; behind him more kids queue with parents in shopping carts
  { id: "2 queue", t0: at(2) - 0.04, place: "store", cam: (t, d) => glide({ pos: [S + 2.2, 1.12, 6.2], tgt: [S + 2.72, 0.98, 0.4], fov: 43 }, { pos: [S + 2.62, 1.0, 5.8], tgt: [S + 2.62, 0.94, 0.4], fov: 45 }, t, d),
    cast: (t) => { const a = t + at(2); return [
      { who: "gramps", at: [S + 3.74, 0.56, -0.45], pose: alive({ sit: true, legs: false, hip: SIT, L: [-60, -70], R: [60, -66], hL: "fist", hR: "fist", over: true, face: { mouth: "frown", browA: -0.2, lid: 0.3, look: [-0.5, 0.2] } }, { seed: 12, abs: a }) },
      { who: "kid", at: [S + 3.1, 0, -0.42], pose: alive({ R: [84, -74], hR: "grip", L: [-72, -22], lean: 0.05, face: { look: [-0.7, 0], mouth: "smile" } }, { seed: 14, abs: a }) },
      { who: "mom", at: [S + 2.74, 0.56, 1.05], pose: alive({ sit: true, legs: false, hip: SIT, L: [-84, -76], R: k2(t, [84, -76], [0.5, 0.3, [84, -92]], [0.75, 0.2, [84, -76]]), hL: "grip", hR: "grip", over: true, headA: k1(t, 0, [0.35, 0.4, -0.12]), face: { lid: 0.35, look: [k1(t, 0.2, [0.35, 0.15, -0.8]), 0], mouth: "frown", browA: 0.16 } }, { seed: 16, abs: a }) },
      { who: "max", at: [S + 1.9, 0, 1.62], pose: alive({ R: k2(t, [70, -60], [0.02, 0.45, [84, -172]]), aR: 0, propR: { p: "receipt", k: k1(t, 0.5, [0.25, 0.75, 2.15, 0.03]) }, L: [-72, -24], face: { lid: 0.36, look: [0, 0], mouth: "line" } }, { seed: 8, abs: a, calm: 0.7 }) },
    ]; }, fx: () => ({ carts: [{ at: [S + 2.74, 0, 1.0], s: 1 }, { at: [S + 3.74, 0, -0.5], s: 1 }] }) },

  // 3 "This is Max. He's seven." / "He is returning his dad."
  { id: "3a max", t0: at(3) - 0.04, place: "store", cam: (t, d) => glide({ pos: [S - 1.3, 1.02, 3.15], tgt: [S - 0.79, 0.77, 0.95], fov: 35 }, { pos: [S - 1.02, 0.98, 2.8], tgt: [S - 0.79, 0.79, 0.95], fov: 34 }, t, d),
    cast: (t) => [{ who: "max", at: MAXAT, pose: alive({ R: [60, -64], L: [-70, -20], aR: 0, propR: { p: "receipt", k: 1 }, headA: k1(t, 0.08, [0.15, 0.4, -0.04]), face: face({ lid: k1(t, 0.1, [0.5, 0.25, 0.44]), look: [k1(t, 0.5, [0.2, 0.1, 0]), 0], mouth: "line", browA: -0.05 }) }, { seed: 9, abs: t + at(3), calm: 0.7 }) }] },
  { id: "3b dad", t0: t3b, place: "store", cam: (t, d) => glide({ pos: [S + 1.2, 1.5, 3.55], tgt: [S + 0.56, 1.46, 0.4], fov: 39 }, { pos: [S + 0.7, 1.55, 3.0], tgt: [S + 0.56, 1.5, 0.4], fov: 37 }, t, d),
    cast: (t) => [{ who: "dad", at: DADSEAT, pose: alive({ sit: true, hip: SIT, feet: legSwing(t, 1), lean: k1(t, -0.06, [0.1, 0.45, 0.07]), headA: k1(t, -0.08, [0.16, 0.45, 0.13]), R: k2(t, [78, -20], [0.12, 0.4, [108, -128]]), hR: "thumb", aR: k1(t, 1.2, [0.12, 0.4, 0.04]), L: k2(t, [-78, -20], [0.2, 0.4, [-108, -124]]), hL: "thumb", aL: k1(t, -1.2, [0.2, 0.4, -0.04]), sticker: "barcode", face: { eyes: t > 0.55 ? "arc" : "open", mouth: "grin", open: k1(t, 0.2, [0.2, 0.3, 0.95]), brow: 0.6 } }, { seed: 5, abs: t + t3b }) }] },

  // 4 clerk "Reason for return?"
  { id: "4 clerk", t0: at(4) - 0.06, place: "store", cam: (t, d) => glide({ pos: [S + 0.3, 1.36, 2.0], tgt: [S - 0.17, 1.2, -0.78], fov: 39 }, { pos: [S + 0.08, 1.38, 1.75], tgt: [S - 0.18, 1.2, -0.78], fov: 38 }, t, d),
    cast: (t) => [{ who: "clerk", at: DEBAT, pose: alive({ lean: k1(t, 0, [0.05, 0.5, 0.06]), headA: k1(t, 0.05, [0.1, 0.4, -0.09]), R: k2(t, [86, -66], [0.05, 0.4, [104, -122]]), propR: { p: "pencil", a: k1(t, 0.2, [0.1, 0.4, -0.5]) }, L: [-64, -56], hL: "relax", face: { lid: 0.48, look: [0, 0.15], mouth: "line", brow: k1(t, 0, [0.5, 0.2, 0.9]) } }, { seed: 3, abs: t + at(4), voice: "clerk" }) }] },

  // 5 Max "He sings."  Dad leans into the frame, delighted
  { id: "5 max", t0: at(5) - 0.05, place: "store", cam: (t, d) => glide({ pos: [S + 0.3, 1.2, 4.7], tgt: [S + 0.08, 1.02, 0.8], fov: 43 }, { pos: [S + 0.2, 1.16, 4.35], tgt: [S + 0.06, 1.04, 0.8], fov: 43 }, t, d),
    cast: (t) => [{ who: "dad", at: DADSEAT, pose: alive({ sit: true, hip: SIT, feet: legSwing(t, 2), lean: k1(t, 0, [0.2, 0.5, -0.2]), headA: k1(t, 0, [0.2, 0.5, -0.16]), R: [80, -16], L: [-76, -6], sticker: "barcode", face: { mouth: "grin", open: 0.8, eyes: "open", brow: 0.8, look: [-0.6, 0.5] } }, { seed: 5, abs: t + at(5) }) },
      { who: "max", at: [S - 0.42, 0, 1.0], pose: alive({ R: [68, -56], aR: 0, propR: { p: "receipt", k: 1 }, L: [-72, -22], headA: 0.02, face: { lid: 0.5, look: [k1(t, 0, [0.42, 0.12, 0.8]), -0.1], mouth: "line", brow: -0.2 } }, { seed: 8, abs: t + at(5), voice: "max", calm: 0.7 }) }] },

  // 6 dad "LAAA LA LAAAA!" over the breakfast table
  { id: "6 sing", t0: at(6) - 0.08, place: "house", cut: "dis", cam: (t, d) => glide({ pos: [HO - 1.62, 1.5, 1.75], tgt: [HO - 2.1, 1.24, -1.5], fov: 46, roll: 0.02 }, { pos: [HO - 1.95, 1.44, 1.2], tgt: [HO - 2.1, 1.27, -1.5], fov: 47, roll: -0.03 }, t, d),
    cast: (t) => { const a = t + at(6) - 0.08, v = env(a); return [{ who: "dad", at: [HO - 2.1, 0, -1.72], pose: alive({ lean: k1(t, 0.08, [0.05, 0.3, -0.07], [0.62, 0.35, 0.08]), headA: k1(t, 0.1, [0.05, 0.3, -0.17], [0.62, 0.35, 0.12]), stretch: 1 + 0.05 * v, R: k2(t, [52, -120], [0.02, 0.3, [40, -124]]), propR: { p: "spoon", a: -0.35 }, L: k2(t, [-80, -60], [0.05, 0.45, [-132, -168]], [0.7, 0.4, [-128, -210]]), hL: "open", aL: -0.6, face: { eyes: "shut", mouth: "sing", open: v, brow: 0.9, browA: 0.2 } }, { seed: 5, abs: a, voice: "dad" }) }]; },
    fx: (t) => ({ bowl: [HO - 2.1, 0.75, -0.85], lines: 0.75 * env(t + at(6) - 0.08), shake: 0.35 * env(t + at(6) - 0.08), ring: { at: [HO - 2.1, 1.42, -1.6], t, n: 4 }, notes: { at: [HO - 2.0, 1.62, -1.4], t, n: 8, dir: [0.5, 0.5, 0.8] }, cereal: { at: [HO - 2.1, 1.52, -1.45], t: t - 0.1, dir: [0, 0.6, 1] } }) },

  // 7 "At breakfast. With his mouth full."  wide: Max is ready, umbrella up
  { id: "7 umbrella", t0: at(7) - 0.04, place: "house", cam: (t, d) => glide({ pos: [HO - 1.2, 1.4, 4.0], tgt: [HO - 1.72, 1.02, -0.8], fov: 43 }, { pos: [HO - 1.62, 1.26, 3.6], tgt: [HO - 1.72, 1.02, -0.8], fov: 42 }, t, d),
    cast: (t) => { const a = t + at(7); return [{ who: "dad", at: [HO - 2.22, 0, -1.72], pose: alive({ lean: 0.08 * sin(t * 4.4), headA: 0.16 * sin(t * 4.4 - 0.4), R: [46, -122], propR: { p: "spoon", a: -0.3 }, L: [-126 + 10 * sin(t * 4.4), -176], hL: "open", aL: -0.5, face: { eyes: "shut", mouth: "sing", open: 0.6 + 0.35 * sin(t * 8.8), brow: 0.9, browA: 0.2 } }, { seed: 5, abs: a }) },
      { who: "max", at: [HO - 1.2, 0, 0.1], pose: alive({ over: true, L: k2(t, [-70, -120], [-0.05, 0.3, [-112, -214]]), propL: { p: "umbrella", a: k1(t, 0.2, [-0.05, 0.3, -0.16]), s: 1.12 }, R: [72, -22], headA: 0.02, face: { lid: 0.5, look: [k1(t, -0.6, [0.75, 0.12, 0]), 0], mouth: "line" } }, { seed: 8, abs: a, calm: 0.6 }) }]; },
    fx: (t) => ({ bowl: [HO - 2.1, 0.75, -0.85], notes: { at: [HO - 2.1, 1.55, -1.5], t: t + 1, n: 7, dir: [0.5, 0.6, 0.5] }, cereal: { at: [HO - 2.14, 1.46, -1.5], t: t + 0.8, dir: [0.42, 0.45, 1], s: 1.2 } }) },

  // 8 "So the clerk checks him for damage." / Knees? / Back?
  { id: "8a lens", t0: at(8) - 0.05, place: "store", cut: "dis", cam: (t, d) => glide({ pos: [S + 0.5, 1.7, 4.3], tgt: [S + 0.2, 1.52, 0.3], fov: 42 }, { pos: [S + 0.3, 1.66, 3.85], tgt: [S + 0.2, 1.55, 0.3], fov: 42 }, t, d),
    cast: (t) => { const a = t + at(8); return [{ who: "clerk", at: [S - 0.3, 0.42, 0.62], pose: alive({ over: true, lean: k1(t, 0, [0.05, 0.6, 0.1]), headA: k1(t, 0, [0.1, 0.6, 0.08]), R: k2(t, [92, -90], [0.05, 0.5, [128, -206]], [0.85, 0.5, [130, -150]]), propR: { p: "lens", a: k1(t, 0.2, [0.05, 0.5, 0.2], [0.85, 0.5, 0.3]), s: 1.15 }, L: [-70, -44], face: { lid: 0.3, look: [0.9, k1(t, -0.3, [0.85, 0.5, 0.4])], mouth: "o", open: 0.15, browA: -0.12 } }, { seed: 3, abs: a }) },
      { who: "dad", at: [S + 0.56, TOP + 0.07, 0.52], pose: alive({ sit: true, hip: SIT, feet: legSwing(t, 3), lean: k1(t, 0.02, [0.5, 0.5, 0.07]), headA: k1(t, 0, [0.4, 0.5, 0.06]), R: [84, -14], L: [-80, -6], sticker: "barcode", face: { mouth: "smile", look: [k1(t, 0, [0.4, 0.12, -0.8]), 0], brow: 0.4, sweat: t > 0.9 ? 1 : 0 } }, { seed: 5, abs: a }) }]; } },
  { id: "8b knee", t0: at(8, "Knees") - 0.06, place: "store", cam: (t, d) => glide({ pos: [S - 0.1, 1.2, 4.5], tgt: [S + 0.2, 1.14, 0.3], fov: 45 }, { pos: [S + 0.25, 1.12, 4.25], tgt: [S + 0.21, 1.16, 0.3], fov: 45 }, t, d),
    cast: (t) => { const a = t + at(8, "Knees"), hit = 0.3, u = max(0, t - hit - 0.05), kick = mj(u / 0.16) * exp(-max(0, u - 0.16) * 3.2) ; const f = legSwing(0); return [
      { who: "dad", at: [S + 0.56, TOP + 0.07, 0.52], pose: alive({ sit: true, hip: SIT - 10 * kick, feet: [[-40 - 30 * kick, 92 - 96 * kick, -0.2 + 1.0 * kick], f[1]], lean: 0.02 + 0.14 * kick, headA: 0.05 + 0.1 * kick, R: k2(t, [84, -8], [hit + 0.06, 0.18, [104, -60]]), hR: "open", L: k2(t, [-74, -20], [hit + 0.04, 0.2, [-140, -62]], [hit + 0.18, 0.26, [-124, -142]]), hL: "open", sticker: "barcode", face: { eyes: u > 0.02 ? (t < 0.95 ? "shock" : "open") : "open", mouth: u > 0.02 ? "grit" : "smile", look: [-0.4, 0.7], brow: u > 0 ? 1 : 0.2, sweat: 1 } }, { seed: 5, abs: a }) },
      { who: "clerk", at: [S - 0.3, 0, 0.82], sc: 0.97, pose: alive({ lean: k1(t, 0.02, [hit - 0.12, 0.14, 0.12], [hit + 0.15, 0.4, 0.0]), headA: k1(t, 0.08, [0.6, 0.35, -0.05]), R: k2(t, [86, -190], [hit - 0.13, 0.14, [130, -88], 0.12], [hit + 0.1, 0.35, [104, -134]]), propR: { p: "hammer", a: k1(t, -0.5, [hit - 0.13, 0.14, 0.95, 0.12], [hit + 0.1, 0.35, 0.35]), s: 0.9 }, L: [-66, -40], face: { lid: 0.42, look: [k1(t, 0.8, [0.62, 0.12, 0]), k1(t, 0.5, [0.62, 0.12, 0.1])], mouth: "line", brow: k1(t, 0, [0.62, 0.2, 0.5]) } }, { seed: 3, abs: a }) }]; },
    fx: (t) => ({ lines: 1 - mj((t - 0.3) / 0.4) - (t < 0.28 ? 1 : 0), shake: t > 0.28 ? exp(-(t - 0.28) * 9) : 0, stars: t > 0.32 && t < 0.95 ? { at: [S + 0.43, 0.78, 0.95], t: t - 0.32 } : undefined }) },
  { id: "8c back", t0: at(8, "Back") - 0.06, place: "store", cam: (t, d) => glide({ pos: [S + 1.2, 1.22, 5.3], tgt: [S + 0.72, 1.0, 0.6], fov: 44 }, { pos: [S + 0.9, 1.2, 5.1], tgt: [S + 0.77, 1.02, 0.6], fov: 44, roll: 0.02 }, t, d),
    cast: (t) => { const a = t + at(8, "Back"), x = 0.34, fold = k1(t, 0, [x, 0.22, 1.0, 0.12]); return [
      { who: "clerk", at: [S - 0.12, 0, 0.55], pose: alive({ lean: k1(t, 0, [0.02, 0.28, 0.1], [0.75, 0.4, 0]), R: k2(t, [70, -80], [0.0, 0.3, [126, -132]], [x, 0.12, [112, -100], 0.1], [0.75, 0.4, [72, -88]]), hR: "point", aR: k1(t, 0.4, [0, 0.3, 1.45]), L: k2(t, [-66, -50], [0.7, 0.35, [-46, -96]]), propL: { p: "pencil", a: -0.1 }, face: { lid: 0.46, look: [k1(t, 0.85, [0.8, 0.12, 0]), 0.1], mouth: "line", brow: k1(t, 0, [0.5, 0.2, 0.5]) } }, { seed: 3, abs: a }) },
      { who: "dad", at: [S + 0.92, 0, 0.7], pose: alive({ lean: fold, fold: fold * 0.12, hipX: -14 * fold, L: k2(t, [-80, -14], [x + 0.02, 0.25, [-44, -58]]), hL: "fist", R: [lerp(80, 104, fold), lerp(-18, 16, fold) + 5 * sin(t * 12) * exp(-max(0, t - x) * 3)], hR: "relax", aR: lerp(2.9, 3.14, fold), sticker: "barcode", face: { eyes: t > x ? (t < 0.8 ? "squeeze" : "open") : "open", look: [-0.5, -0.3], mouth: t > x ? (t < 0.8 ? "grit" : "grin") : "smile", open: 0.5, brow: 0.6, sweat: 1 } }, { seed: 5, abs: a }) }]; },
    fx: (t) => ({ lines: t < 0.36 ? 0 : 1 - mj((t - 0.36) / 0.4), shake: t > 0.38 ? exp(-(t - 0.38) * 8) : 0, stars: t > 0.38 && t < 1.05 ? { at: [S + 0.9, 0.62, 0.95], t: t - 0.38 } : undefined }) },

  // 9 clerk "What happened to the hair?"  10 Max "He came like that."
  { id: "9 hair", t0: at(9) - 0.05, place: "store", cam: (t, d) => glide({ pos: [S + 0.05, 1.9, 4.1], tgt: [S + 0.14, 1.55, 0.3], fov: 42 }, { pos: [S + 0.3, 1.98, 3.6], tgt: [S + 0.16, 1.62, 0.3], fov: 42 }, t, d),
    cast: (t) => { const a = t + at(9); return [
      { who: "clerk", at: [S - 0.3, 0.42, 0.5], pose: alive({ lean: k1(t, 0.03, [0.05, 0.5, 0.14]), headA: k1(t, 0, [0.05, 0.5, 0.06]), over: true, R: k2(t, [84, -80], [0.04, 0.5, [127, -256]]), hR: "point", aR: k1(t, 0.6, [0.04, 0.5, 0.5]), L: [-64, -56], face: { lid: 0.34, look: [0.8, -0.6], mouth: "line", brow: 0.5, browA: -0.1 } }, { seed: 3, abs: a, voice: "clerk" }) },
      { who: "dad", at: [S + 0.56, TOP + 0.07, 0.52], pose: alive({ sit: true, hip: SIT, feet: legSwing(t, 4), headA: 0.04, lean: 0.03, R: [84, -10], L: [-80, -6], sticker: "barcode", face: { look: [k1(t, -0.4, [0.35, 0.15, -0.25]), k1(t, 0, [0.35, 0.15, -1])], mouth: "wobble", brow: k1(t, 0.2, [0.35, 0.25, 1]), browA: 0.28 } }, { seed: 5, abs: a }) }]; } },
  { id: "10 max", t0: at(10) - 0.05, place: "store", cam: (t, d) => glide({ pos: [S - 1.28, 0.98, 3.6], tgt: [S - 0.8, 0.8, 0.95], fov: 37 }, { pos: [S - 1.1, 0.96, 3.25], tgt: [S - 0.8, 0.81, 0.95], fov: 36 }, t, d),
    cast: (t) => { const sh = k1(t, 0, [0.12, 0.3, 1], [0.75, 0.35, 0]); return [{ who: "max", at: MAXAT, pose: alive({ stretch: 1 + 0.03 * sh, headA: 0.09 * sh, head: [0, 5 * sh], R: [lerp(72, 112, sh), lerp(-24, -86, sh)], hR: "open", aR: lerp(2.6, 1.0, sh), L: [lerp(-72, -112, sh), lerp(-24, -86, sh)], hL: "open", aL: lerp(-2.6, -1.0, sh), face: { lid: 0.44, look: [0.2, -0.1], mouth: "line", brow: 0.9 * sh } }, { seed: 8, abs: t + at(10), voice: "max", calm: 0.7 }) }]; } },

  // 11 clerk "Store credit only."  stamp on the forehead; the belt takes him away
  { id: "11a stamp", t0: at(11) - 0.05, place: "store", cam: (t, d) => { const k = exp(-max(0, t - 0.42) * 9) * (t > 0.42 ? 1 : 0); const c = glide({ pos: [S + 0.45, 1.75, 4.05], tgt: [S + 0.28, 1.58, 0.3], fov: 42 }, { pos: [S + 0.34, 1.75, 3.7], tgt: [S + 0.28, 1.6, 0.3], fov: 42 }, t, d); return { ...c, pos: [c.pos[0] + 0.02 * k * sin(t * 80), c.pos[1] - 0.04 * k, c.pos[2]], roll: 0.02 * k * sin(t * 60) }; },
    cast: (t) => { const a = t + at(11), h = 0.42, sq = t > h ? exp(-(t - h) * 9) : 0; return [
      { who: "dad", at: [S + 0.68, TOP + 0.07, 0.52], pose: alive({ sit: true, hip: SIT + 5 * sq, stretch: 1 - 0.09 * sq, head: [2 * sq, 9 * sq], feet: legSwing(t, 5), R: [84, -10], L: [-80, -6], sticker: t > h + 0.02 ? "returned" : "barcode", face: { eyes: t > h && t < h + 0.34 ? "squeeze" : "open", look: [0, -0.8], mouth: t > h ? "wobble" : "smile", brow: 0.5, browA: 0.25 } }, { seed: 5, abs: a }) },
      { who: "clerk", at: [S - 0.12, 0.5, 0.5], pose: alive({ over: true, lean: k1(t, -0.03, [h - 0.12, 0.13, 0.13], [h + 0.12, 0.35, 0]), R: k2(t, [92, -266], [h - 0.12, 0.13, [143, -246], 0.02], [h + 0.12, 0.35, [112, -256]]), propR: { p: "stamp", a: k1(t, -0.5, [h - 0.12, 0.13, -1.15, 0.02], [h + 0.12, 0.35, -0.5]), s: 1.15 }, L: [-66, -50], face: { lid: 0.5, look: [0.5, 0], mouth: "line" } }, { seed: 3, abs: a, voice: "clerk" }) }]; },
    fx: (t) => ({ lines: t < 0.41 ? 0 : 1 - mj((t - 0.41) / 0.36), shake: t > 0.41 ? 1.4 * exp(-(t - 0.41) * 9) : 0, stars: t > 0.42 && t < 0.9 ? { at: [S + 0.5, 2.05, 0.7], t: t - 0.42 } : undefined }) },
  { id: "11b belt", t0: at(11, "only") - 0.02, place: "store", cam: (t, d) => glide({ pos: [S - 0.4, 1.4, 5.1], tgt: [S - 0.45, 1.12, 0], fov: 46 }, { pos: [S - 1.5, 1.4, 4.9], tgt: [S - 1.95, 1.1, 0], fov: 46 }, t, d),
    cast: (t, d) => { const a = t + at(11, "only"), x = lerp(0.35, -3.0, cl(0.25 * t / d + 0.75 * mj(t / d * 0.92 + 0.08))), w = sin(t * 10); return [
      { who: "dad", at: [S + x, TOP + 0.02, -0.1], pose: alive({ sit: true, legs: false, hip: SIT, lean: 0.1, headA: 0.1 + 0.05 * w, R: [116 + 16 * w, -186], hR: "open", aR: 0.15 + 0.3 * sin(t * 10 + 0.5), L: [-80, -8], sticker: "returned", face: { look: [0.5, 0.2], mouth: "wobble", browA: 0.35, brow: 0.5, tear: 1 } }, { seed: 5, abs: a }) },
      { who: "max", at: [S - 0.95, 0, 1.15], pose: alive({ L: [-72, -22], R: k2(t, [74, -24], [0.3, 0.35, [98, -150]]), hR: "open", aR: 0.2 + 0.16 * sin(t * 8) * cl(t - 0.4), headA: -0.04, face: { lid: 0.46, look: [-0.7, -0.4], mouth: "line" } }, { seed: 8, abs: a, calm: 0.6 }) }]; },
    fx: (t) => ({ belt: -t * 2.2, flaps: cl((t - 0.45) / 0.3) }) },

  // 12 "So Max picks a new dad, from aisle four."
  { id: "12 aisle", t0: at(12, "Max") - 0.02, place: "aisle", cut: "dis", cam: (t, d) => glide({ pos: [A4 - 0.2, 0.9, 6.3], tgt: [A4 - 0.55, 1.1, -1.5], fov: 50 }, { pos: [A4 + 0.05, 1.1, 5.3], tgt: [A4, 1.5, -1.5], fov: 52 }, t, d),
    cast: (t, d) => { const dist = 1.75 * (t < 1.15 ? t / 1.15 - 0.12 * sin((2 * PI * t) / 1.15) * 0 : 1), stop = mj((t - 1.0) / 0.3), x = A4 - 1.5 + 1.25 * (mj(0.5 + 0.5 * cl(t / 1.3)) * 2 - 1), dd = x - (A4 - 1.5), g = gait(dd, LOOKS.max.s, 1), a = t + at(12); void dist; void d;
      const m2 = (u: V2, v: V2): V2 => [lerp(u[0], v[0], stop), lerp(u[1], v[1], stop)], w = LOOKS.max.w, HE: V2 = [0, -2];
      // the last step closes: feet, hips, arms and head ease into the standing pose, the body turns to us half way
      const p: Pose = stop <= 0 ? g : { hip: lerp(g.hip!, HIP, stop), lean: lerp(g.lean!, 0, stop), head: m2(g.head!, HE), headA: lerp(g.headA!, k1(t, 0, [1.3, 0.3, -0.05]), stop), L: m2(g.L!, [-72, -22 + 90 * sin(PI * stop)]), R: m2(g.R!, [72, -22 + 90 * sin(PI * stop)]), hL: "relax", hR: "relax", feet: g.feet!.map((f, i) => [lerp(f[0], (i ? 36 : -36) * w, stop), lerp(f[1], -12, stop), lerp(f[2], 0, stop)] as [number, number, number]), ...(stop < 0.5 ? { side: g.side, bL: g.bL, bR: g.bR } : {}) };
      return [{ who: "max", at: [x, 0, 0.7], pose: alive({ ...p, face: { look: [0.3 * (1 - stop), k1(t, -0.1, [1.1, 0.2, -1])], mouth: t > 1.35 ? "o" : "line", open: 0.5, lid: k1(t, 0.3, [1.1, 0.2, 0]), brow: k1(t, 0, [1.1, 0.25, 1]) } }, { seed: 8, abs: a }) }, ...shelf(a, -1)]; } },

  // 13 Gym Dad, Rich Dad, and Grill Dad: one whip from box to box
  { id: "13 dads", t0: at(13) - 0.04, place: "aisle", cam: (t) => { const a = at(13, "Rich") - at(13), b = at(13, "And") - at(13), x = k1(t, -1.45, [a - 0.2, 0.3, 0, 0.03], [b - 0.1, 0.32, 1.45, 0.03]); return { pos: [A4 + x * 0.93 + 0.05, 1.42, 1.5 - 0.14 * cl(t / 3.2)], tgt: [A4 + x, 1.22, -2.2], fov: 42, roll: 0 }; },
    cast: (t) => shelf(t + at(13) - 0.04, t), fx: (t) => { const b = at(13, "And") - at(13); const ri = at(13, "Rich") - at(13); return { bills: t > ri - 0.1 ? { at: [A4, 2.15, -1.75], t: t - ri + 0.1 } : undefined, shake: t > b + 0.75 ? 0.7 * exp(-(t - b - 0.75) * 6) : 0, grill: { at: [A4 + 1.45 - 0.31, 0.27, -1.9], s: 0.44, fire: t > b + 0.2 ? 0.8 + 0.7 * mj((t - b - 0.7) / 0.2) : 0.5 }, smoke: { at: [A4 + 1.14, 0.95, -2.2], s: 0.4, t } }; } },

  // 14 "Max takes Grill Dad home."
  { id: "14 lot", t0: at(14) - 0.04, place: "lot", cut: "dis", cam: (t, d) => glide({ pos: [LO - 0.45, 1.5, 5.5], tgt: [LO - 0.4, 1.3, 0], fov: 46 }, { pos: [LO + 0.85, 1.35, 5.1], tgt: [LO + 0.78, 1.22, 0], fov: 46 }, t, d),
    cast: (t) => { const a = t + at(14), x = -1.25 + 0.98 * t, g = gait(x + 2, LOOKS.max.s, 1); return [
      { who: "grill", at: [LO + x + 0.74, 0.5, 0.02], pose: alive({ sit: true, legs: false, hip: SIT - 14, lean: 0.03 * sin(t * 7), headA: 0.06 * sin(t * 7 - 0.5), R: [108, -150 - 10 * sin(t * 7)], propR: { p: "burger", k: max(0, sin(t * 3.5)) , a: 0.1 }, L: [-84, -54], face: { eyes: "arc", mouth: "grin", open: 0.8, brow: 0.5 } }, { seed: 21, abs: a }) },
      { who: "max", at: [LO + x + 0.07, 0, 0.36], pose: alive({ ...g, L: [64, -124], R: [92, -132], hL: "grip", hR: "grip", lean: 0.12, face: { mouth: "smile", look: [0.6, -0.4], brow: 0.5 } }, { seed: 8, abs: a }) }]; },
    fx: (t) => { const x = -1.25 + 0.98 * t; return { carts: [{ at: [LO + x + 0.95, 0.0, 0.05], s: 1 }], grill: { at: [LO + x + 1.31, 0.46, 0.08], s: 0.42, fire: 0.7 }, smoke: { at: [LO + x + 1.31, 1.0, -0.08], s: 0.6, t, rise: 1 } }; } },

  // 15 Monday: breakfast. Tuesday: the homework. Wednesday: the couch.
  { id: "15a breakfast", t0: at(15) - 0.04, place: "house", cut: "dis", cam: (t, d) => glide({ pos: [HO - 1.35, 1.42, 3.8], tgt: [HO - 1.88, 1.02, -0.8], fov: 44 }, { pos: [HO - 1.7, 1.34, 3.5], tgt: [HO - 1.9, 1.02, -0.8], fov: 44 }, t, d),
    cast: (t) => { const a = t + at(15), f = max(0, sin((t - 0.45) * 5)); return [
      { who: "grill", at: [HO - 2.66, 0, -1.78], pose: alive({ lean: 0.04 * sin(t * 5), R: k2(t, [110, -112], [0.35, 0.22, [116, -164], 0.12], [0.8, 0.4, [112, -132]]), propR: { p: "burger", k: t > 0.45 ? f : 0, a: 0.85 }, L: [-92, -70], hL: "fist", headA: -0.04 * f, face: { eyes: t > 0.6 ? "arc" : "open", mouth: "grin", open: 0.75, look: [0.3, -0.5 * f] } }, { seed: 21, abs: a }) },
      { who: "max", at: [HO - 1.32, 0, 0.02], pose: alive({ L: [-58, -84], propL: { p: "spoon", a: -0.1 }, R: [72, -22], face: { mouth: "smile", look: [-0.6, -0.4], brow: 0.3 } }, { seed: 8, abs: a }) }]; },
    fx: (t) => ({ grill: { at: [HO - 1.81, 0.755, -0.86], s: 0.36, fire: 0.6 }, smoke: { at: [HO - 1.81, 1.2, -1.0], s: 0.34, t }, bowl: null }) },
  { id: "15b homework", t0: at(15, "On", 2) - 0.04, place: "house", cam: (t, d) => glide({ pos: [HO + 0.7, 1.42, 4.1], tgt: [HO + 0.36, 1.0, -0.6], fov: 47 }, { pos: [HO + 0.4, 1.3, 3.8], tgt: [HO + 0.36, 1.02, -0.6], fov: 48 }, t, d),
    cast: (t) => { const a = t + at(15, "On", 2); return [
      { who: "grill", at: [HO + 0.94, 0, -1.05], pose: alive({ lean: k1(t, 0, [0.2, 0.4, -0.08]), L: k2(t, [-92, -50], [0.15, 0.35, [-120, -84]], [1.0, 0.3, [-112, -128]]), propL: { p: "tongs", a: k1(t, -0.4, [0.15, 0.35, -1.6], [1.0, 0.3, -1.1]) }, R: [98, -60], hR: "thumb", face: { eyes: t > 0.9 ? "arc" : "open", mouth: "grin", open: 0.8, look: [-0.5, 0.5] } }, { seed: 21, abs: a }) },
      { who: "max", at: [HO - 0.2, 0, 0.3], pose: alive({ R: k2(t, [64, -80], [1.1, 0.4, [72, -50]]), propR: { p: "pencil", a: 0.2 }, L: [-72, -22], headA: k1(t, 0.05, [0.7, 0.3, -0.03]), face: { eyes: t > 0.7 && t < 1.35 ? "shock" : "open", look: [k1(t, 0.8, [1.35, 0.12, 0]), k1(t, 0.2, [1.35, 0.12, 0])], mouth: t > 0.7 && t < 1.35 ? "o" : "line", open: 0.7, lid: k1(t, 0.1, [1.35, 0.25, 0.45]) } }, { seed: 8, abs: a }) }]; },
    fx: (t) => ({ shake: t > 0.6 ? 0.7 * exp(-(t - 0.6) * 5) : 0, grill: { at: [HO + 0.22, 0.0, -0.55], s: 0.82, fire: 0.5 + 0.45 * mj((t - 0.55) / 0.4) }, paper: { at: [HO + 0.22, 0.69 + 0.5 * max(0, 1 - t / 0.35) ** 2, -0.55], burn: cl((t - 0.5) / 1.2), ry: 0.2 }, smoke: { at: [HO + 0.22, 1.0, -0.75], s: 0.6, t } }) },
  { id: "15c couch", t0: at(15, "On", 3) - 0.04, place: "house", cam: (t, d) => glide({ pos: [HO + 2.3, 1.2, 3.75], tgt: [HO + 2.84, 0.86, -0.9], fov: 53 }, { pos: [HO + 2.75, 1.26, 3.6], tgt: [HO + 2.86, 0.88, -0.9], fov: 53 }, t, d),
    cast: (t) => { const a = t + at(15, "On", 3); return [
      { who: "grill", at: [HO + 3.6, 0, -0.42], pose: alive({ L: k2(t, [-132, -176], [0.2, 0.35, [-140, -206]], [0.9, 0.35, [-134, -184]]), propL: { p: "tongs", a: k1(t, -1.0, [0.2, 0.35, -0.7], [0.9, 0.35, -1.05]) }, R: [90, -60], hR: "fist", lean: -0.05, headA: 0.05 * sin(t * 5), face: { eyes: "arc", mouth: "grin", open: 0.9 } }, { seed: 21, abs: a }) },
      { who: "max", at: [HO + 2.4, 0.985, -0.5], pose: alive({ sit: true, hip: SIT, feet: [[-34, 46 + 5 * sin(t * 5), 0.12 * sin(t * 5)], [34, 46 - 5 * sin(t * 5), 0.12 * sin(t * 5)]], R: [66, -6], L: [-66, -6], face: { lid: 0.5, look: [k1(t, 0, [0.55, 0.12, 0.9], [1.15, 0.12, 0]), k1(t, 0, [0.55, 0.12, 0.5], [1.15, 0.12, 0])], mouth: "line", sweat: t > 1 ? 1 : 0 } }, { seed: 8, abs: a, calm: 0.5 }) }]; },
    fx: (t) => ({ shake: t > 0.75 ? 0.9 * exp(-(t - 0.75) * 4) : 0, grill: { at: [HO + 2.4, 0, -0.95], s: 0.8, fire: 0.7 + 0.55 * mj((t - 0.7) / 0.5) }, couch: { at: [HO + 2.4, 0.64, -0.95], s: 0.8, rz: 0.012 * sin(t * 9) }, smoke: { at: [HO + 2.4, 0.78, -1.42], s: 0.62, t, rise: 0.75 } }) },

  // 16 "So Max runs back for his old dad."
  { id: "16 run", t0: at(16) - 0.02, place: "lot", cut: "dis", cam: (t, d) => { const x = LO - 3.2 + 2.5 * t; return { pos: [x + 0.75 - 0.2 * t, 0.95, 3.9], tgt: [x + 0.2, 1.06, 0], fov: lerp(43, 41, t / d), roll: -0.015 }; },
    cast: (t) => { const x = -3.2 + 2.5 * t, g = gait(x + 4, LOOKS.soot.s, 1, true); return [{ who: "soot", at: [LO + x, 0, 0.5], pose: alive({ ...g, face: { eyes: "shock", mouth: "grit", brow: 0.6, sweat: 1 } }, { seed: 8, abs: t + at(16), calm: 0.4 }) }]; },
    fx: (t) => { const x = -3.2 + 2.5 * t; return { smoke: { at: [LO + x - 0.25, 1.22, 0.35], s: 0.75, t: t * 1.6, rise: -2.5 } }; } },

  // 17 "And there he is. In the clearance bin. / Ninety percent off."
  { id: "17a bin", t0: at(17) - 0.04, place: "bin", cut: "dis", cam: (t, d) => glide({ pos: [BN + 0.35, 1.7, 5.5], tgt: [BN, 1.42, -0.4], fov: 45 }, { pos: [BN - 0.05, 1.4, 4.0], tgt: [BN, 1.2, -0.4], fov: 44 }, t, d),
    cast: (t) => binCast(t + at(17), t, false) },
  { id: "17b ninety", t0: at(17, "Ninety") - 0.05, place: "bin", cam: (t, d) => glide({ pos: [BN + 0.2, 1.46, 2.7], tgt: [BN + 0.04, 1.28, -0.3], fov: 37 }, { pos: [BN + 0.4, 1.42, 4.0], tgt: [BN + 0.36, 1.2, -0.1], fov: 41 }, t, d),
    cast: (t) => { const a = t + at(17, "Ninety"); return [...binCast(a, 5 + t, true).map((q) => q.who === "dad" ? { ...q, pose: { ...q.pose, headA: (q.pose.headA ?? 0) + k1(t, 0, [0.42, 0.3, 0.08]), face: { ...q.pose.face, look: [k1(t, 0, [0.38, 0.12, 0.85]), 0.1] as [number, number] } } } : q), { who: "mom", at: [BN + k1(t, 1.5, [0.22, 0.42, 0.8]), 0, 0.62], pose: alive({ over: true, lean: k1(t, -0.14, [0.24, 0.45, -0.07]), headA: k1(t, -0.2, [0.3, 0.4, -0.06]), L: k2(t, [-84, -80], [0.4, 0.36, [-140, -122]]), hL: t > 0.45 ? "point" : "relax", aL: k1(t, -2.6, [0.4, 0.36, -0.95]), R: [78, -60], hR: "fist", face: { look: [-0.9, -0.1], mouth: "grin", open: 0.7, brow: 0.9 } }, { seed: 16, abs: a }) }]; } },

  // 18 "Max pays four dollars, / and Dad is so happy, he starts to sing."
  { id: "18a four", t0: at(18) - 0.04, place: "bin", cam: (t, d) => glide({ pos: [BN - 0.2, 1.24, 5.1], tgt: [BN + 0.08, 1.06, 0], fov: 47 }, { pos: [BN, 1.22, 4.9], tgt: [BN + 0.1, 1.06, 0], fov: 48 }, t, d),
    cast: (t) => { const a = t + at(18); return [...binCast(a, 5 + t, true, t), { who: "soot", at: [BN - 0.62, 0, 0.75], pose: alive({ over: true, R: k2(t, [70, -60], [0.1, 0.4, [146, -206]]), propR: { p: "four", a: k1(t, 0.8, [0.1, 0.4, 0.16]) }, L: [-72, -24], stretch: k1(t, 1, [0.1, 0.4, 1.04]), headA: 0.05, face: { look: [0.7, -0.5], mouth: t > 0.8 ? "smirk" : "line", lid: 0.1, brow: 0.3 } }, { seed: 8, abs: a }) }, { who: "mom", at: [BN + 0.68 + k1(t, 0, [0.62, 0.3, 0.08]), 0, 0.7], pose: alive({ over: true, lean: k1(t, -0.07, [0.6, 0.22, 0.12]), headA: k1(t, -0.05, [0.6, 0.25, 0.1]), L: k2(t, [-138, -124], [0.6, 0.28, [-74, -92]]), hL: t < 0.6 ? "open" : "fist", R: [74, -60], hR: "fist", face: t < 0.6 ? { look: [-0.9, -0.1], mouth: "grin", open: 0.7, brow: 0.8 } : { eyes: t < 1.05 ? "shock" : "open", look: [-0.9, 0.3], mouth: t < 1.05 ? "o" : "frown", open: 0.8, browA: 0.3, lid: t < 1.05 ? 0 : 0.25 } }, { seed: 16, abs: a }) }]; }, fx: (t) => ({ lines: t < 0.48 ? 0 : 1 - mj((t - 0.48) / 0.35), shake: t < 0.48 ? 0 : 0.6 * exp(-(t - 0.48) * 8) }) },
  { id: "18b happy", t0: at(18, "and") - 0.05, place: "bin", cam: (t, d) => glide({ pos: [BN + 0.25, 1.12, 5.9], tgt: [BN + 0.02, 1.08, 1.2], fov: 42 }, { pos: [BN, 1.14, 5.1], tgt: [BN + 0.03, 1.14, 1.2], fov: 42 }, t, d),
    cast: (t) => { const a = t + at(18, "and"), s0 = at(18, "sing") - at(18, "and") - 0.25, inh = k1(t, 0, [s0, 0.45, 1]), te = (Math.round((s0 * 6.2) / Math.PI) * Math.PI) / 6.2, j = t < te ? abs(sin(t * 6.2)) : 0, c = t < te ? 1 - min(1, j * 2.5) : exp(-(t - te) * 8); return [
      { who: "dad", at: [BN + 0.42, 0, 1.2], pose: alive({ hip: HIP - 34 * j + 12 * c, feet: [[-38, -12 - 30 * j, 0.25 * j], [38, -12 - 30 * j, -0.25 * j]], stretch: 1 - 0.04 * c + 0.07 * inh, lean: k1(t, 0, [s0, 0.45, 0.1]), headA: k1(t, 0, [s0, 0.45, 0.16]), R: k2(t, [134, -206], [s0, 0.34, [172, -118]], [s0 + 0.22, 0.4, [106, -46]]), hR: t < s0 + 0.2 ? "fist" : "open", L: k2(t, [-134, -206], [s0, 0.34, [-172, -118]], [s0 + 0.22, 0.4, [-106, -46]]), hL: t < s0 + 0.2 ? "fist" : "open", sticker: "ninety", face: { eyes: inh > 0.3 ? "shut" : "arc", mouth: inh > 0.3 ? "o" : "grin", open: inh > 0.3 ? 0.4 + 0.6 * inh : 0.95, brow: 0.8 } }, { seed: 5, abs: a }) },
      { who: "soot", at: [BN - 0.5, 0, 1.3], pose: alive({ R: [70, -30], L: [-72, -24], headA: k1(t, 0.08, [s0 + 0.1, 0.3, -0.05]), face: { look: [0.8, -0.5], mouth: t < s0 + 0.12 ? "smile" : "line", lid: k1(t, 0.05, [s0 + 0.1, 0.25, 0.3]), brow: k1(t, 0.4, [s0 + 0.1, 0.25, 0]) } }, { seed: 8, abs: a }) }]; }, fx: (t) => ({ confetti: { at: [BN, 2.9, 1.0], t }, lines: 0 }) },

  // 19 dad sings right into his face
  { id: "19 laaa", t0: at(19) - 0.08, place: "bin", cam: (t, d) => { const c = glide({ pos: [BN + 0.05, 1.2, 4.7], tgt: [BN + 0.08, 1.1, 1.2], fov: 48, roll: 0.03 }, { pos: [BN - 0.15, 1.14, 4.35], tgt: [BN + 0.05, 1.08, 1.2], fov: 49, roll: -0.02 }, t, d); return c; },
    cast: (t) => { const a = t + at(19) - 0.08, v = env(a); return [
      { who: "dad", at: [BN + 0.36, 0, 1.15], pose: alive({ lean: k1(t, 0.1, [0.02, 0.22, -0.3]), hipX: 10, stretch: 1.02 + 0.05 * v, headA: k1(t, 0.16, [0.02, 0.22, -0.1]) + 0.04 * sin(t * 12), R: k2(t, [70, -100], [0, 0.35, [132, -190]]), hR: "open", aR: 0.6, L: k2(t, [-70, -100], [0, 0.35, [-30, -70]]), hL: "open", aL: -0.2, sticker: "ninety", face: { eyes: "shut", mouth: "sing", open: v, brow: 1, browA: 0.2 } }, { seed: 5, abs: a, voice: "dad" }) },
      { who: "soot", at: [BN - 0.46, 0, 1.3], pose: alive({ lean: -0.09 * v - 0.03, head: [-6 * v, 0], headA: -0.08 * v, R: [68, -26], L: [-76, -26], face: { eyes: t < 0.5 ? "squeeze" : "open", mouth: "line", lid: 0.5, look: [0, 0] } }, { seed: 8, abs: a, calm: 0.5 }) }]; },
    fx: (t) => ({ lines: 0.8 * env(t + at(19) - 0.08), shake: 0.45 * env(t + at(19) - 0.08), ring: { at: [BN + 0.2, 1.42, 1.1], t, n: 4 }, notes: { at: [BN + 0.12, 1.45, 1.4], t, n: 9, dir: [-0.9, 0.5, 0.5] }, cereal: { at: [BN + 0.08, 1.4, 1.35], t, dir: [-1.2, 0.35, 0.6], s: 0.9 } }) },

  // 20 clerk "Reason for return?"  the same desk as frame 0: the loop closes
  { id: "20 loop", t0: at(20) - 0.05, place: "store", cut: "dis", cam: (t, d) => deskCam(t - d), cast: (t, d) => desk(t - d, t - d + TOTAL), fx: (t, d) => deskFx(t - d) },
];

/** the three hero dads in their boxes */
function shelf(a: number, t: number): Actor[] { const r = at(13, "Rich") - at(13), g = at(13, "And") - at(13), y = 0.27, z = -2.1, c = t < 0 ? 0 : 1, cu = (1 - cos(a * 5.6)) / 2;
  return [
    { who: "gym", at: [A4 - 1.45, y, z], sc: 0.97, pose: alive({ R: [118 + 6 * cu, -66 - 150 * cu], propR: { p: "dumbbell", a: 0.2 - 0.5 * cu }, bR: 1, L: [-112, -180], hL: "fist", aL: 0.5, lean: -0.04 * cu, face: { mouth: cu > 0.5 && c ? "grit" : "grin", open: 0.6, eyes: "open", brow: 0.4 * cu, look: [0, 0] } }, { seed: 31, abs: a }) },
    { who: "rich", at: [A4, y, z], sc: 0.97, pose: alive({ R: k2(t, [98, -100], [r - 0.05, 0.4, [112, -168]]), propR: { p: "cash", a: k1(t, 0.1, [r - 0.05, 0.4, 0.12]) + 0.16 * sin(a * 8) * c }, L: [-62, -52], hL: "fist", headA: k1(t, 0.03, [r, 0.4, -0.1]), face: { lid: 0.42, mouth: "smirk", look: [0, 0.1], brow: k1(t, 0, [r + 0.2, 0.2, 0.9], [r + 0.5, 0.2, 0]) } }, { seed: 33, abs: a }) },
    { who: "grill", at: [A4 + 1.57, y, z], sc: 0.96, pose: alive({ R: k2(t, [104, -100], [g + 0.3, 0.2, [112, -156], 0.12], [g + 0.65, 0.35, [106, -118]]), propR: { p: "burger", k: t > g + 0.4 ? max(0, sin((t - g - 0.4) * 4.2)) : 0, a: 0.08 }, L: [-74, -40], hL: "fist", headA: 0.05 * sin(a * 4), face: { mouth: "grin", open: 0.85, eyes: t > g + 0.7 ? "arc" : "open", brow: 0.5 } }, { seed: 35, abs: a }) },
  ]; }
/** used dads in the bin; `pay` = seconds since Max shows the money */
function binCast(a: number, t: number, sad: boolean, pay = -1): Actor[] { const y = 0.3, up = pay < 0 ? 0 : mj((pay - 0.55) / 0.35); return [
  { who: "boat", at: [BN - 0.78, y, -0.62], sc: 0.9, pose: alive({ legs: false, lean: -0.08, headA: -0.07 + 0.05 * sin(a * 1.3), L: [-86, -18], R: [80, -18], face: { lid: 0.2, mouth: "frown", browA: 0.2, look: [0.4, up ? -0.1 : 0.3] } }, { seed: 41, abs: a }) },
  { who: "disco", at: [BN + 0.82, y, -0.62], sc: 0.9, pose: alive({ legs: false, lean: 0.06 * sin(a * 5.2), headA: 0.09 * sin(a * 5.2 - 0.5), R: [100 + 8 * sin(a * 5.2), -170 - 46 * sin(a * 5.2)], hR: "point", aR: 0.5, L: [-80, -18], face: { mouth: "smirk", lid: 0.2 } }, { seed: 43, abs: a }) },
  { who: "dad", at: [BN + 0.02, y + 0.02, -0.3], pose: alive({ legs: false, stretch: k1(t, 0.72, [0.55, 0.5, 1]) + 0.04 * up, headA: sad ? k1(pay, 0.09, [0.55, 0.3, -0.05]) : -0.08 + 0.05 * sin(a * 2), L: k2(pay, [-17, -96], [0.5, 0.3, [-136, -56]], [0.7, 0.34, [-130, -170]]), hL: up ? "open" : "fist", aL: up ? undefined : 0.35, R: k2(pay, t < 2 ? k2(t, [19, -92], [0.9, 0.36, [132, -58]], [1.14, 0.36, [130, -168]]) : sad ? [19, -92] : [112, -170], ...(sad ? [[0.5, 0.3, [136, -56]], [0.7, 0.34, [130, -170]]] : [[0.55, 0.35, [130, -170]]]) as Key<V2>[]), hR: up || (!sad && t > 1.05) ? "open" : "fist", aR: !sad && t > 1 ? 0.1 + 0.3 * sin(t * 9) : up ? 0.3 : -0.35, sticker: "ninety", face: up > 0.1 ? { eyes: "open", mouth: "grin", open: 0.9, brow: 1, look: [-0.6, 0.2] } : { look: [0, sad ? 0.1 : 0.2], mouth: "wobble", browA: 0.36, brow: 0.5, tear: sad ? 1 : 0 } }, { seed: 5, abs: a }) },
]; }

void t2b; void hypot;
export const endOf = (i: number) => (i + 1 < SHOTS.length ? SHOTS[i + 1].t0 : TOTAL);
export const shotAt = (t: number) => { let i = 0; while (i + 1 < SHOTS.length && t >= SHOTS[i + 1].t0 - 1e-6) i++; return i; };
