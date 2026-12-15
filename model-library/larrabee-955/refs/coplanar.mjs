// List pairs of box faces (static boxes and instances, in the building's own frame) that share a plane and overlap,
// between different meshes: node model-library/larrabee-955/refs/coplanar.mjs
import * as THREE from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/three.module.js";
import * as H from "../larrabee-955.js";

const g = H.buildLarrabee955({ THREE });
const inner = g.children[0];
const boxes = [];
for (const m of inner.children) {
  const geo = m.geometry, mats = [];
  if (m.isInstancedMesh) for (let i = 0; i < m.count; i++) { const t = new THREE.Matrix4(); m.getMatrixAt(i, t); mats.push(t); }
  else {
    // merged boxes: every 36 vertices is one box (rings are skipped: not 36-aligned boxes)
    const p = geo.attributes.position.array;
    if (m.name.includes("dark-metal") || true) {
      for (let o = 0; o + 108 <= p.length; o += 108) {
        const b = new THREE.Box3();
        for (let k = 0; k < 36; k++) b.expandByPoint(new THREE.Vector3(p[o + k * 3], p[o + k * 3 + 1], p[o + k * 3 + 2]));
        boxes.push({ name: m.name, b });
      }
    }
    continue;
  }
  for (const t of mats) boxes.push({ name: m.name, b: new THREE.Box3(new THREE.Vector3(-0.5, -0.5, -0.5), new THREE.Vector3(0.5, 0.5, 0.5)).applyMatrix4(t) });
}
const E = 0.005, out = [];
for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
  const A = boxes[i], B = boxes[j];
  if (A.name === B.name) continue;
  for (const ax of ["x", "y", "z"]) {
    const others = ["x", "y", "z"].filter((a) => a !== ax);
    for (const va of [A.b.min[ax], A.b.max[ax]]) for (const vb of [B.b.min[ax], B.b.max[ax]]) {
      if (Math.abs(va - vb) > E) continue;
      let area = 1;
      for (const o of others) area *= Math.max(0, Math.min(A.b.max[o], B.b.max[o]) - Math.max(A.b.min[o], B.b.min[o]));
      if (area > 0.001) out.push(`${A.name} / ${B.name}  ${ax}=${va.toFixed(2)}  ${area.toFixed(3)} m2  near ${A.b.getCenter(new THREE.Vector3()).toArray().map((v) => v.toFixed(1))}`);
    }
  }
}
console.log(out.length, "pairs (the ring meshes are read as boxes too and can show false hits)");
console.log(out.slice(0, 40).join("\n"));
