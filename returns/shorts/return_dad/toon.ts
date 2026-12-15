// RETURN DAD · own 2D character painter (Canvas2D), drawn new for this short: fingers, sleeves, shoes, painted cloth, one ink weight for everybody.
// Units: u. Origin = ground point under the hips (or the seat). y is NEGATIVE upwards. An adult is ~450 u tall (head 190). Hands are relative to the HIP.
export type V2 = [number, number];
export type HandShape = "fist" | "open" | "point" | "thumb" | "grip" | "relax";
export type Face = { eyes?: "open" | "arc" | "shut" | "squeeze" | "shock"; lid?: number; look?: V2; brow?: number; browA?: number; mouth?: "line" | "smile" | "grin" | "smirk" | "frown" | "open" | "o" | "grit" | "sing" | "wobble"; open?: number; sweat?: number; blush?: number; tear?: number };
export type PropName = "scanner" | "hammer" | "receipt" | "dumbbell" | "burger" | "cash" | "umbrella" | "spoon" | "stamp" | "four" | "pencil" | "lens" | "cane" | "tongs";
export type Hold = { p: PropName; a?: number; s?: number; k?: number };
export type Pose = { hip?: number; hipX?: number; lean?: number; fold?: number; headA?: number; head?: V2; stretch?: number; L?: V2; R?: V2; hL?: HandShape; hR?: HandShape; aL?: number; aR?: number; bL?: 1 | -1; bR?: 1 | -1;
  feet?: [number, number, number][]; propL?: Hold; propR?: Hold; face?: Face; over?: boolean; sticker?: "barcode" | "returned" | "ninety"; t?: number; legs?: boolean; side?: 1 | -1; sit?: boolean; drag?: V2; hv?: [V2, V2] };
export type Look = { name: string; w: number; s: number; h: number; main: string; dark: string; light: string; trim: string; shoe: string; shoe2: string; hair: string; hairD: string; hairL: string; skin?: "pale" | "soot"; freckles?: boolean; lash?: boolean };

const INK = "#1b1420", W = 6.8;
let c: CanvasRenderingContext2D;
const push = (x = 0, y = 0, a = 0, sx = 1, sy = sx) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (sx !== 1 || sy !== 1) c.scale(sx, sy); };
const pop = () => c.restore();
type Fill = string | CanvasGradient;
const sh = (d: string | Path2D, fill?: Fill | null, ink = W, col: string = INK) => { const p = typeof d === "string" ? new Path2D(d) : d; if (fill) { c.fillStyle = fill; c.fill(p); } if (ink) { c.strokeStyle = col; const m = ink >= 4.4 && col === INK; c.lineWidth = m ? ink * 0.8 : ink; c.stroke(p); if (m) { c.save(); c.translate(ink * 0.13, ink * 0.24); c.lineWidth = ink * 0.72; c.stroke(p); c.restore(); } } return p; };
const ln = (d: string, col: string = INK, w = W) => { c.strokeStyle = col; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (x: number, y: number, a: number, b: number, fill?: Fill | null, ink = 0, rot = 0, col: string = INK) => { const p = new Path2D(); p.ellipse(x, y, Math.max(0.01, a), Math.max(0.01, b), rot, 0, 2 * Math.PI); return sh(p, fill, ink, col); };
const lg = (x0: number, y0: number, x1: number, y1: number, ...cs: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); cs.forEach((q, i) => g.addColorStop(i / (cs.length - 1), q)); return g; };
const rg = (x: number, y: number, r: number, ...cs: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); cs.forEach((q, i) => g.addColorStop(i / (cs.length - 1), q)); return g; };
const clip = (p: Path2D) => { c.save(); c.clip(p); };
const R = (n: number) => { const x = Math.sin(n * 91.7 + 13.1) * 43758.5453; return x - Math.floor(x); };
const { sin, cos, PI, min, max, abs, hypot, atan2 } = Math;
const txt = (t: string, x: number, y: number, px: number, col: string, font = "Arial Black") => { c.font = `900 ${px}px "${font}", sans-serif`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = col; c.fillText(t, x, y); };

/** painted cloth inside a shape: soft side light, weave hatching, a few folds; clipped */
const cloth = (p: Path2D, x0: number, y0: number, x1: number, y1: number, seed: number, light = "#ffffff", dark = "#1a0f30") => {
  clip(p);
  c.globalAlpha = 0.13; for (let y = y0; y < y1; y += 5) ln(`M${x0} ${y}L${x1} ${y + 3}`, dark, 0.9); for (let x = x0; x < x1; x += 5) ln(`M${x} ${y0}L${x + 2} ${y1}`, light, 0.9);
  c.globalAlpha = 1; c.fillStyle = lg(x0, 0, x1, 0, "rgba(255,236,200,.30)", "rgba(255,236,200,0)", "rgba(40,20,90,.10)", "rgba(40,20,90,.42)"); c.fillRect(x0, y0, x1 - x0, y1 - y0);
  c.globalAlpha = 0.3; for (let i = 0; i < 5; i++) { const x = x0 + (x1 - x0) * R(seed + i), y = y0 + (y1 - y0) * (0.25 + 0.6 * R(seed + i + 9)), l = 14 + 26 * R(seed + i + 20); ln(`M${x} ${y}q${l * 0.3} ${l * 0.5} ${l * (R(seed + i + 4) - 0.3)} ${l}`, dark, 2.6); }
  c.globalAlpha = 1; pop();
};

// ---------------- hands: palm, four jointed fingers, thumb; a light contour keeps every finger readable ----------------
let GL = "#fff3ea", GL2 = "#b993b4", GS = "#cdb8dc";
const skinOf = (L: Look) => { const z = L.skin === "soot"; GL = z ? "#a79fb0" : "#fff3ea"; GL2 = z ? "#5b5268" : "#b58aa8"; GS = z ? "#5b5268" : "#cbb4da"; };
/** one finger: base, direction, length, bend at the middle joint, width. Returned as a centre line */
type Fg = [number, number, number, number, number, number];
const fgPath = ([x, y, a, l, cu]: Fg) => { const mx = x + sin(a) * l * 0.5, my = y - cos(a) * l * 0.5, b = a + cu; return new Path2D(`M${x} ${y}Q${mx} ${my} ${mx + sin(b) * l * 0.5} ${my - cos(b) * l * 0.5}`); };
const PALM = "M-14 9C-17 1 -16 -10 -12 -14Q-1 -18 11 -14C16 -9 16 3 12 11C7 17 -9 17 -14 9Z", INKH = 4.4;
/** the whole hand is ONE silhouette: ink of every part first, skin over it, then only thin creases between the fingers */
const mass = (fs: Fg[], palm = PALM) => { const P = new Path2D(palm), F = fs.map((f) => [fgPath(f), f[5]] as const); c.strokeStyle = INK; c.lineWidth = INKH * 2; c.stroke(P); for (const [q, w] of F) { c.lineWidth = w + INKH * 2; c.stroke(q); } c.fillStyle = lg(-16, -14, 16, 16, "#fffdf8", GL, GS); c.fill(P); for (const [q, w] of F) { c.strokeStyle = GL; c.lineWidth = w; c.stroke(q); } };
const gap = (a: Fg, b: Fg, k: number) => { const x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2, g = (a[2] + b[2]) / 2, l = min(a[3], b[3]) * k, cu = (a[4] + b[4]) / 2; ln(`M${x} ${y + 1}Q${x + sin(g) * l * 0.5} ${y - cos(g) * l * 0.5} ${x + sin(g) * l * 0.5 + sin(g + cu) * l * 0.5} ${y - cos(g) * l * 0.5 - cos(g + cu) * l * 0.5}`, GL2, 2); };
/** drawn pointing up (-y); m = +1 thumb on the right, -1 on the left. Order: little, ring, middle, index, then the thumb */
let HT = 0; const fw = (i: number, a = 0.07) => a * sin(HT * 0.085 + i * 0.5) + a * 0.4 * sin(HT * 0.19 + i * 0.9);
const hand = (shape: HandShape, m: 1 | -1) => {
  push(0, 0, 0, 1.14 * m, 1.14);
  const folded = () => { for (const [x, y] of [[-10.5, -11], [-3.6, -13.5], [3.6, -13.5], [10, -11]]) el(x, y, 6, 6.2, GL); for (const x of [-7, 0, 6.8]) ln(`M${x} -16.5q1.6 6 0 12`, GL2, 2); }, across = () => { const t = new Path2D("M13 6Q7 -1 -3 1.5"); c.strokeStyle = INK; c.lineWidth = 9.6 + 4.4; c.stroke(t); c.strokeStyle = GL; c.lineWidth = 9.6; c.stroke(t); };
  const knuckles = "M-15 7C-18 -1 -18 -9 -15 -14Q-11 -19 -7 -17.5Q-3.5 -21.5 0 -19.5Q4 -21.5 7.5 -18Q12 -18.5 15 -13C17 -7 17 3 13 10C7 16 -10 16 -15 7Z";
  if (shape === "open") { const F: Fg[] = [[-10.5, -11, -0.34, 21, 0.1, 9], [-3.8, -13, -0.12, 27, 0.03, 9.4], [3.4, -13, 0.08, 28, -0.03, 9.4], [10, -11, 0.3, 24, -0.08, 9.4]].map((f, i) => [f[0], f[1], f[2] + fw(i, 0.05), f[3], f[4] + fw(i + 1, 0.1), f[5]] as Fg); mass([...F, [9, 5, 1.02, 25, -0.45, 10.4]]); ln("M9 -5Q2 -1 4 9", GL2, 2); ln("M-9 -6Q-2 -3 5 -7", GL2, 1.7); }
  else if (shape === "relax") { const F: Fg[] = [[-10, -9, 0.02, 18, 0.34, 8.8], [-3.6, -11, 0.05, 23, 0.36, 9.2], [3, -11, 0.07, 24, 0.36, 9.2], [9.2, -9, 0.1, 21, 0.34, 9.2]].map((f, i) => [f[0], f[1], f[2] + fw(i, 0.05), f[3], f[4] + fw(i + 2, 0.12), f[5]] as Fg); mass([...F, [10, 6, 0.62, 20, -0.5, 9.8]]); for (let i = 0; i < 3; i++) gap(F[i], F[i + 1], 0.8); }
  else if (shape === "point") { mass([[10, -11, 0.02 + fw(1, 0.03), 33, 0.04, 9.8]], knuckles); for (const x of [-7.5, -0.6]) ln(`M${x} -16.5q1.6 6 0 12`, GL2, 2); ln("M5.5 -15q1 5 0 9", GL2, 2); across(); }
  else if (shape === "thumb") { mass([[7, -8, 0.14 + fw(1, 0.04), 30, -0.24, 11.4]], "M-16 8C-20 0 -19 -10 -14 -14Q0 -17 12 -13C17 -7 17 5 12 11C5 16 -10 16 -16 8Z"); for (const y of [-7, -0.5, 6]) ln(`M-16.5 ${y}q8 -2 16 0.5`, GL2, 2); }
  else { mass([], knuckles); folded(); across(); }
  pop();
};

