// framing + contact numbers, no render needed. Prints only problems: head cut by the frame, mouth inside the caption band, heads hiding each other, jumps in motion.
import * as THREE from "three";
import { SHOTS, endOf, TOTAL, WORDS, worldOf, type Actor } from "./shots";
import { LOOKS, U, anchors } from "./toon";
if (process.argv[2] === "dump") { console.log(JSON.stringify({ total: TOTAL, shots: SHOTS.map((s, i) => ({ id: s.id, t0: s.t0, t1: endOf(i), place: s.place, cut: s.cut ?? null })), words: WORDS })); process.exit(0); }
const cam = new THREE.PerspectiveCamera(45, 9 / 16, 0.05, 200); let bad = 0; const HIDE: Record<string, string[]> = {};
for (let i = 0; i < SHOTS.length; i++) { const s = SHOTS[i], d = endOf(i) - s.t0, seen = new Map<string, string>();
  const prev = new Map<string, number[]>();
  for (let n = 0; n <= 40; n++) { const t = (d * n) / 40, C = s.cam(t, d); cam.position.set(...C.pos); cam.up.set(Math.sin(C.roll ?? 0), Math.cos(C.roll ?? 0), 0); cam.lookAt(...C.tgt); cam.fov = C.fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    const hs = s.cast(t, d).map((a: Actor) => { const L = LOOKS[a.who], k = L.s * (a.sc ?? 1) * U, c = new THREE.Vector3(...worldOf(a, "head")), p = c.clone().project(cam), dist = c.distanceTo(cam.position), r = (97 * L.h * k) / (dist * Math.tan((C.fov * Math.PI) / 360)); const A = anchors(L, a.pose); return { who: a.who, x: (p.x + 1) / 2, y: (1 - p.y) / 2, rx: (r / 2) * (16 / 9), ry: r / 2, z: a.at[2], j: [A.head[0], A.head[1], ...A.L.e, ...A.R.e] }; });
    for (const h of hs) { const cutX = Math.max(0, h.rx - h.x, h.x + h.rx - 1) / (2 * h.rx), cutY = Math.max(0, h.ry - h.y) / (2 * h.ry), mouth = h.y + h.ry * 0.62; const say = (k: string, v: string) => { if (!seen.has(h.who + k)) seen.set(h.who + k, `t=${t.toFixed(2)} ${h.who} ${k} ${v}`); };
      if (cutX > 0.04) say("cut-side", (cutX * 100).toFixed(0) + "%"); if (cutY > 0.04) say("cut-top", (cutY * 100).toFixed(0) + "%"); if (mouth > 0.665) say("mouth-low", (mouth * 100).toFixed(0) + "%"); if (h.ry < 0.035) say("tiny", h.ry.toFixed(3));
      for (const o of hs) if (o.z > h.z && o !== h) { const dx = (o.x - h.x) / (o.rx + h.rx), dy = (o.y - h.y) / (o.ry + h.ry), q = Math.hypot(dx, dy); if (q < 0.72) say("hidden-by-" + o.who, q.toFixed(2)); }
      const pv = prev.get(h.who); if (pv) { const v = Math.max(...h.j.map((q, m) => Math.abs(q - pv[m]))) / (d / 40); if (v > 1500) say("fast", v.toFixed(0) + " u/s"); } prev.set(h.who, h.j); } }
  const sp = new Map<string, number[]>(); for (let n = 0; n < 30; n++) { const a = s.cast((d * n) / 30, d), b = s.cast((d * n) / 30 + 1 / 30, d); a.forEach((q, m) => { if (!b[m]) return; const A = anchors(LOOKS[q.who], q.pose), B = anchors(LOOKS[b[m].who], b[m].pose), v = (x: number[], y: number[]) => Math.hypot(x[0] - y[0], x[1] - y[1]) * 30; const w = sp.get(q.who) ?? []; w.push((v(A.head, B.head) + v(A.L.e, B.L.e) + v(A.R.e, B.R.e)) / 3); sp.set(q.who, w); }); }
  for (const [who, w] of sp) { const m = w.reduce((x, y) => x + y, 0) / w.length, still = w.filter((x) => x < 3).length / w.length; if (m < 12 || still > 0.1) seen.set(who + "stiff", `${who} STIFF mean ${m.toFixed(0)} u/s still ${(still * 100).toFixed(0)}%`); }
  if (seen.size) { bad += seen.size; console.log(s.id.padEnd(14), [...seen.values()].join(" | ")); } }
console.log("issues", bad, "shots", SHOTS.length, "avg shot", (TOTAL / SHOTS.length).toFixed(2), "s"); void HIDE;
