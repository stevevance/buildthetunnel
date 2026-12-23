/*
 * Flags on angled poles fixed to a wall, shared by the Loop's public buildings (city-hall, cook-county-admin-69-w-washington).
 *   import { angledFlags } from "../_lib/flags.js";
 *   group.add(angledFlags({ THREE, poles: [{ at: [x, y, z], n: [nx, nz], flag: "us" }], length: 4.2, angle: 35 }));
 * at: where the pole meets the wall; n: the wall's outward normal (unit, x and z); flag: us, illinois, cook or chicago;
 * length: from the wall to the tip, metres; angle: degrees above level. Each flag's hoist is on the pole's outer end and
 * the flag hangs down from it, as on a still day. Two meshes and two materials for any number of poles.
 * The flags are simplified: no lettering, and Illinois' eagle and Cook County's seal are plain shapes.
 */
const BANDS = ["us", "illinois", "cook", "chicago"];

// The four flags in one 512 x 1024 canvas, a 512 x 256 band each (none in Node, where the flags stay white)
function flagsTexture(THREE) {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas"); c.width = 512; c.height = 1024;
  const x = c.getContext("2d"), H = 256;
  const star = (cx, cy, r, points, color) => {
    x.fillStyle = color; x.beginPath();
    for (let i = 0; i < points * 2; i++) {
      const a = -Math.PI / 2 + i * Math.PI / points, rr = i % 2 ? r * 0.45 : r;
      x.lineTo(cx + rr * Math.cos(a), cy + rr * Math.sin(a));
    }
    x.closePath(); x.fill();
  };
  const disc = (cx, cy, rx, ry, color) => { x.fillStyle = color; x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, 0, 2 * Math.PI); x.fill(); };
  x.fillStyle = "#ffffff"; x.fillRect(0, 0, 512, 1024);
  // the United States
  for (let i = 0; i < 13; i += 2) { x.fillStyle = "#b22234"; x.fillRect(0, i * H / 13, 512, H / 13); }
  x.fillStyle = "#3c3b6e"; x.fillRect(0, 0, 205, H * 7 / 13);
  for (let r = 0; r < 9; r++) for (let k = 0; k < (r % 2 ? 5 : 6); k++) star(205 * ((r % 2 ? 2 : 1) + 2 * k) / 12, H * 7 / 13 * (r + 1) / 10, 5, 5, "#ffffff");
  // Illinois: a brown eagle with a red ribbon over a green ground
  disc(256, H + 178, 74, 16, "#7c9a5a"); disc(256, H + 118, 62, 30, "#7a5230"); disc(256, H + 92, 18, 26, "#8d6238"); disc(214, H + 96, 34, 14, "#6b4526"); disc(300, H + 96, 34, 14, "#6b4526");
  x.strokeStyle = "#c8202f"; x.lineWidth = 9; x.beginPath(); x.moveTo(176, H + 70); x.quadraticCurveTo(256, H + 40, 336, H + 74); x.stroke();
  // Cook County, as it flew in 2013: a round seal on white
  disc(256, 2 * H + 128, 66, 66, "#23331f"); disc(256, 2 * H + 128, 54, 54, "#f4f1e4"); disc(256, 2 * H + 128, 36, 36, "#c9a545"); disc(256, 2 * H + 128, 18, 18, "#54713f");
  // Chicago
  x.fillStyle = "#b3ddf2"; x.fillRect(0, 3 * H + H / 6, 512, H / 6); x.fillRect(0, 3 * H + H * 4 / 6, 512, H / 6);
  for (let k = 0; k < 4; k++) star(512 * (0.2 + 0.2 * k), 3 * H + H / 2, 24, 6, "#e4002b");
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

export function angledFlags({ THREE, poles, length = 4.2, angle = 35, hoist = 1.5, fly = 2.4, name = "flags" }) {
  const a = angle * Math.PI / 180, group = new THREE.Group(); group.name = name;
  const V = (x, y, z) => new THREE.Vector3(x, y, z), rod = [], pos = [], uv = [];
  const NU = 8, NV = 3;                                     // the cloth's grid, along the fly and along the hoist
  for (const { at, n, flag } of poles) {
    const d = V(n[0] * Math.cos(a), Math.sin(a), n[1] * Math.cos(a)), side = V(-n[1], 0, n[0]), foot = V(...at), tip = foot.clone().addScaledVector(d, length);
    const turn = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d);
    // the pole runs 0.5 m into the wall, with a ball at its tip
    rod.push(new THREE.CylinderGeometry(0.03, 0.045, length + 0.5, 8).toNonIndexed().applyQuaternion(turn).translate(...foot.clone().addScaledVector(d, (length - 0.5) / 2).toArray()));
    rod.push(new THREE.SphereGeometry(0.08, 8, 6).toNonIndexed().translate(...tip.toArray()));
    const band = BANDS.indexOf(flag);
    // u: 0 at the hoist, 1 at the fly's end; v: 0 at the flag's top (the pole's tip), 1 at its bottom
    const cloth = (u, v) => {
      const p = tip.clone().addScaledVector(d, -0.15 - v * hoist).addScaledVector(d, u * 0.25 * (v - 0.5) * hoist);
      p.y -= 0.06 + u * fly; return p.addScaledVector(side, 0.16 * u * Math.sin(v * 7 + u * 2.5));
    };
    for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) {
      for (const [p, q] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) {
        const u = (i + p) / NU, v = (j + q) / NV; pos.push(...cloth(u, v).toArray()); uv.push(u, 1 - (band + 0.01 + 0.98 * v) / BANDS.length);
      }
    }
  }
  const join = (list) => {
    const g = new THREE.BufferGeometry();
    for (const k of ["position", "normal"]) g.setAttribute(k, new THREE.Float32BufferAttribute(list.flatMap((r) => Array.from(r.attributes[k].array)), 3));
    return g;
  };
  const posts = new THREE.Mesh(join(rod), new THREE.MeshStandardMaterial({ name: "flag-poles", color: 0x8f8a80, roughness: 0.6, metalness: 0.2 })); posts.name = "flag-poles";
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals();
  const cloths = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ name: "flags", color: 0xffffff, map: flagsTexture(THREE), roughness: 0.9, metalness: 0, side: THREE.DoubleSide })); cloths.name = "flags";
  group.add(posts, cloths);
  return group;
}