// ---------------- props, drawn in the hand (hand at the origin) ----------------
const bill = (x: number, y: number) => { push(x, y); sh("M-17 -31H17V31H-17Z", lg(-17, 0, 17, 0, "#b9efab", "#6cbf72"), 4.5); el(0, 0, 9, 12, "#e8ffd9", 2.5, 0, "#2f7a45"); txt("$", 0, 1, 17, "#2f7a45"); pop(); };
const fan = (as: number[]) => as.forEach((a) => { push(0, 6, a); bill(0, -44); pop(); });
const PROPS: Record<PropName, (k: number, t: number) => void> = {
  scanner: () => { sh("M-9 26L-11 -12H11L9 26Q0 31 -9 26Z", lg(-11, 0, 11, 0, "#59618a", "#39406a"), 5); sh("M-20 -44Q-22 -14 -10 -10H14Q24 -16 22 -44Q0 -54 -20 -44Z", lg(-20, -44, 22, -10, "#ffe27a", "#f3a52c"), 6); sh("M-13 -49H15V-41H-13Z", "#ff4a4a", 3); },
  hammer: () => { sh("M-5 40L-5 -66H5L5 40Z", lg(-5, 0, 5, 0, "#e9b36c", "#a8672e"), 5); sh("M-34 -92H34Q42 -76 34 -60H-34Q-42 -76 -34 -92Z", lg(0, -92, 0, -60, "#ff8d7a", "#d9402f", "#8f2020"), 6); ln("M-22 -92V-60M22 -92V-60", "#ffd0b8", 3); },
  receipt: (k, t) => { const n = 9, l = 150 * k; let r = "M-19 -14", q = ""; for (let i = 0; i <= n; i++) { const y = -14 + (l * i) / n, x = 5 * sin(t * 0.12 + i * 0.7) * (i / n); r += `L${-19 + x} ${y}`; q = `L${19 + x} ${y}` + q; }
    const p = sh(r + q + "Z", lg(-19, 0, 19, 0, "#ffffff", "#fff7e4", "#d9cfe6"), 4.5); clip(p); for (let i = 1; i < n * 2; i++) { const y = -14 + (l * i) / (n * 2), x = 5 * sin(t * 0.12 + i * 0.35) * (i / (n * 2)); ln(`M${-13 + x} ${y}h${12 + 12 * R(i)}`, "#6b6280", 2.2); } pop(); },
  dumbbell: () => { ln("M-46 0H46", INK, 15); ln("M-46 0H46", "#c9cfdf", 7); for (const s of [-1, 1]) { push(s * 52, 0); sh("M-9 -30H9V30H-9Z", lg(0, -30, 0, 30, "#8d86b8", "#3a3358"), 6); push(s * 15, 0); sh("M-7 -21H7V21H-7Z", lg(0, -21, 0, 21, "#8d86b8", "#3a3358"), 5); pop(); pop(); } },
  burger: (k, t) => { sh("M-5 34L-4 -44H4L5 34Z", "#c9cfdf", 5); sh("M-27 -52H27L20 -43H-20Z", "#dfe4ef", 5); push(0, -56 - 70 * k, k > 0.02 ? t * 0.25 : 0); sh("M-30 0Q0 12 30 0V6Q0 16 -30 6Z", "#7a3b1f", 5); sh("M-32 0Q-16 8 -8 1Q0 9 10 1Q20 8 32 0Z", "#6ecb3c", 4); sh("M-30 -2C-30 -30 30 -30 30 -2Q0 5 -30 -2Z", lg(0, -26, 0, 0, "#ffcf73", "#d9822b"), 5); [-14, 0, 13].forEach((x, i) => el(x, -14 - (i % 2) * 4, 2.6, 1.6, "#fff4cf")); pop(); },
  cash: () => fan([-0.6, -0.3, 0, 0.3, 0.6]),
  four: () => fan([-0.42, -0.14, 0.14, 0.42]),
  umbrella: () => { ln("M0 46V-150", INK, 11); ln("M0 46V-150", "#d9b27a", 5); const p = sh("M-118 -104C-108 -196 108 -196 118 -104Q98 -122 78 -104Q58 -122 39 -104Q19 -122 0 -104Q-19 -122 -39 -104Q-58 -122 -78 -104Q-98 -122 -118 -104Z", "#f7d13c", 7); clip(p); sh("M-78 -104Q-60 -180 0 -176Q-34 -150 -39 -104Z", "#ff6a5a", 0); sh("M78 -104Q60 -180 0 -176Q34 -150 39 -104Z", "#ff6a5a", 0);
    c.fillStyle = lg(-118, 0, 118, 0, "rgba(255,255,255,.35)", "rgba(255,255,255,0)", "rgba(60,20,90,.4)"); c.fillRect(-120, -200, 240, 100); pop(); ln("M0 -176Q-34 -150 -39 -104M0 -176Q34 -150 39 -104M0 -174Q-70 -160 -78 -104M0 -174Q70 -160 78 -104", INK, 3.5); },
  spoon: () => { ln("M0 34V-26", INK, 13); ln("M0 34V-26", "#e9edf7", 6); el(0, -46, 17, 24, lg(-17, -60, 17, -30, "#ffffff", "#aeb6cc"), 5.5); ln("M-7 -56Q-11 -46 -7 -37", "#ffffff", 3.5); },
  stamp: () => { sh("M-9 -22Q-16 -40 0 -44Q16 -40 9 -22L11 6H-11Z", lg(-11, 0, 11, 0, "#e5a765", "#93562a"), 5); sh("M-26 6H26V22H-26Z", lg(0, 6, 0, 22, "#ff6a5a", "#b02a2a"), 5.5); },
  pencil: () => { push(0, 0, 0.5); sh("M-5 -44H5V22L0 36L-5 22Z", "#ffc93c", 4); sh("M-5 -52H5V-43H-5Z", "#ff8fa3", 3.5); pop(); },
  lens: () => { ln("M0 34V-16", INK, 15); ln("M0 34V-16", "#b06a34", 8); el(0, -50, 34, 34, "rgba(190,230,255,.45)", 9); el(0, -50, 34, 34, null, 4, 0, "#f2c230"); ln("M-18 -62Q-8 -76 8 -74", "#ffffff", 4); },
  cane: () => { ln("M0 112V-20Q0 -42 22 -38", INK, 13); ln("M0 112V-20Q0 -42 22 -38", "#a8672e", 6.5); },
  tongs: () => { ln("M-4 24Q-14 -30 -5 -74M4 24Q14 -30 5 -74", INK, 9); ln("M-4 24Q-14 -30 -5 -74M4 24Q14 -30 5 -74", "#d5dae8", 4); },
};

// ---------------- limbs ----------------
/** two-bone limb of constant length */
const ik = (a: V2, b: V2, l1: number, l2: number, side: number): { k: V2; e: V2 } => { const dx = b[0] - a[0], dy = b[1] - a[1], d0 = hypot(dx, dy) || 1, m = (l1 + l2) * 0.985, u: V2 = [dx / d0, dy / d0], d = min(m, max(abs(l1 - l2) + 4, d0)); const e: V2 = [a[0] + u[0] * d, a[1] + u[1] * d], q = (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), h = Math.sqrt(max(0, 1 - q * q)) * l1; return { k: [a[0] + u[0] * q * l1 - u[1] * h * side, a[1] + u[1] * q * l1 + u[0] * h * side], e }; };
/** anatomical limb: joint a, joint k (elbow / knee), joint b. Widths at the three joints plus a muscle bulge in each segment; the joint keeps its corner */
const limb = (a: V2, k: V2, b: V2, w: [number, number, number], bulge: [number, number], fill: (x0: number, y0: number, x1: number, y1: number) => Fill, crease: string | null) => {
  const L: V2[] = [], Q: V2[] = [], N = 22, r = 0.2; const at = (u: number): V2 => { const p = (m: V2, n: V2, q: number): V2 => [m[0] + (n[0] - m[0]) * q, m[1] + (n[1] - m[1]) * q]; if (u < 0.5 - r) return p(a, k, u * 2); if (u > 0.5 + r) return p(k, b, u * 2 - 1); const A = p(a, k, 1 - 2 * r), B = p(k, b, 2 * r), v = (u - 0.5 + r) / (2 * r); return p(p(A, k, v), p(k, B, v), v); };
  for (let i = 0; i <= N; i++) { const u = i / N, p = at(u), q0 = at(max(0, u - 0.03)), q1 = at(min(1, u + 0.03)), dx = q1[0] - q0[0], dy = q1[1] - q0[1], d = hypot(dx, dy) || 1, h = u < 0.5 ? w[0] + (w[1] - w[0]) * u * 2 + bulge[0] * sin(PI * u * 2) : w[1] + (w[2] - w[1]) * (u * 2 - 1) + bulge[1] * sin(PI * Math.pow(u * 2 - 1, 0.7)); L.push([p[0] - (dy / d) * h / 2, p[1] + (dx / d) * h / 2]); Q.unshift([p[0] + (dy / d) * h / 2, p[1] - (dx / d) * h / 2]); }
  const P = new Path2D(); [...L, ...Q].forEach((p, i) => P[i ? "lineTo" : "moveTo"](p[0], p[1])); P.closePath(); const dx = b[0] - a[0], dy = b[1] - a[1], d = hypot(dx, dy) || 1, n: V2 = [-dy / d, dx / d], z = w[0] / 2, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, sg = n[0] >= 0 ? 1 : -1;
  sh(P, fill(mx - n[0] * z * sg, my - n[1] * z * sg, mx + n[0] * z * sg, my + n[1] * z * sg), W * 0.88);
  if (crease) { const t = hypot(k[0] - mx, k[1] - my); if (t > 12) { const ux = (mx - k[0]) / t, uy = (my - k[1]) / t; ln(`M${k[0] + ux * w[1] * 0.42} ${k[1] + uy * w[1] * 0.42}l${-ux * 8 + uy * 3} ${-uy * 8 - ux * 3}`, crease, 2.6); } } };
