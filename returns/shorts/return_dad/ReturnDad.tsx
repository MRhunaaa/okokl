// RETURN DAD · scene: one three.js world holding every set. Each frame picks its shot, sets camera, light and props, and paints the cast on upright
// cards that face the lens. Only the part of a card the lens sees is painted, at the resolution it is shown, so close-ups stay razor sharp.
import React, { useLayoutEffect, useMemo } from "react";
import { AbsoluteFill, Composition, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { mountSets, X, COUNTER } from "./sets";
import { CANVAS, LOOKS, anchors, U, paint } from "./toon";
import { SHOTS, TOTAL, shotAt, endOf, mj, worldOf, type Actor, type Fx } from "./shots";

const { sin, cos, PI, min, max, floor, ceil, tan } = Math;
const GAP = 0.62; // half the distance between the two grills under the couch
const PLACE: Record<keyof typeof X, { sun: number; sky: number; exp: number; fit: [number, number]; tint: string }> = {
  store: { sun: 1, sky: 1, exp: 0.84, fit: [10, 4.4], tint: "#ffffff" }, aisle: { sun: 1, sky: 1.05, exp: 0.86, fit: [10, 5.2], tint: "#ffffff" },
  bin: { sun: 0.82, sky: 0.8, exp: 0.84, fit: [9, 4.6], tint: "#f6f0ff" }, house: { sun: 1.02, sky: 1, exp: 0.84, fit: [9, 3.2], tint: "#fffaf2" }, lot: { sun: 1.12, sky: 1.05, exp: 0.8, fit: [26, 11], tint: "#ffffff" },
};
const hash = (i: number) => { const x = sin(i * 127.1 + 311.7) * 43758.5453; return x - floor(x); };

/** the drawing hand: every contour drifts a little off its ideal curve (figure units), so nothing is ruler-straight or compass-round */
const HAND = `vec2 hp = hand.xy + vMapUv * hand.zw; vec2 hw = vec2(1.5 * sin(hp.y * 0.055 + 1.3 + 1.6 * sin(hp.x * 0.033)) + 0.75 * sin(hp.y * 0.137 + hp.x * 0.061), 1.5 * sin(hp.x * 0.051 + 0.4 + 1.6 * sin(hp.y * 0.037)) + 0.75 * sin(hp.x * 0.129 - hp.y * 0.057)); vec4 sampledDiffuseColor = texture2D(map, vMapUv + hw / hand.zw); diffuseColor *= sampledDiffuseColor;`;
class Card {
  hand = { value: new THREE.Vector4(0, 0, 1, 1) };
  cv = document.createElement("canvas"); g = this.cv.getContext("2d")!; tex = new THREE.CanvasTexture(this.cv); mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; dep: THREE.MeshDepthMaterial;
  constructor(root: THREE.Object3D) { this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.generateMipmaps = false; this.tex.minFilter = THREE.LinearFilter; this.tex.premultiplyAlpha = true;
    this.mat = new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, depthWrite: true, alphaTest: 0.35, toneMapped: false, premultipliedAlpha: true }); this.mat.onBeforeCompile = (q) => { q.uniforms.hand = this.hand; q.fragmentShader = "uniform vec4 hand;\n" + q.fragmentShader.replace("#include <map_fragment>", HAND); }; this.dep = new THREE.MeshDepthMaterial({ map: this.tex, alphaTest: 0.5, depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.mat); this.mesh.customDepthMaterial = this.dep; this.mesh.castShadow = true; this.mesh.frustumCulled = false; this.mesh.userData.noInk = true; root.add(this.mesh); }
  draw(a: Actor, cam: THREE.PerspectiveCamera, tint: string, order: number) { const L = LOOKS[a.who], s = L.s * (a.sc ?? 1) * U, at = new THREE.Vector3(...a.at), yaw = Math.atan2(cam.position.x - at.x, cam.position.z - at.z) * 0.85;
    const ex = new THREE.Vector3(cos(yaw), 0, -sin(yaw)), nz = new THREE.Vector3(sin(yaw), 0, cos(yaw));
    // window of the card the lens sees (card units, y up), plus a margin
    let x0 = -CANVAS.ox, x1 = CANVAS.w - CANVAS.ox, y0 = -(CANVAS.h - CANVAS.oy), y1 = CANVAS.oy; const d = at.clone().sub(cam.position).dot(nz), v = new THREE.Vector3(); let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9, ok = true;
    for (const [nx, ny] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { v.set(nx, ny, 0.5).unproject(cam).sub(cam.position).normalize(); const k = d / v.dot(nz); if (!(k > 0)) { ok = false; break; } v.multiplyScalar(k).add(cam.position).sub(at); const u = v.dot(ex) / s, w = v.y / s; a0 = min(a0, u); a1 = max(a1, u); b0 = min(b0, w); b1 = max(b1, w); }
    const dist = Math.abs(d), px = (1920 / (2 * dist * tan((cam.fov * PI) / 360))) * s; if (ok && px > 1.6) { const m = 60; x0 = max(x0, a0 - m); x1 = min(x1, a1 + m); y0 = max(y0, b0 - m * 3); y1 = min(y1, b1 + m); }
    this.mesh.visible = x1 - x0 > 4 && y1 - y0 > 4; if (!this.mesh.visible) return;
    let k = min(5.5, max(0.8, px * 1.12)); k = min(k, 2600 / (x1 - x0), 2900 / (y1 - y0)); const w = ceil(((x1 - x0) * k) / 64) * 64, h = ceil(((y1 - y0) * k) / 64) * 64;
    if (this.cv.width !== w || this.cv.height !== h) { this.cv.width = w; this.cv.height = h; this.tex.dispose(); } else { this.g.setTransform(1, 0, 0, 1, 0, 0); this.g.clearRect(0, 0, w, h); }
    x1 = x0 + w / k; y1 = y0 + h / k; this.g.setTransform(k, 0, 0, k, -x0 * k, y1 * k); paint(this.g, L, a.pose); this.g.setTransform(1, 0, 0, 1, 0, 0); this.tex.needsUpdate = true;
    this.hand.value.set(x0, y0, x1 - x0, y1 - y0); this.mesh.scale.set((x1 - x0) * s, (y1 - y0) * s, 1); this.mesh.rotation.set(0, yaw, 0); this.mesh.position.copy(at).addScaledVector(ex, ((x0 + x1) / 2) * s); this.mesh.position.y = at.y + ((y0 + y1) / 2) * s; this.mesh.renderOrder = order; this.mat.color.set(tint); }
}

const Inner: React.FC<{ timeOf: (f: number) => number }> = ({ timeOf }) => {
  const T = timeOf(useCurrentFrame()); const { camera, scene, gl } = useThree(), cam = camera as THREE.PerspectiveCamera;
  const M = useMemo(() => { const W = mountSets(scene, gl); return { W, cards: Array.from({ length: 6 }, () => new Card(W.root)), base: { sun: W.light.sun.intensity, sky: W.light.sky.intensity } }; }, [scene, gl]);
  const { W, cards, base } = M, i = shotAt(T), s = SHOTS[i], t = T - s.t0, d = endOf(i) - s.t0, P = PLACE[s.place], C = s.cam(t, d), fx: Fx = s.fx?.(t, d) ?? {};
  // hand-held life: tiny slow drift, never a frozen lens
  const dr = (n: number) => 0.006 * (sin(T * 1.3 + n * 2.1) + 0.6 * sin(T * 2.3 + n * 4.7));
  const sk = fx.shake ?? 0; cam.position.set(C.pos[0] + dr(1) + 0.03 * sk * sin(T * 71), C.pos[1] + dr(2) + 0.04 * sk * sin(T * 93 + 1), C.pos[2]); const roll = (C.roll ?? 0) + dr(3) * 0.4 + 0.012 * sk * sin(T * 63); cam.up.set(sin(roll), cos(roll), 0); cam.lookAt(...C.tgt); cam.fov = C.fov; cam.near = 0.05; cam.far = 220; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  W.light.fit(cam, P.fit[0], P.fit[1]); W.light.sun.intensity = base.sun * P.sun; W.light.sky.intensity = base.sky * P.sky; gl.toneMappingExposure = P.exp;
  for (const [k, g] of Object.entries(W.places)) g.visible = k === s.place;

  // cast, far to near
  // hair and hems trail: the velocity of the head and body a moment ago (pure function of time, so it renders the same in any order)
  const H = 0.035, now = s.cast(t, d), before = s.cast(t - H * 2, d), mid = s.cast(t - H * 0.5, d), cast = now.map((a) => { const q = before.find((b) => b.who === a.who), m = mid.find((b) => b.who === a.who); if (!q || !m) return a; const k = LOOKS[a.who].s * U, h0 = worldOf(q, "head"), h1 = worldOf(m, "head"), v = (n: number) => (h1[n] - h0[n]) / (H * 1.5) / k; return { ...a, pose: { ...a.pose, drag: [v(0), v(1)] as [number, number], hv: (() => { const L = LOOKS[a.who], x = anchors(L, q.pose), y = anchors(L, m.pose), g = (i: "L" | "R"): [number, number] => [(y[i].e[0] - x[i].e[0]) / (H * 1.5), (y[i].e[1] - x[i].e[1]) / (H * 1.5)]; return [g("L"), g("R")] as [[number, number], [number, number]]; })() } }; }).sort((a, b) => a.at[2] - b.at[2]); cards.forEach((c, j) => { if (cast[j]) c.draw(cast[j], cam, P.tint, 10 + j); else c.mesh.visible = false; });

  // ---- the world is never still ----
  W.folk.forEach((m, j) => { const a = T * (1.5 + 0.9 * hash(j)) + j * 1.7, hop = Math.max(0, sin(T * 1.1 + j * 2.3) - 0.72) * 0.16; m.position.y = m.userData.y + 0.008 * sin(a * 1.6) + hop; m.position.x = m.userData.x + 0.022 * sin(a * 0.7); m.rotation.z = 0.07 * sin(a); });
  W.roof.forEach((m) => { m.rotation.z = 0.05 * sin(T * 2.6); m.rotation.y = 0.16 * sin(T * 1.5); }); W.skyTex.forEach((x) => { x.offset.x = 0.006 * T; }); W.bulbs.forEach((m, j) => { m.emissiveIntensity = 0.15 + 0.95 * mj(0.5 + 1.4 * sin(T * 9 + j * PI) * 0.5); });
  // feet on something, always: a step stool under anyone raised off the shop floor, the tray under a seated dad, a contact shadow under every standing pair of feet
  const step = s.place === "store" ? cast.find((a) => a.who === "clerk" && a.at[1] > 0.3) : undefined; W.stool.visible = !!step; if (step) { W.stool.position.set(step.at[0], 0, step.at[2] - 0.02); W.stool.scale.set(1.12, (step.at[1] - 0.005) / 1.01, 1); }
  const sat = s.place === "store" ? cast.find((a) => a.who === "dad" && a.pose.sit) : undefined; W.tray.visible = !!sat; if (sat) W.tray.position.set(sat.at[0], COUNTER.top - 0.005, min(0.1, sat.at[2] - 0.42));
  W.blobs.forEach((m, j) => { const a = cast[j]; m.visible = !!a && !a.pose.sit && a.pose.legs !== false; if (!m.visible) return; const k = LOOKS[a.who].s * (a.sc ?? 1), f = a.pose.feet, air = f ? Math.max(0, -12 - Math.max(f[0][1], f[1][1])) : 0, q = 1 / (1 + air * 0.03); m.position.set(a.at[0] + (a.pose.hipX ?? 0) * U * k * 0.3, a.at[1] + 0.012, a.at[2] + 0.03); m.scale.set(0.78 * k * q, 0.34 * k * q, 1); (m.material as THREE.MeshBasicMaterial).opacity = q; });
  // ---- props, all rebuilt from time ----
  const K = COUNTER, w = K.x1 - K.x0 - 0.14, off = (((fx.belt ?? 0) % (w / 15)) + w / 15) % (w / 15); W.belt.children.forEach((m, j) => { m.position.x = K.x0 + 0.07 + off + (j * w) / 15; });
  W.flaps.children.forEach((m, j) => { m.rotation.z = 0.02 * sin(T * 2 + j) - 1.15 * (fx.flaps ?? 0) * (0.75 + 0.25 * cos(j * 1.3)); });
  W.burst90.scale.setScalar(1 + 0.03 * sin(T * 5)); W.burst90.rotation.z = 0.06 * sin(T * 2.4); (W.cone.material as THREE.MeshBasicMaterial).opacity = 0.42 + 0.03 * sin(T * 2.3) + 0.012 * sin(T * 9);
  W.bowl.visible = s.place === "house" && fx.bowl !== null && (!!fx.bowl); if (fx.bowl) { W.bowl.position.set(fx.bowl[0] - X.house, fx.bowl[1] + 0.006 * sin(T * 30) * (fx.cereal ? 1 : 0), fx.bowl[2]); W.bowl.rotation.z = fx.cereal ? 0.05 * sin(T * 21) : 0; }
  W.couch.visible = s.place === "house"; if (fx.couch) { W.couch.position.set(fx.couch.at[0] - X.house, fx.couch.at[1], fx.couch.at[2]); W.couch.scale.setScalar(fx.couch.s ?? 1); W.couch.rotation.set(0, fx.couch.ry ?? 0, fx.couch.rz ?? 0); } else { W.couch.position.set(2.6, 0, -1.6); W.couch.scale.setScalar(1); W.couch.rotation.set(0, 0, 0); }
  W.paperSheet.visible = !!fx.paper; if (fx.paper) { W.paperSheet.position.set(fx.paper.at[0] - X.house, fx.paper.at[1], fx.paper.at[2]); W.paperSheet.rotation.set(0.55, fx.paper.ry ?? 0, 0.02 * sin(T * 8)); const q = 1 - 0.85 * fx.paper.burn; ((W.paperSheet.children[0] as THREE.Mesh).material as THREE.MeshStandardMaterial).color.setRGB(q, q * 0.92, q * 0.85); }
  W.grill.visible = !!fx.grill; W.grill2.visible = !!fx.grill && !!fx.couch; if (fx.grill) { W.grill.position.set(...fx.grill.at); W.grill.scale.setScalar(fx.grill.s); if (fx.couch) { W.grill.position.x -= GAP; W.grill2.position.copy(W.grill.position); W.grill2.position.x += 2 * GAP; W.grill2.scale.setScalar(fx.grill.s); } }
  const cY = cam.quaternion; W.flames.visible = !!fx.grill && fx.grill.fire > 0.02; if (fx.grill) { const g = fx.grill; W.flames.children.forEach((m, j) => { const cc = !!fx.couch, f = g.fire, u = ((m as THREE.Mesh).material as THREE.ShaderMaterial).uniforms; m.visible = cc || j < 3; if (!m.visible) return;
    // couch on two grills: each fire starts in its own bowl (0, 1) and climbs the front corner above it (2, 3)
    const side = j % 2 ? 1 : -1, w = cc ? (j < 2 ? 0.54 : 0.5) : g.s * [0.6, 0.72, 0.8][j] * (1 + 0.1 * Math.min(1, f)), h = cc ? (j < 2 ? 0.3 : 0.2 + 0.42 * f * (side > 0 ? 1 : 0.88)) : g.s * (0.28 + 0.72 * f) * [1.16, 1.0, 0.72][j];
    if (cc) m.position.set(g.at[0] + side * GAP, g.at[1] + 0.735 * g.s, g.at[2] + (j < 2 ? 0.05 : 0.47)); else m.position.set(g.at[0] + [0.07, -0.05, 0.02][j] * g.s, g.at[1] + 0.735 * g.s, g.at[2] + [-0.12, 0.04, 0.2][j] * g.s);
    m.scale.set(w, h, 1); m.quaternion.copy(cY); u.t.value = T * [0.92, 1.0, 1.12, 0.97][j]; u.asp.value = h / w; u.pw.value = w; }); }
  W.smoke.visible = !!fx.smoke; if (fx.smoke) { const q = fx.smoke, up = !!(q.rise && q.rise > 0), back = q.rise && q.rise < 0 ? q.rise : 0; W.smoke.children.forEach((m, j) => { const L = 2.1, ph = ((q.t + 8 + (j / 22) * L) % L) / L, o = mj(ph / 0.14) * (1 - mj((ph - 0.45) / 0.55)), h = 1 - (1 - ph) ** 1.5, sway = sin(h * 5.2 - T * 1.7 + (j % 3)) * 0.13 * h; m.position.set(q.at[0] + (fx.couch ? (j % 2 ? GAP : -GAP) : 0) + (sway + (hash(j + 3) - 0.5) * 0.12 * (0.4 + ph) + back * ph * 0.6) * (q.rise ? 1.35 : 1), q.at[1] + h * (up ? 2.5 : 1.15) * max(0.7, q.s), q.at[2] + 0.02 * (j % 5)); m.quaternion.copy(cY); m.rotateZ((hash(j) - 0.5) * 1.6 + (j % 2 ? 1 : -1) * ph * 0.7); const z = q.s * (0.42 + 1.25 * Math.sqrt(ph)) * (0.85 + 0.35 * hash(j + 9)); m.scale.set(z * (1.06 + 0.06 * sin(T * 2 + j)), z * (0.98 - 0.06 * sin(T * 2 + j)), 1); ((m as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = 0.82 * o; }); }
  W.notes.visible = !!fx.notes; if (fx.notes) { const q = fx.notes, n = q.n ?? 8, D = q.dir ?? [0, 1, 0]; W.notes.children.forEach((m, j) => { const u = q.t - j * 0.13, L = 1.25, ph = u / L; m.visible = j < n && ph > 0 && ph < 1; if (!m.visible) return; const sp = (hash(j) - 0.5) * 1.3; m.position.set(q.at[0] + D[0] * ph * 1.1 + sp * ph + 0.06 * sin(u * 8 + j), q.at[1] + D[1] * ph * 1.2 + 0.25 * (hash(j + 5) - 0.3) * ph, q.at[2] + D[2] * ph * 0.7); m.quaternion.copy(cY); m.rotateZ(0.3 * sin(u * 6 + j)); m.scale.setScalar((q.s ?? 1) * mj(ph / 0.15) * (1 - mj((ph - 0.8) / 0.2)) * (0.8 + 0.5 * hash(j + 2))); }); }
  W.cereal.visible = !!fx.cereal; if (fx.cereal) { const q = fx.cereal; W.cereal.children.forEach((m, j) => { const L = 0.95, u0 = q.t - hash(j) * 0.9, u = u0 < 0 ? -1 : u0 % L; m.visible = u >= 0; if (u < 0) return; const v = 1.5 * (0.6 + 0.7 * hash(j + 4)), sx = (hash(j + 11) - 0.5) * 1.3; m.position.set(q.at[0] + (q.dir[0] * v + sx) * u, q.at[1] + (q.dir[1] * v + 0.5 * hash(j + 17)) * u - 3.2 * u * u, q.at[2] + q.dir[2] * v * u * 1.1); m.rotation.set(u * 9 + j, u * 7, j); m.scale.setScalar((q.s ?? 1) * 1.15); }); }
  W.stars.visible = !!fx.stars; if (fx.stars) { const q = fx.stars, ph = q.t / 0.62; W.stars.children.forEach((m, j) => { const a = (j / 8) * 2 * PI + 0.3, r = 0.1 + 0.5 * (1 - (1 - min(1, ph)) ** 3); m.position.set(q.at[0] + cos(a) * r, q.at[1] + sin(a) * r * 0.85, q.at[2] + 0.05); m.quaternion.copy(cY); m.rotateZ(ph * 2 + j); m.scale.setScalar(max(0.001, (1 - mj((ph - 0.55) / 0.45)) * mj(ph / 0.12) * (j % 2 ? 0.7 : 1.05))); }); }
  W.beam.visible = !!fx.beam; if (fx.beam) { const a = new THREE.Vector3(...fx.beam.from), b = new THREE.Vector3(...fx.beam.to), h = fx.beam.w, p = W.beam.geometry.attributes.position; b.z += 0.02; W.beam.position.set(0, 0, 0); W.beam.rotation.set(0, 0, 0); p.setXYZ(0, a.x, a.y + 0.012, a.z); p.setXYZ(2, a.x, a.y - 0.012, a.z); p.setXYZ(1, b.x - 0.1, b.y + h * 0.16, b.z); p.setXYZ(3, b.x + 0.1, b.y - h * 0.16, b.z); (W.beam.material as THREE.MeshBasicMaterial).opacity = 0.5 + 0.2 * sin(T * 60); W.beam.renderOrder = 25; p.needsUpdate = true; W.beam.geometry.computeBoundingSphere(); }
  W.carts.forEach((g, j) => { const q = fx.carts?.[j]; g.visible = !!q; if (q) { g.position.set(...q.at); g.rotation.set(0, q.ry ?? 0, 0); g.scale.setScalar(q.s ?? 1); } });
  // ---- cinema layer ----
  W.embers.visible = !!fx.grill; W.fire.intensity = 0; if (fx.grill) { const g = fx.grill; W.fire.position.set(g.at[0], g.at[1] + 1.05 * g.s, g.at[2] + 0.95); W.fire.intensity = Math.min(0.9, g.fire) * g.s * (1.9 + 0.4 * sin(T * 17) + 0.35 * sin(T * 29)); W.embers.children.forEach((m, j) => { const L = 1.3 + 0.7 * hash(j), ph = ((T + hash(j + 5) * 9) % L) / L; m.position.set(g.at[0] + (hash(j + 2) - 0.5) * 0.6 * g.s + 0.16 * sin(T * 3 + j) * ph, g.at[1] + 0.8 * g.s + ph * (1.1 + 0.8 * hash(j + 7)), g.at[2] + (hash(j + 9) - 0.5) * 0.5 + 0.3 * ph); m.quaternion.copy(cY); m.scale.setScalar((1 - ph) * (0.6 + 0.8 * hash(j + 3)) * min(1.4, 0.6 + g.fire * 0.6)); }); }
  W.dust.children.forEach((m, j) => { const z = 1.2 + 3.2 * hash(j), h = z * tan((C.fov * PI) / 360), v = new THREE.Vector3(((hash(j + 20) * 2 + T * 0.03 * (hash(j + 4) - 0.5) * 4) % 2 - 1) * h * 0.56, ((hash(j + 30) * 2 + T * 0.06 * (0.5 + hash(j + 6))) % 2 - 1) * h, -z).applyMatrix4(cam.matrixWorld); m.position.copy(v); m.quaternion.copy(cY); m.scale.setScalar(0.5 + 0.8 * hash(j + 11) * (0.6 + 0.4 * sin(T * 2 + j))); });
  W.bills.visible = !!fx.bills; if (fx.bills) { const q = fx.bills; W.bills.children.forEach((m, j) => { const u = q.t - hash(j) * 0.5; m.visible = u > 0; m.position.set(q.at[0] + (hash(j + 3) - 0.5) * 1.15 + 0.1 * sin(u * 5 + j), q.at[1] + 0.1 - 1.15 * u, q.at[2] + (hash(j + 8) - 0.5) * 0.4); m.rotation.set(u * 4 + j, 0.7 * sin(u * 3 + j), 0.6 * sin(u * 6 + j * 2)); }); }
  W.confetti.visible = !!fx.confetti; if (fx.confetti) { const q = fx.confetti; W.confetti.children.forEach((m, j) => { const u = q.t + 0.25 - hash(j) * 0.7; m.visible = u > 0; m.position.set(q.at[0] + (hash(j + 3) - 0.5) * 2.6 + 0.12 * sin(u * 5 + j), q.at[1] - 1.5 * u - 0.1 * u * u, q.at[2] + (hash(j + 8) - 0.5) * 1.8); m.rotation.set(u * (5 + 4 * hash(j + 1)) + j, u * 3, u * 4 + j); }); }
  W.rings.visible = !!fx.ring; if (fx.ring) { const q = fx.ring; W.rings.children.forEach((m, j) => { const ph = ((q.t * 1.7 + j / 4) % 1), on = q.t * 1.7 + j / 4 >= 0.25 * 3; m.visible = on; m.position.set(...q.at); m.quaternion.copy(cY); m.scale.setScalar(0.25 + 1.5 * ph); ((m as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = 0.4 * (1 - ph) * (1 - ph); }); }
  { const k = Math.max(0, min(1, fx.lines ?? 0)), m = W.lines, z = 0.6, h = 2 * z * tan((C.fov * PI) / 360); m.visible = k > 0.03; if (m.visible) { const st = floor(T * 20); m.position.set(0, 0, -z).applyMatrix4(cam.matrixWorld); m.quaternion.copy(cY); m.scale.set(h * 0.5625 * 1.1 * (hash(st) > 0.5 ? 1 : -1) * (1 + 0.14 * hash(st + 3)), h * 1.1 * (1 + 0.14 * hash(st + 9)), 1); m.material.opacity = 0.85 * k; } }
  useLayoutEffect(() => { gl.render(scene, cam); });
  return null;
};

const Film: React.FC<{ mids?: boolean; k?: number }> = ({ mids, k = 0.62 }) => { const { width, height, fps } = useVideoConfig();
  const timeOf = (f: number) => (mids ? SHOTS[min(f, SHOTS.length - 1)].t0 + (endOf(min(f, SHOTS.length - 1)) - SHOTS[min(f, SHOTS.length - 1)].t0) * k : f / fps);
  return <AbsoluteFill style={{ backgroundColor: "#8fd0f2" }}><ThreeCanvas width={width} height={height} frameloop="never" gl={{ antialias: true, preserveDrawingBuffer: true }} camera={{ fov: 45, position: [0, 1.5, 5] }} shadows><Inner timeOf={timeOf} /></ThreeCanvas></AbsoluteFill>; };

export const Root: React.FC = () => <>
  <Composition id="ReturnDad" component={Film} width={1080} height={1920} fps={60} durationInFrames={Math.round(TOTAL * 60)} defaultProps={{}} />
  <Composition id="Mids" component={Film} width={1080} height={1920} fps={30} durationInFrames={SHOTS.length} defaultProps={{ mids: true, k: 0.62 }} />
</>;