const mj = (x: number) => { const q = max(0, min(1, x)); return q * q * (3 - 2 * q); };
const bendAt = (a: V2, k: V2, b: V2, r: number) => (u: number): V2 => { const p = (m: V2, n: V2, q: number): V2 => [m[0] + (n[0] - m[0]) * q, m[1] + (n[1] - m[1]) * q]; if (u < 0.5 - r) return p(a, k, u * 2); if (u > 0.5 + r) return p(k, b, u * 2 - 1); const A = p(a, k, 1 - 2 * r), B = p(k, b, 2 * r), v = (u - 0.5 + r) / (2 * r); return p(p(A, k, v), p(k, B, v), v); };
const ribbon = (at: (u: number) => V2, u0: number, u1: number, w: (u: number) => number) => { const A: V2[] = [], B: V2[] = [], N = 26; for (let i = 0; i <= N; i++) { const u = u0 + ((u1 - u0) * i) / N, p = at(u), g = at(max(0, u - 0.02)), h = at(min(1, u + 0.02)), dx = h[0] - g[0], dy = h[1] - g[1], d = hypot(dx, dy) || 1, z = w(u) / 2; A.push([p[0] - (dy / d) * z, p[1] + (dx / d) * z]); B.unshift([p[0] + (dy / d) * z, p[1] - (dx / d) * z]); } const P = new Path2D(); [...A, ...B].forEach((p, i) => P[i ? "lineTo" : "moveTo"](p[0], p[1])); P.closePath(); return P; };
const skinFill = (x0: number, y0: number, x1: number, y1: number) => lg(x0, y0, x1, y1, "#ffffff", GL, GS);
/** trousers: [light, main, dark] or "skin" (bare legs) */
const LEGS: Record<string, [string, string, string] | "skin"> = { dad: ["#a9794a", "#7d5230", "#4c3024"], max: ["#63b85c", "#3b8f4a", "#235f3a"], clerk: ["#4d5c96", "#2f3a6b", "#1b2145"], gym: "skin", rich: ["#ffe68c", "#e0a528", "#9c6516"], grill: ["#6a92d6", "#3f62a8", "#253c72"], boat: ["#ffffff", "#e9e6f2", "#a9a3c4"], disco: ["#b06cf0", "#7a30c0", "#43187a"], mom: "skin", girl: "skin", gramps: ["#b9a487", "#8d7960", "#594a3c"], kid: "skin" };
const shoe = (x: number, y: number, a: number, dir: number, L: Look) => { push(x, y, a, dir, 1);
  sh("M-15 -30Q-2 -36 13 -30L15 -15C30 -12 38 -5 37 5Q36 10 28 10H-15Q-21 -6 -15 -30Z", lg(0, -32, 0, 10, L.shoe, L.shoe2), 7); sh("M-18 3Q10 8 38 2Q40 13 30 14H-14Q-20 12 -18 3Z", "#fff3df", 5.5); ln("M0 -24L16 -17M-1 -15L20 -10", "#fff3df", 3.4); ln("M-9 -24Q-12 -14 -9 -6", "rgba(255,255,255,.45)", 3); pop(); };

// ---------------- face ----------------
const face = (f: Face, L: Look, t: number) => {
  const o = f.eyes ?? "open", lk = f.look ?? [0, 0], soot = L.skin === "soot";
  const bl = f.blush ?? 0.5; for (const s of [-1, 1]) { el(s * 60, 32, 19, 13, rg(s * 60, 32, 19, `rgba(240,110,110,${0.5 * bl})`, "rgba(240,110,110,0)")); if (L.freckles) [[-8, 0], [1, -5], [8, 2], [0, 6]].forEach(([u, v]) => el(s * (58 + u), 30 + v, 2.4, 2, "#c9764f")); }
  for (const s of [-1, 1]) { push(s * 33, -4);
    const br = f.brow ?? 0;
    if (o === "open" || o === "shock") { const k = o === "shock" ? 1.16 : 1, e = el(0, 0, 24 * k, 26 * k, "#ffffff", 5); clip(e); el(lk[0] * 11, 2 + lk[1] * 11, o === "shock" ? 5.5 : 10, o === "shock" ? 6 : 11, INK); el(lk[0] * 11 + 3.4, -2 + lk[1] * 11, 3, 3.4, "#ffffff"); c.fillStyle = "rgba(90,70,140,.16)"; c.fillRect(-30, -30, 60, 13); pop();
      const lid = f.lid ?? 0; if (lid > 0.02) { clip(e); const y = -27 + 50 * lid; c.fillStyle = soot ? "#7d7688" : "#dccfe4"; c.fillRect(-34, -40, 68, 40 + y); pop(); const hw = Math.sqrt(max(0, 1 - (y / 27) ** 2)) * 25; ln(`M${-hw} ${y}Q0 ${y - 3} ${hw} ${y}`, INK, 6.5); }
      if (L.lash) ln(`M${s * 18} -18l${s * 13} -9M${s * 22} -10l${s * 13} -4`, INK, 4.5);
    } else if (o === "arc") ln("M-22 6Q0 -24 22 6", INK, 8);
    else if (o === "shut") ln("M-21 0Q0 11 21 0", INK, 7);
    else ln(s < 0 ? "M-19 -14L14 1L-19 15" : "M19 -14L-14 1L19 15", INK, 7.5);
    push(0, -40 - br * 14 - (o === "shock" ? 8 : 0), -s * (f.browA ?? 0)); ln("M-19 4Q-8 -6 5 -6", soot ? INK : L.hairD, 9.5); ln("M2 -6Q12 -5 20 3", soot ? INK : L.hairD, 6.5); ln("M-15 2Q0 -6 14 1", L.hairL, 2.6); pop(); pop(); }
  ln("M-5 24Q1 30 7 24", soot ? "#4b4358" : "#b58f9f", 4.5);
  const m = f.mouth ?? "line", k = f.open ?? 0.6; push(0, L.name === "dad" ? 71 : L.name === "grill" || L.name === "boat" ? 62 : 54);
  if (m === "line") ln("M-16 0Q0 -2 17 1", INK, 6.5); else if (m === "smile") ln("M-24 -5Q0 17 24 -5", INK, 6.5); else if (m === "smirk") ln("M-16 4Q8 6 23 -8", INK, 6.5); else if (m === "frown") ln("M-18 7Q0 -9 18 7", INK, 6.5); else if (m === "wobble") ln("M-22 2q6 -8 11 0t11 0t11 0t11 0", INK, 6);
  else if (m === "grit") { const p = sh("M-28 -9Q0 -15 28 -9Q32 2 26 12Q0 18 -26 12Q-32 2 -28 -9Z", "#ffffff", 6); clip(p); ln("M-30 1Q0 4 30 1M-14 -16V18M0 -16V18M14 -16V18", INK, 3.4); pop(); }
  else { const w = m === "o" ? 11 + 7 * k : m === "sing" ? 24 + 5 * k : m === "grin" ? 29 : 17 + 8 * k, h = m === "o" ? 9 + 13 * k : m === "sing" ? 10 + 16 * k : m === "grin" ? 12 + 8 * k : 4 + 15 * k, cy = m === "sing" ? h - 10 : 2;
    const p = m === "grin" ? sh(`M${-w} -8Q0 -3 ${w} -8Q${w * 0.8} ${h * 1.35} 0 ${h * 1.4}Q${-w * 0.8} ${h * 1.35} ${-w} -8Z`, "#5c1228", 6) : el(0, cy, w, h, "#5c1228", 6); clip(p);
    if (m !== "o") { const ty = m === "grin" ? -10 : cy - h - 2; sh(`M-30 ${ty}H30V${ty + 9 + k * 3}Q0 ${ty + 13 + k * 3} -30 ${ty + 9 + k * 3}Z`, "#ffffff", 2.5); if (L.name === "max") ln(`M0 ${ty}V${ty + 13}`, INK, 5); }
    el(0, (m === "grin" ? h * 1.3 : cy + h) - 2, w * 0.72, h * 0.5, "#f2586b"); pop(); sh(p, null, 6); }
  pop();
  if (f.sweat) { push(84, -42 + 30 * ((t * 0.02) % 1)); sh("M0 -15Q13 4 0 11Q-13 4 0 -15Z", "#8fd8ff", 4); pop(); }
  if (f.tear) for (const s of [-1, 1]) { const y = ((t * 0.03 + (s + 1) * 0.25) % 1) * 44; push(s * 40, 22 + y); sh("M0 -11Q9 3 0 9Q-9 3 0 -11Z", "#8fd8ff", 3.5); pop(); }
};

/** polyline with every corner rounded by r */
const soft = (P: V2[], r: number) => { let d = ""; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], n = P[i + 1]; if (!n) { d += `L${b[0]} ${b[1]}`; break; } const l0 = hypot(b[0] - a[0], b[1] - a[1]), l1 = hypot(n[0] - b[0], n[1] - b[1]), q = min(r, l0 * 0.48), z = min(r, l1 * 0.48); d += `L${b[0] + ((a[0] - b[0]) * q) / l0} ${b[1] + ((a[1] - b[1]) * q) / l0}Q${b[0]} ${b[1]} ${b[0] + ((n[0] - b[0]) * z) / l1} ${b[1] + ((n[1] - b[1]) * z) / l1}`; } return d; };
// ---------------- hair and hats (behind, in front) ----------------
const strands = (p: Path2D, x0: number, x1: number, y0: number, y1: number, L: Look, n = 16, bend = 10) => { clip(p); for (let i = 0; i < n; i++) { const x = x0 + ((x1 - x0) * (i + 0.5)) / n; c.globalAlpha = 0.55; ln(`M${x} ${y0}Q${x + bend * (R(i) - 0.5) * 3} ${(y0 + y1) / 2} ${x + (x / 90) * 12} ${y1}`, i % 2 ? L.hairL : L.hairD, 2 + 2.4 * R(i + 5)); } c.globalAlpha = 1; pop(); };
let MO = 0; // an open mouth lifts the moustache
/** coarse hand-drawn hairs, uneven in length, weight and direction, fanning out from the middle */
const bristle = (p: Path2D, x0: number, x1: number, y0: number, y1: number, L: Look, n: number) => { clip(p); for (let i = 0; i < n; i++) { const x = x0 + ((x1 - x0) * (i + R(i + 3))) / n, u = (x - (x0 + x1) / 2) / ((x1 - x0) / 2), a = y0 + (y1 - y0) * 0.45 * R(i + 11), b = a + (y1 - y0) * (0.35 + 0.5 * R(i + 23)), q = u * 11 + 6 * (R(i + 31) - 0.5); c.globalAlpha = 0.8; ln(`M${x} ${a}Q${x + q * 0.2} ${(a + b) / 2} ${x + q} ${b}`, i % 3 === 0 ? L.hairL : L.hairD, 1.8 + 2.8 * R(i + 41)); } c.globalAlpha = 1; pop(); };
/** full moustache that grows into the beard, lifted by an open mouth */
const tache = (L: Look) => { c.save(); c.translate(0, -2 - MO * 0.35); const p = new Path2D("M-2 27C-14 18 -34 20 -50 27C-62 32 -72 30 -80 24C-78 44 -62 54 -46 51C-30 50 -14 46 0 39C16 47 32 51 48 50C64 52 78 42 79 23C70 31 60 31 49 26C34 19 14 18 -2 27Z"); sh(p, lg(0, 18, 0, 54, L.hairL, L.hair, L.hairD), 5.5); bristle(p, -78, 78, 20, 54, L, 24); c.restore(); };
/** beard silhouette with uneven tufts along the jaw */
const BEARD = `M-97 -12C-103 18 -99 40 -92 56${"@"}C101 34 102 8 97 -12C84 14 62 25 35 33C45 58 33 87 1 88C-35 87 -44 59 -33 35C-60 26 -84 14 -97 -12Z`;
const beardPath = () => new Path2D(BEARD.replace("@", soft([[-92, 56], [-99, 72], [-84, 74], [-88, 90], [-72, 90], [-71, 107], [-54, 102], [-48, 119], [-31, 110], [-21, 126], [-6, 114], [6, 129], [17, 114], [31, 123], [39, 109], [56, 115], [60, 99], [76, 101], [77, 84], [92, 80], [88, 64], [98, 48]], 8)));
const HB: Record<string, (L: Look, t: number) => void> = {
  clerk: (L) => { el(0, -128, 46, 40, rg(-12, -140, 62, L.hairL, L.hair, L.hairD), W); ln("M-28 -140Q0 -166 26 -142M-34 -122Q0 -146 34 -124", L.hairL, 3.5); sh("M-96 -30C-114 40 -98 84 -70 88L-40 -60ZM96 -30C114 40 98 84 70 88L40 -60Z", L.hair, W); },
  mom: (L) => { const p = sh("M-96 -40C-140 30 -122 108 -84 112Q0 80 84 112C122 108 140 30 96 -40Z", lg(-110, 0, 110, 0, L.hairL, L.hair, L.hairD), W); strands(p, -120, 120, -40, 112, L, 18); },
  girl: (L, t) => { for (const s of [-1, 1]) { push(s * 94, -34, s * (0.18 + 0.07 * sin(t * 0.13 + s))); const p = sh(`M0 -12C${s * 46} -30 ${s * 66} 40 ${s * 34} 92Q${s * 10} 64 ${s * 2} 14Z`, lg(0, -20, 0, 90, L.hairL, L.hair, L.hairD), W); strands(p, s > 0 ? 0 : -60, s > 0 ? 60 : 0, -20, 92, L, 7); pop(); } },
  disco: (L) => { const p = new Path2D(); for (let i = 0; i < 17; i++) { const a = PI * (0.86 + (1.28 * i) / 16), q = 112 + 6 * R(i); p.moveTo(cos(a) * q + 28, sin(a) * q - 10); p.arc(cos(a) * q, sin(a) * q - 10, 28, 0, 2 * PI); } c.strokeStyle = INK; c.lineWidth = W * 2; c.stroke(p); c.fillStyle = L.hair; c.fill(p); el(0, -16, 116, 108, rg(-30, -60, 150, L.hairL, L.hair, L.hairD)); for (let i = 0; i < 40; i++) { const a = R(i) * 7, q = 50 + 74 * R(i + 50); ln(`M${cos(a) * q} ${sin(a) * q - 14}q6 -8 12 0`, i % 2 ? L.hairL : L.hairD, 3); } },
};
const HF: Record<string, (L: Look, t: number) => void> = {
  dad: (L, t) => { for (const s of [-1, 1]) { const p = sh(`M${s * 80} -48C${s * 118} -52 ${s * 116} 22 ${s * 94} 34C${s * 92} 12 ${s * 84} -14 ${s * 80} -48Z`, lg(0, -50, 0, 34, L.hairL, L.hair, L.hairD), W); strands(p, s > 0 ? 80 : -112, s > 0 ? 112 : -80, -48, 34, L, 5); }
    [-1, 0, 1].forEach((i) => { const w = 7 * sin(t * 0.14 + i), d = `M${i * 13} -94q${i * 10 + w * 0.4} -26 ${i * 17 + w} -44`; ln(d, INK, 8.5); ln(d, L.hair, 3.6); }); ln("M-46 -72Q-24 -87 4 -87", "rgba(255,255,255,.9)", 6);
    c.save(); c.translate(0, -6 - MO); const m = [[-3, 30], [-20, 22], [-42, 25], [-58, 37], [-71, 49], [-60, 52], [-63, 60], [-49, 57], [-45, 65], [-34, 58], [-27, 64], [-17, 55], [-9, 57], [1, 45], [10, 56], [19, 54], [26, 63], [36, 57], [44, 66], [51, 57], [64, 61], [61, 51], [74, 46], [57, 34], [40, 24], [19, 23], [5, 31]] as V2[], o = [0, 1].map((k) => m[k]), p = new Path2D(`M${(m[0][0] + m[1][0]) / 2} ${(m[0][1] + m[1][1]) / 2}${soft([m[0], ...m.slice(1), m[0], m[1]], 7)}Z`); void o; sh(p, lg(0, 22, 0, 62, L.hairL, L.hair, L.hairD), 6.4); bristle(p, -70, 72, 24, 64, L, 26); c.restore(); },
  max: (L, t) => { const w = 3 * sin(t * 0.11); const p = sh(`M-98 6C-122 -60 -92 -112 -58 -116${soft([[-58, -116], [-68, -146], [-26, -124], [-8 + w, -163], [18, -126], [60 + w, -152], [52, -112]], 19)}C98 -104 118 -48 98 8C92 -18 84 -32 74 -42${soft([[74, -42], [58, -38], [40, -60], [14, -43], [-4, -64], [-30, -43], [-44, -60], [-70, -38]], 14)}C-84 -22 -92 -8 -98 6Z`, lg(0, -150, 0, 0, L.hairL, L.hair, L.hairD), W); strands(p, -104, 104, -140, 6, L, 20); },
  clerk: (L) => { const p = sh("M-98 4C-112 -66 -62 -110 0 -110C62 -110 112 -66 98 4C88 -36 66 -56 14 -70C-30 -62 -80 -40 -98 4Z", lg(0, -110, 0, 0, L.hairL, L.hair, L.hairD), W); strands(p, -100, 100, -110, 4, L, 18); sh("M-40 -112Q0 -98 40 -112L36 -94Q0 -82 -36 -94Z", "#ffcf3c", 6); push(0, 0); ln("M-62 -18Q-34 -40 -5 -14Q-6 26 -33 28Q-62 26 -62 -18ZM62 -18Q34 -40 5 -14Q6 26 33 28Q62 26 62 -18ZM-62 -18L-80 -32M62 -18L80 -32", "#e2325e", 6); pop(); },
  gym: (L) => { const p = sh("M-92 -46L-84 -128Q0 -150 84 -128L92 -46Q0 -74 -92 -46Z", lg(0, -140, 0, -46, L.hairL, L.hair, L.hairD), W); strands(p, -90, 90, -136, -46, L, 20, 2); sh("M-97 -54Q0 -84 97 -54L96 -32Q0 -60 -96 -32Z", "#ffffff", 7); sh("M-97 -47Q0 -76 97 -47L97 -40Q0 -68 -97 -40Z", "#f0342f", 0); },
  rich: (L) => { const p = sh("M-98 10C-114 -70 -66 -116 8 -116C70 -116 110 -70 98 10C92 -34 70 -66 28 -76C-10 -60 -66 -56 -84 -36Z", lg(-90, -110, 90, 0, L.hairL, L.hair, L.hairD), W); strands(p, -100, 100, -114, 6, L, 16, 18); el(33, -4, 33, 34, null, 7, 0, "#f2c230"); ln("M62 12Q84 60 70 108", "#f2c230", 4); sh("M0 38C-12 30 -40 36 -66 22C-54 50 -18 52 0 44C18 52 54 50 66 22C40 36 12 30 0 38Z", L.hairD, 5); },
  grill: (L) => {
    const q = beardPath(); sh(q, lg(0, 10, 0, 122, L.hairL, L.hair, L.hairD), W); bristle(q, -100, 100, 4, 124, L, 46);
    sh("M-100 -44C-104 -112 -60 -134 0 -134C60 -134 104 -112 100 -44Q0 -70 -100 -44Z", lg(-100, 0, 100, 0, "#ff7a5c", "#e23b2e", "#9c1f2b"), W); sh("M-78 -58Q0 -76 78 -58Q120 -52 128 -34Q60 -58 -78 -46Z", "#b02430", 7); el(0, -98, 28, 22, "#fff3df", 5); txt("BBQ", 0, -97, 19, "#b02430"); },
  boat: (L) => { const q = beardPath(); sh(q, lg(0, 10, 0, 122, L.hairL, L.hair, L.hairD), W); bristle(q, -100, 100, 4, 124, L, 40); sh("M-104 -60C-132 -118 -60 -142 0 -142C60 -142 132 -118 104 -60Q0 -86 -104 -60Z", "#ffffff", W); sh("M-98 -64Q0 -90 98 -64L98 -42Q0 -68 -98 -42Z", "#22386e", 7); sh("M-74 -50Q0 -70 74 -50Q88 -32 70 -32Q0 -50 -70 -32Q-88 -32 -74 -50Z", "#171527", 6); ln("M0 -124V-92M-13 -104Q0 -84 13 -104M-9 -116H9", "#d9a520", 6); },
  disco: () => { for (const s of [-1, 1]) sh(`M${s * 8} -20H${s * 62}Q${s * 66} 14 ${s * 36} 20Q${s * 8} 16 ${s * 8} -20Z`, "rgba(255,120,40,.72)", 6.5); ln("M-9 -14H9", INK, 7); ln("M-48 -12L-32 8M22 -12L38 8", "rgba(255,255,255,.8)", 4); },
  mom: (L) => { const p = sh("M-100 14C-116 -70 -60 -112 0 -112C60 -112 116 -70 100 14C92 -20 74 -52 34 -66C-2 -46 -70 -40 -100 14Z", lg(-90, -110, 90, 0, L.hairL, L.hair, L.hairD), W); strands(p, -100, 100, -110, 10, L, 18, 14); for (const s of [-1, 1]) el(s * 99, 50, 10, 14, null, 6, 0, "#f2c230"); },
  girl: (L) => { const p = sh("M-98 2C-112 -68 -60 -112 0 -112C60 -112 112 -68 98 2C90 -32 66 -52 44 -58L0 -84L-44 -58C-66 -52 -90 -32 -98 2Z", lg(0, -112, 0, 0, L.hairL, L.hair, L.hairD), W); strands(p, -100, 100, -110, 0, L, 18); for (const s of [-1, 1]) { push(s * 92, -52, s * 0.3); sh("M0 0L-26 -20Q-34 0 -26 20ZM0 0L26 -20Q34 0 26 20Z", "#ffd23c", 6); el(0, 0, 8, 9, "#ffae1c", 5); pop(); } },
  gramps: (L) => { for (const s of [-1, 1]) { const p = new Path2D(); [[84, -30], [98, -8], [92, 18]].forEach(([x, y]) => { p.moveTo(s * x + 20, y); p.arc(s * x, y, 20, 0, 2 * PI); }); c.strokeStyle = INK; c.lineWidth = W * 2; c.stroke(p); c.fillStyle = L.hair; c.fill(p); } ln("M-40 -74Q-18 -88 10 -87", "#ffffff", 7); ln("M-62 -32H-6V26H-62ZM62 -32H6V26H62Z", INK, 8); ln("M-62 -32H-6V26H-62ZM62 -32H6V26H62Z", "#c99a3c", 3.5); },
  kid: (L) => { const p = sh("M-98 0L-94 -50H94L98 0Q84 -28 66 -34L40 -44L20 -32L-6 -44L-30 -32L-56 -44Q-84 -28 -98 0Z", L.hair, 7); strands(p, -96, 96, -50, 0, L, 14); sh("M-100 -44C-104 -116 -52 -130 0 -130C52 -130 104 -116 100 -44Q0 -72 -100 -44Z", lg(-100, 0, 100, 0, "#63c8ff", "#2c86e0", "#1c4fa6"), W); sh("M84 -56Q0 -78 -84 -56Q-128 -52 -138 -34Q-70 -58 84 -46Z", "#ffd23c", 7); el(0, -129, 8, 6, "#ffd23c", 5); },
};

// ---------------- clothes (drawn inside the clipped torso; hip at 0, neck at -166) ----------------
let LAP: HTMLCanvasElement | null = null, BODY: HTMLCanvasElement | null = null; // scratch canvas for a curled torso
let HEM = 0; // the hem trails behind the body
const tee = (w: number) => `M${-46 * w} -165C${-68 * w} -163 ${-79 * w} -128 ${-79 * w} -92C${-79 * w - HEM * 0.5} -62 ${-87 * w - HEM} -44 ${-84 * w - HEM} -18Q${-82 * w - HEM} 1 ${-62 * w - HEM} 4Q${-HEM} ${15 + abs(HEM) * 0.4} ${60 * w - HEM} 5Q${81 * w - HEM} 2 ${84 * w - HEM} -17C${88 * w - HEM} -42 ${80 * w - HEM * 0.5} -60 ${78 * w} -90C${77 * w} -128 ${70 * w} -162 ${47 * w} -166Q0 -151 ${-46 * w} -165Z`;
const DRESS: Record<string, (L: Look) => void> = {
  dad: (L) => { for (let i = -5; i < 6; i++) { ln(`M${i * 18} -170V10`, "rgba(255,255,255,.4)", 3.5); ln(`M-100 ${-80 + i * 18}H100`, "rgba(20,30,90,.3)", 3.5); } sh("M-110 -34H110V40H-110Z", lg(-90, 0, 90, 0, "#a9794a", "#7d5230", "#4c3024"), 6); sh("M-110 -46H110V-28H-110Z", "#4a2a1c", 5); sh("M-14 -50H14V-24H-14Z", "#f2c230", 5); for (const s of [-1, 1]) { sh(`M${s * 30} -172L${s * 52} -170L${s * 50} -44H${s * 32}Z`, "#f0a52c", 5); el(s * 41, -54, 5, 5, "#fff3df", 3); } sh("M-30 -172L0 -140L30 -172L20 -178H-20Z", L.light, 5); },
  max: () => { for (let i = 0; i < 4; i++) ln(`M-100 ${-150 + i * 22}H100`, "#ff8a2c", 9); sh("M-110 -86H-46V-118H46V-86H110V40H-110Z", lg(-80, 0, 80, 0, "#63b85c", "#3b8f4a", "#235f3a"), 6.5); sh("M-28 -104H28V-72Q0 -62 -28 -72Z", "#4da353", 4.5); for (const s of [-1, 1]) { sh(`M${s * 34} -120L${s * 50} -172H${s * 66}L${s * 48} -112Z`, "#3b8f4a", 5.5); el(s * 42, -108, 7, 7, "#ffd23c", 4); } c.setLineDash([7, 6]); ln("M-74 -78H-40M74 -78H40M0 -60V10", "#c9f2b5", 2.6); c.setLineDash([]); },
  clerk: () => { sh("M-40 -172L0 -70L40 -172Z", "#ffffff", 5); sh("M-10 -150H10L14 -96L0 -84L-14 -96Z", "#ffcf3c", 4.5); for (const s of [-1, 1]) ln(`M${s * 44} -166L0 -62V10`, INK, 5); [-40, -16].forEach((y) => el(12, y, 5.5, 5.5, "#ffcf3c", 3.5)); sh("M28 -112H70V-86H28Z", "#ffffff", 4.5); txt("DEB", 49, -98, 16, "#e2325e"); },
  gym: () => { sh("M-70 -178Q-44 -118 -34 -178M70 -178Q44 -118 34 -178", "#fbf6f6", 6); ln("M0 -120V-74M-46 -112Q-22 -86 0 -100Q22 -86 46 -112", "rgba(60,0,10,.4)", 4.5); txt("GYM", 0, -48, 34, "#ffffff"); sh("M-130 -22H130V40H-130Z", "#2b2c4a", 6); ln("M-120 -12H120", "#ffffff", 4); },
  rich: () => { sh("M-34 -172L0 -60L34 -172Z", "#fff8ea", 5); sh("M-22 -158Q0 -148 22 -158L16 -120Q0 -108 -16 -120Z", "#b03bd0", 5); for (const s of [-1, 1]) sh(`M${s * 36} -170L${s * 64} -140L${s * 46} -122L${s * 2} -56Z`, "#ffe38a", 5); el(6, -38, 6, 6, "#fff3c4", 4); el(6, -14, 6, 6, "#fff3c4", 4); sh("M38 -104H62V-98H38Z", "#b03bd0", 3.5); },
  grill: () => { for (let i = -6; i < 7; i++) ln(`M${i * 17} -170V10`, "rgba(40,0,10,.5)", 6); for (let i = 0; i < 9; i++) ln(`M-120 ${-160 + i * 19}H120`, "rgba(40,0,10,.35)", 6); sh("M-52 -128Q0 -118 52 -128L62 -86H74V14H-74V-86H-62Z", "#fff6e6", 6); ln("M-52 -128L-40 -174M52 -128L40 -174", "#fff6e6", 8); txt("GRILL", 0, -70, 29, "#e23b2e"); txt("DAD", 0, -40, 30, "#e23b2e"); [[-40, -14], [34, -98], [50, -10]].forEach(([x, y]) => el(x, y, 7, 5, "rgba(150,60,20,.55)")); },
  boat: () => { sh("M-30 -172L0 -80L30 -172Z", "#ffffff", 5); for (let i = 0; i < 4; i++) ln(`M${-24 + i * 6} ${-158 + i * 20}H${24 - i * 6}`, "#2f5fd0", 5); for (const s of [-1, 1]) [-70, -40, -12].forEach((y) => el(s * 22, y, 6, 6, "#f2c230", 4)); },
  disco: () => { for (let i = 0; i < 12; i++) el(-70 + 47 * (i % 4) + (Math.floor(i / 4) % 2) * 20, -140 + 52 * Math.floor(i / 4), 12, 12, ["#ffd23c", "#ff6a5a", "#4fd0d8"][i % 3], 3.5); sh("M-26 -176L0 -96L26 -176Z", "#f1e6f0", 5); el(0, -112, 11, 11, "#f2c230", 4.5); for (const s of [-1, 1]) sh(`M${s * 18} -178L${s * 72} -168L${s * 52} -128L${s * 10} -134Z`, "#8a3bd0", 5); },
  mom: () => { for (let i = 0; i < 14; i++) el(-72 + 36 * (i % 5) + (Math.floor(i / 5) % 2) * 18, -128 + 46 * Math.floor(i / 5), 6, 6, "#ffffff"); sh("M-110 -58Q0 -44 110 -58V-38Q0 -24 -110 -38Z", "#f2c230", 5.5); [-18, -9, 0, 9, 18].forEach((x) => el(x, -150 + (18 - abs(x)) * 0.35, 5.5, 5.5, "#ffffff", 3)); },
  girl: () => { for (let i = -4; i < 5; i++) ln(`M${i * 22} -176V14`, "#ffffff", 5); sh("M-24 -168Q0 -150 24 -168L34 -146Q0 -126 -34 -146Z", "#ffffff", 5); el(0, -138, 9, 9, "#ffd23c", 4); },
  gramps: () => { sh("M-26 -172L0 -96L26 -172Z", "#fff3df", 5); ln("M0 -96V12", INK, 5); [-74, -44, -14].forEach((y) => el(12, y, 6, 6, "#5b3720", 4)); for (let i = 0; i < 5; i++) ln(`M-84 ${-130 + i * 28}l14 -10l14 10l14 -10l14 10M84 ${-130 + i * 28}l-14 -10l-14 10l-14 -10l-14 10`, "rgba(255,240,200,.65)", 4); },
  kid: () => { sh("M-100 -110H100V-70H-100Z", "#ffffff", 5); txt("7", 0, -88, 42, "#e23b2e"); },
};

const mk = (name: string, o: Partial<Look>): Look => ({ name, w: 1, s: 1, h: 1, main: "#4f7fe0", dark: "#2f4fa8", light: "#8fb4ff", trim: "#fff3df", shoe: "#8a5534", shoe2: "#4a2a1c", hair: "#b5502a", hairD: "#6f2a18", hairL: "#e8894a", ...o });
export const LOOKS = {
  dad: mk("dad", { w: 1.06, main: "#4a86e0", dark: "#2c55ae", light: "#86b6ff" }),
  max: mk("max", { s: 0.66, h: 1.12, w: 0.94, main: "#ffd23c", dark: "#e59a1c", light: "#fff09a", shoe: "#ef4a3c", shoe2: "#a3222c", hair: "#c2562a", freckles: true }),
  soot: mk("max", { s: 0.66, h: 1.12, w: 0.94, main: "#b59a4a", dark: "#7d6630", light: "#d9c684", shoe: "#8a3a34", shoe2: "#4f2020", hair: "#3c2c30", hairD: "#1c1418", hairL: "#75594f", skin: "soot" }),
  clerk: mk("clerk", { w: 0.95, main: "#19a39a", dark: "#0e6b70", light: "#5fe0d0", shoe: "#2c2c48", shoe2: "#16162a", hair: "#3a2b58", hairD: "#1c1430", hairL: "#7a62ac", lash: true }),
  gym: mk("gym", { w: 1.3, main: "#f0342f", dark: "#a51a2b", light: "#ff7f6a", shoe: "#ffffff", shoe2: "#b9bfd6", hair: "#f2c04a", hairD: "#b57a1c", hairL: "#fff0a8" }),
  rich: mk("rich", { w: 1.0, main: "#f0b52c", dark: "#b0741a", light: "#ffe68c", shoe: "#2a2036", shoe2: "#100b18", hair: "#b9bccb", hairD: "#6e7188", hairL: "#f4f6ff" }),
  grill: mk("grill", { w: 1.2, main: "#e0483a", dark: "#8f1f2b", light: "#ff8a6a", shoe: "#6a5a50", shoe2: "#33282a", hair: "#d9752c", hairD: "#8f3f16", hairL: "#ffb45c" }),
  boat: mk("boat", { w: 1.12, main: "#2d4f9e", dark: "#1b2c66", light: "#6a8fe0", hair: "#f1f1f6", hairD: "#a9acc4", hairL: "#ffffff" }),
  disco: mk("disco", { w: 0.96, main: "#8a3bd0", dark: "#541f8c", light: "#c98aff", hair: "#4a2c22", hairD: "#25140f", hairL: "#87573e" }),
  mom: mk("mom", { w: 0.98, main: "#e23b4c", dark: "#981e3a", light: "#ff8a8a", shoe: "#e23b4c", shoe2: "#8a1a34", hair: "#4a2f2a", hairD: "#23130f", hairL: "#8f6250", lash: true }),
  girl: mk("girl", { s: 0.64, h: 1.12, w: 0.92, main: "#ff7fb0", dark: "#c74482", light: "#ffc0da", shoe: "#7a4ad0", shoe2: "#47248a", hair: "#d0622c", hairD: "#83300f", hairL: "#ff9f5c", lash: true, freckles: true }),
  gramps: mk("gramps", { w: 1.0, main: "#4a8a5a", dark: "#285a3c", light: "#8fcf98", hair: "#f2f2f8", hairD: "#b3b5c9", hairL: "#ffffff" }),
  kid: mk("kid", { s: 0.62, h: 1.12, w: 0.94, main: "#e23b2e", dark: "#951f2a", light: "#ff8a70", shoe: "#2c86e0", shoe2: "#184a94", hair: "#2a2030", hairD: "#100b16", hairL: "#5d4c6c" }),
} satisfies Record<string, Look>;
export type Who = keyof typeof LOOKS;

export const HIP = -140, CANVAS = { w: 900, h: 1060, ox: 450, oy: 860 }, U = 1.7 / 475; // metres per unit (adult = 1.7 m)
const ARM = [70, 72] as const, LEG = [54, 54] as const; // upper = lower within 3 %, hands reach mid-thigh: human ratios
/** spine: part of every lean is a bend (shear), the rest a turn */
const spine = (a: number): [number, number] => { const b = max(-0.4, min(0.4, a)) * 0.6; return [a - b, Math.tan(b)]; };
/** deep bends: the pelvis stays over the legs and the back curls above it, vertebra by vertebra */
const DEEP = 0.34, curl = (a: number, s: number) => a * (0.06 + 0.94 * mj((s + 6) / 120));
const bendPt = (a: number, x: number, y: number): [number, number, number] => { const s = -y, n = 24; let px = 0, py = 0; if (s <= 0) { const q = curl(a, 0); return [x * cos(q) - y * sin(q), x * sin(q) + y * cos(q), q]; } for (let i = 0; i < n; i++) { const q = curl(a, (s * (i + 0.5)) / n); px += (sin(q) * s) / n; py -= (cos(q) * s) / n; } const q = curl(a, s); return [px + x * cos(q), py + x * sin(q), q]; };
/** a hand never travels through its own shoulder: near it the path swings round the outside, so the elbow cannot flip */
const NEAR = 64, around = (S: V2, g: V2, s: number): V2 => { const dx = s * (g[0] - S[0]), dy = g[1] - S[1]; let x = dx; if (abs(dy) < NEAR) { const rim = Math.sqrt(NEAR * NEAR - dy * dy); if (dx < rim) x = dx + (rim - dx) * mj((dx + 50) / 62); } const d = hypot(x, dy) || 1, m = d < 46 ? 46 / d : 1; return [S[0] + s * x * m, S[1] + dy * m]; };
/** wanted hand angle, held inside what a wrist can do; an impossible one falls back to the line of the forearm */
export const wrist = (want: number, fore: number) => { let x = (want - fore) % (2 * PI); if (x > PI) x -= 2 * PI; if (x < -PI) x += 2 * PI; return fore + max(-1.05, min(1.05, x)) * (1 - mj((abs(x) - 1.5) / 0.9)); };
/** head centre, shoulders and hand positions in figure units (ground origin, y negative up), after the body lean */
export const anchors = (L: Look, p: Pose) => { const hy = p.hip ?? HIP, hx = p.hipX ?? 0, st = p.stretch ?? 1, a = p.lean ?? 0, [ra, sk] = spine(a), rot = ([x, y]: V2): V2 => { if (abs(a) > DEEP) { const q = bendPt(a, x, y); return [hx + q[0], hy + q[1]]; } const X = x - y * sk; return [hx + X * cos(ra) - y * sin(ra), hy + X * sin(ra) + y * cos(ra)]; };
  const nk = rot([0, -158 * st]), f = p.fold ?? 0, hd: V2 = [nk[0] + sin(a + f) * 78 * L.h + (p.head?.[0] ?? 0), nk[1] - cos(a + f) * 78 * L.h + (p.head?.[1] ?? 0)];
  const arm = (s: -1 | 1) => { const S = rot([p.side ? (s === p.side ? s * 40 : s * 50) * L.w : s * 62 * L.w, -138 * st]), T = (s < 0 ? p.L : p.R) ?? [s * 98 * L.w, -22], g0: V2 = [hx + T[0], hy + T[1]], g = p.side ? g0 : around(S, g0, s), th = (atan2(s * (g[0] - S[0]), g[1] - S[1]) * 180) / PI, up = th > 0 ? mj((th - 40) / 85) : th < -115 ? mj((-th - 115) / 55) : 0, b = (s < 0 ? p.bL : p.bR) ?? 1 - 2 * up; return { S, ...ik(S, g, ARM[0], ARM[1], -s * b) }; };
  return { head: hd, L: arm(-1), R: arm(1), hip: [hx, hy] as V2 }; };

let HEADQ: Path2D | null = null; const headp = () => (HEADQ ??= new Path2D("M-5 -97C54 -100 92 -68 96 -16C98 8 104 24 98 44C89 74 50 92 3 92C-46 93 -87 77 -97 47C-104 25 -97 8 -97 -14C-94 -66 -60 -96 -5 -97Z"));
/** paints one character; ctx is already scaled to units with the origin on the ground point */
export function paint(ctx: CanvasRenderingContext2D, L: Look, p: Pose) {
  c = ctx; c.lineCap = "round"; c.lineJoin = "round"; const t = p.t ?? 0, A = anchors(L, p), st = p.stretch ?? 1, f = p.face ?? {}, ha = (p.headA ?? 0) + (p.lean ?? 0) * 0.4 + (p.fold ?? 0);
  skinOf(L); HT = t; const lc = LEGS[L.name] ?? LEGS.dad, bare = lc === "skin", slim = L.name === "gym" ? 0.8 : 1;
  const legs = () => { for (const s of (p.side === 1 ? [-1, 1] : [1, -1]) as (1 | -1)[]) { const ft = p.feet?.[s < 0 ? 0 : 1] ?? [s * 36 * L.w, -12, 0], H: V2 = [A.hip[0] + s * (p.side ? 9 : 34) * L.w, A.hip[1] - 4]; const an: V2 = [ft[0] + sin(ft[2]) * 24, ft[1] - cos(ft[2]) * 24], q = ik(H, an, LEG[0], LEG[1], p.side ? -p.side : -s);
    // seen from the front a knee bends towards the lens: only a hint of it goes sideways; a seated thigh is foreshortened
    const mid: V2 = [(H[0] + q.e[0]) / 2, (H[1] + q.e[1]) / 2], fr = p.side ? 1 : 0.28, K: V2 = p.sit ? [H[0] + s * 5 + (an[0] - H[0]) * 0.25, H[1] + 17] : [mid[0] + (q.k[0] - mid[0]) * fr, mid[1] + (q.k[1] - mid[1]) * fr], far = !!p.side && s !== p.side;
    if (p.sit) { K[0] = H[0] + s * 12 + (an[0] - H[0] - s * 12) * 0.25; K[1] = H[1] + 22; }
    const col = bare ? ["#ffffff", GL, GS] : far ? [lc[1], lc[1], lc[2]] : [lc[0], lc[1], lc[2]];
    if (p.sit) {
      // the lap: foreshortened thigh, round knee, shin. No ink where the cloth runs on from the seat
      const kx = K[0] + s * 1, ky = K[1] - 2, o = s, kw = bare ? 19 * slim : 25.5, aw = bare ? 9.5 * slim : 15, ax = an[0], ay = an[1] + 1, top = H[1] - (bare ? 2 : 16), X = (u: number, w: number) => u + o * w, seat = new Path2D(`M${X(kx, kw + 3)} ${top}C${X(kx, kw + 4)} ${ky - 14} ${X(kx, kw + 3)} ${ky - 4} ${X(kx, kw)} ${ky + 9}C${X(kx, kw - 3)} ${ky + 24} ${X(ax, aw + 5)} ${ay - 24} ${X(ax, aw + 1)} ${ay}Q${ax} ${ay + 5} ${X(ax, -aw)} ${ay}C${X(ax, -aw - 3)} ${ay - 24} ${X(kx, -kw + 1)} ${ky + 24} ${X(kx, -kw)} ${ky + 8}C${X(kx, -kw - 3)} ${ky - 4} ${X(kx, -kw - 2)} ${ky - 14} ${X(kx, -kw + 1)} ${top}Z`);
      // ink only outside the body: the thigh's line starts exactly where the hip's line ends
      const hw = 90 * L.w, M0 = c.getTransform(); c.save(); bodyT(); c.clip(outside, "evenodd"); c.setTransform(M0); c.strokeStyle = INK; c.lineWidth = W * 1.75; c.stroke(seat); c.restore();
      // painted apart, then its top edge melts into the seat: no seam across the thigh
      const T = c.getTransform(), q = hypot(T.a, T.b), x0 = kx - 70, y0 = top - 4, cw = 140, ch = ay - top + 24, O = (LAP ??= document.createElement("canvas")); O.width = Math.ceil(cw * q); O.height = Math.ceil(ch * q); const keep = c; c = O.getContext("2d")!; c.setTransform(q, 0, 0, q, -x0 * q, -y0 * q); c.lineCap = c.lineJoin = "round";
      c.fillStyle = bare ? lg(kx - kw, 0, kx + kw, 0, ...col) : lg(A.hip[0] - hw, 0, A.hip[0] + hw, 0, ...col); c.fill(seat); if (!bare) cloth(seat, A.hip[0] - 130, top, A.hip[0] + 130, ay + 6, 5 + s);
      clip(seat); c.fillStyle = rg(kx - 5, ky - 1, 30, bare ? "rgba(255,255,255,.9)" : lc[0], "rgba(255,255,255,0)"); c.globalAlpha = bare ? 0.6 : 0.5; c.fillRect(kx - 50, ky - 50, 100, 100); c.globalAlpha = 1; c.fillStyle = lg(0, ky - 2, 0, ky + 44, "rgba(30,12,40,0)", "rgba(30,12,40,.20)", "rgba(30,12,40,0)"); c.fillRect(kx - 60, ky - 2, 120, 46); pop();
      if (!bare) { c.globalAlpha = 0.55; ln(`M${X(kx, -kw + 6)} ${ky + 13}q${o * 8} 6 ${o * 17} 5M${X(ax, aw - 3)} ${ay - 12}q${-o * 8} 5 ${-o * 15} 3`, lc[2], 3); c.globalAlpha = 1; }
      if (!bare) { c.globalCompositeOperation = "destination-in"; c.fillStyle = lg(0, top, 0, top + 30, "rgba(0,0,0,0)", "rgba(0,0,0,1)"); c.fillRect(x0, y0, cw, ch); } c = keep; c.drawImage(O, x0, y0, O.width / q, O.height / q);
    } else {
    const g = bendAt(H, K, an, 0.38), w0 = bare ? 35 * slim : 43, w1 = bare ? 26 * slim : 35, w2 = bare ? 18 * slim : 29, lw = (u: number) => (u < 0.5 ? w0 + (w1 - w0) * u * 2 + 2 * sin(PI * u * 2) : w1 + (w2 - w1) * mj(u * 2 - 1) + (bare ? 5 * slim : 2.5) * sin(PI * Math.pow(u * 2 - 1, 0.7))), P = ribbon(g, 0, 1, lw), zx = w0 / 2 + 2, cx0 = (H[0] + an[0]) / 2;
    sh(P, p.side ? lg(cx0 - zx, 0, cx0 + zx, 0, ...col) : lg(min(H[0], an[0]) - zx, 0, max(H[0], an[0]) + zx, 0, ...col), W * 0.88);
    clip(P); c.fillStyle = lg(0, H[1] + 4, 0, H[1] + 44, "rgba(30,12,40,.42)", "rgba(30,12,40,0)"); c.fillRect(-900, H[1] - 20, 1800, 70); if (!bare) { c.globalAlpha = 0.5; ln(`M${an[0] - 13} ${an[1] - 15}q9 7 19 4M${an[0] + 13} ${an[1] - 24}q-7 5 -13 3`, lc[2], 2.8); c.globalAlpha = 1; } pop(); }
    push(an[0], an[1], ft[2]); if (bare) sh("M-12 -13H12L13 4H-13Z", "#ffffff", 5); else sh("M-16 -8Q0 -3 16 -8L17 3Q0 8 -17 3Z", lc[1], 5); pop(); shoe(ft[0], ft[1], ft[2], p.side ?? s, L); } };
  if (p.legs !== false && !p.sit) legs();
  const hair = (fn: () => void) => { c.save(); const d = p.drag ?? [0, 0], kx = max(-0.34, min(0.34, d[0] * 0.00075)), ky = max(-0.1, min(0.1, d[1] * 0.00022)); c.transform(1, 0, kx, 1 + ky, 0, 0); fn(); c.restore(); };
  if (HB[L.name]) { push(A.head[0], A.head[1], ha, L.h); hair(() => HB[L.name](L, t)); pop(); }
  const [ra, sk] = spine(p.lean ?? 0), dg = p.drag ?? [0, 0], gym = L.name === "gym"; HEM = max(-9, min(9, dg[0] * 0.028));
  const bodyT = () => { c.translate(A.hip[0], A.hip[1]); c.rotate(ra); c.transform(1, 0, -sk, 1, 0, 0); c.scale(1 + max(-0.02, min(0.03, (st - 1) * 0.9)), st); };
  const b = new Path2D(tee(L.w)), outside = abs(p.lean ?? 0) > DEEP ? new Path2D("M-900 -900H900V900H-900Z") : new Path2D(`M-900 -900H900V900H-900Z${tee(L.w)}`);
  const AR = ([-1, 1] as const).map((s) => { const q = s < 0 ? A.L : A.R, at = bendAt(q.S, q.k, q.e, 0.36), wS = gym ? 41 : 37, uS = gym ? 0.5 : 0.37;
    const skinW = (u: number) => { const x = u * 2; return gym ? (u < 0.5 ? 41 - 11 * x + 12 * sin(PI * x) : 30 - 13 * (x - 1) + 9 * sin(PI * Math.pow(x - 1, 0.7))) : u < 0.5 ? 25 - 5 * x : 20 - 7 * (x - 1) + 3.5 * sin(PI * Math.pow(x - 1, 0.7)); };
    const top = ribbon(at, 0, uS, gym ? skinW : (u) => wS - 5 * (u / uS) + 2.5 * sin((PI * u) / uS)), cap = new Path2D(); cap.arc(q.S[0], q.S[1], wS / 2, 0, 2 * PI); return { s, q, at, skinW, top, cap, uS }; });
  const arm = (s: -1 | 1, ph: 0 | 1 | 2 = 0) => { const { q, at, skinW, top, cap, uS } = AR[s < 0 ? 0 : 1], H = s < 0 ? p.hL : p.hR, pr = s < 0 ? p.propL : p.propR, an = s < 0 ? p.aL : p.aR;
    const dx = q.k[0] - q.S[0], dy = q.k[1] - q.S[1], d = hypot(dx, dy) || 1, ux = dx / d, uy = dy / d, sg = uy >= 0 ? -1 : 1, nx = -uy * -sg, ny = ux * -sg, al = (a: number, z: number, ...cs: string[]) => lg(q.S[0] + ux * a, q.S[1] + uy * a, q.S[0] + ux * z, q.S[1] + uy * z, ...cs), across = (z: number, ...cs: string[]) => lg(q.S[0] - abs(nx) * z, q.S[1] - ny * z * (nx < 0 ? -1 : 1), q.S[0] + abs(nx) * z, q.S[1] + ny * z * (nx < 0 ? -1 : 1), ...cs);
    if (!gym && ph !== 1) { const z = skinW(0.7) / 2, m = at(0.75), e0 = at(0.65), e1 = at(0.85), l = hypot(e1[0] - e0[0], e1[1] - e0[1]) || 1, fx = -(e1[1] - e0[1]) / l, fy = (e1[0] - e0[0]) / l, g = fx >= 0 ? 1 : -1; sh(ribbon(at, 0.22, 1, skinW), skinFill(m[0] - fx * z * g, m[1] - fy * z * g, m[0] + fx * z * g, m[1] + fy * z * g), W * 0.82); }
    // ink: full outside the body, fading in along the arm where it lies over the body
    const ink = () => { c.lineWidth = W * 1.55; c.stroke(top); c.stroke(cap); }, M = c.getTransform();
    c.save(); bodyT(); c.clip(outside, "evenodd"); c.setTransform(M); c.strokeStyle = INK; ink(); c.restore();
    if (ph !== 2) { c.save(); c.strokeStyle = al(17, 36, "rgba(27,20,32,0)", INK); c.lineWidth = W * 1.55; c.stroke(top); c.restore(); }
    const cols = gym ? ["#ffffff", GL, GS] : [L.main, L.main, L.dark];
    const face2 = () => { c.save(); bodyT(); c.clip(b); c.setTransform(M); c.translate(A.head[0], A.head[1]); c.rotate(ha); c.scale(L.h, L.h); c.clip(headp()); c.setTransform(M); };
    const paintTop = () => { c.fillStyle = across(19, ...cols); c.fill(top); c.fill(cap); if (!gym) { c.fillStyle = s < 0 ? across(19, "rgba(255,236,200,.22)", "rgba(40,20,90,.12)") : across(19, "rgba(40,20,90,0)", "rgba(40,20,90,.34)"); c.fill(top); c.fill(cap); } };
    c.save(); bodyT(); c.clip(outside, "evenodd"); c.setTransform(M); paintTop(); c.restore();
    if (ph === 2) { face2(); c.strokeStyle = INK; ink(); paintTop(); c.restore(); } else {
    // over the body: blend in along the arm
    for (let i = 0; i < 6; i++) { c.save(); const a0 = 4 + i * 4, h = new Path2D(), px = -uy * 60, py = ux * 60, X = q.S[0] + ux * a0, Y = q.S[1] + uy * a0; h.moveTo(X + px, Y + py); h.lineTo(X - px, Y - py); h.lineTo(X - px + ux * 200, Y - py + uy * 200); h.lineTo(X + px + ux * 200, Y + py + uy * 200); h.closePath(); c.clip(h); c.globalAlpha = i === 5 ? 1 : 0.3; c.fillStyle = across(19, ...cols); c.fill(top); c.restore(); } }
    if (!gym) { clip(top); const g = at(uS * 0.75), a = at(uS * 0.5); c.globalAlpha = 0.28; ln(`M${g[0] - ux * 6 + nx * 3} ${g[1] - uy * 6 + ny * 3}Q${a[0] + nx * 9} ${a[1] + ny * 9} ${a[0] - ux * 8 + nx * 13} ${a[1] - uy * 8 + ny * 13}`, L.dark, 3); c.globalAlpha = 1; pop();
      sh(ribbon(at, uS - 0.055, uS + 0.012, () => 35), L.trim, 4); }
    if (ph === 1) return;
    const hv = p.hv?.[s < 0 ? 0 : 1] ?? [0, 0], f0 = at(0.9), fa0 = atan2(q.e[1] - f0[1], q.e[0] - f0[0]) + PI / 2, lagA = max(-0.5, min(0.5, -(hv[0] * cos(fa0) + hv[1] * sin(fa0)) * 0.00055)), fa = (an === undefined ? fa0 : wrist(an, fa0)) + (an === undefined ? lagA + 0.07 * sin(HT * 0.06 + s * 1.7) : lagA * 0.4); push(q.e[0], q.e[1]);
    if (pr) { push(0, 0, pr.a ?? 0, pr.s ?? 1); PROPS[pr.p](pr.k ?? 1, t); pop(); }
    push(0, 0, pr ? pr.a ?? 0 : fa); hand(H ?? (pr ? "grip" : "relax"), -s as 1 | -1); pop(); pop();
    // the wrist runs into the palm without a line
    const w0 = at(0.9), w1 = q.e; ln(`M${w0[0]} ${w0[1]}L${w1[0]} ${w1[1]}`, GL, 10.5); };
  if (p.side) arm(p.side);
  const deep = abs(p.lean ?? 0) > DEEP; if (deep) {
    const T = c.getTransform(), k = hypot(T.a, T.b), w = Math.ceil(300 * k), h = Math.ceil(230 * k), O = (BODY ??= document.createElement("canvas")); O.width = w; O.height = h; const keep = c, o = O.getContext("2d")!; c = o; c.setTransform(k, 0, 0, k, 150 * k, 195 * k); c.lineCap = c.lineJoin = "round";
    sh(b, lg(-80, -160, 80, 0, L.light, L.main, L.dark), 0); clip(b); DRESS[L.name](L); pop(); cloth(b, -130, -176, 130, 16, L.name.length * 7); sh(b, null, W); c = keep;
    const N = 64, dy = 200 / N, ov = 3; for (let i = 0; i < N; i++) { const y = 22 - (i + 0.5) * dy, q = bendPt(p.lean ?? 0, 0, y * st); c.save(); c.translate(A.hip[0] + q[0], A.hip[1] + q[1]); c.rotate(q[2]); c.drawImage(O, 0, (195 + y - dy / 2 - ov) * k, w, (dy + ov * 2) * k, -150, -dy / 2 - ov, 300, dy + ov * 2); c.restore(); } } else {
  c.save(); bodyT(); sh(b, lg(-80, -160, 80, 0, L.light, L.main, L.dark), 0); clip(b); DRESS[L.name](L); pop(); cloth(b, -130, -176, 130, 16, L.name.length * 7); c.restore();
  // body contour, left open where a sleeve grows out of it
  c.save(); for (const a of AR) if (!p.side || a.s !== p.side) for (const P of [a.top, a.cap]) { const q = new Path2D("M-2000 -2000H2000V2000H-2000Z"); q.addPath(P); c.clip(q, "evenodd"); } bodyT(); sh(b, null, W); c.restore(); }
  if (p.legs !== false && p.sit) legs();
  if (p.side) { if (!p.over) arm(-p.side as 1 | -1); } else if (!p.over) { arm(-1); arm(1); } else { arm(-1, 1); arm(1, 1); }
  push(A.head[0], A.head[1], ha, L.h);
  for (const s of [-1, 1]) if (L.name !== "mom" && L.name !== "disco") { el(s * 95, 8, 15, 19, L.skin === "soot" ? "#8b8496" : "#eadbe8", 6.5); ln(`M${s * 92} 2q${s * 8} 6 0 13`, "#a88fb0", 3.5); }
  const hp = headp(); sh(hp, L.skin === "soot" ? rg(-24, -30, 150, "#aaa3b3", "#837c8f", "#4a4358") : rg(-24, -28, 152, "#fffdf8", "#fff8f3", "#e6d9ee", "#a491bb"), 0);
  clip(hp); c.fillStyle = rg(78, 66, 70, "rgba(255,214,150,.45)", "rgba(255,214,150,0)"); c.fillRect(-100, -100, 220, 220); if (L.skin === "soot") for (let i = 0; i < 12; i++) el(-80 + 160 * R(i), -60 + 140 * R(i + 30), 8 + 12 * R(i + 9), 5 + 7 * R(i + 3), "rgba(25,18,30,.35)", 0, R(i) * 3); pop(); sh(hp, null, W * 0.92);
  const beard = L.name === "grill" || L.name === "boat"; if (beard) HF[L.name](L, t);
  face(f, L, t); if (!beard && HF[L.name]) hair(() => { MO = f.mouth === "sing" || f.mouth === "open" || f.mouth === "grin" || f.mouth === "o" ? (f.open ?? 0.6) * 7 : 0; HF[L.name](L, t); });
  if (beard) { MO = f.mouth === "grin" || f.mouth === "open" ? 6 : 0; tache(L); }
  if (p.sticker) { push(4, -60, -0.12); if (p.sticker === "ninety") { const q = new Path2D(); for (let i = 0; i <= 84; i++) { const a = (i / 84) * 2 * PI, r = 46 + 4.5 * cos(a * 12) + 1.2 * sin(a * 3); q[i ? "lineTo" : "moveTo"](cos(a) * r * 1.25, sin(a) * r * 0.8); } q.closePath(); sh(q, "#ffe23c", 6); txt("90%", 0, -8, 32, "#e2262e"); txt("OFF", 0, 17, 20, "#e2262e"); } else if (p.sticker === "returned") { sh("M-66 -19H66V19H-66Z", "rgba(255,255,255,.55)", 5.5, "#e2262e"); txt("RETURNED", 0, 2, 21, "#e2262e"); } else { sh("M-36 -20H36V20H-36Z", "#ffffff", 5); let x = -30; for (let i = 0; x < 28; i++) { const w = 2 + 4 * R(i + 2); c.fillStyle = INK; c.fillRect(x, -15, w, 22); x += w + 2 + 2 * R(i); } txt("DAD 1x", 0, 13, 10, INK); } pop(); }
  pop();
  if (p.over) { if (p.side) arm(-p.side as 1 | -1); else { arm(-1, 2); arm(1, 2); } }
}
