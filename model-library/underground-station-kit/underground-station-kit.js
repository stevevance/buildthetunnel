/*
 * Underground station kit: textured side walls and benches, repeated in every underground station of the cab-ride film
 * (Roosevelt, Taylor/Clinton, Union Station, Randolph/Clinton; not McCormick Place, which has its own design).
 * ALL ASSUMED: designed to go with the film's station boxes, not taken from any plan. See underground-station-kit.md.
 *
 *   buildStationWalls({ THREE, at, from, to, ... })   both side walls, one mesh a side
 *   buildStationBenches({ THREE, at, spots, ... })    the bench groups: one InstancedMesh
 *   benchSpots({ first, before, keepOut, ... })       where the groups fit
 *
 * at(d, side, up) -> { p, tan, right }: the film's placing function (d metres along the track, side metres to its right, up
 * metres above the rail, with the curve and the cant in it). Sizes in metres. One bay is 15 m, the film's spacing of the
 * station-name boards: a ribbed pier behind each board, and a field between piers, plain where a painting hangs and
 * otherwise with raised panels. The strip from 2.12 to 2.90 m is left flat for the film's teal band and its signs.
 * One material (self-lit, coloured by vertex) and one 512 px texture are shared by everything.
 */
export const KIT_BAY = 15;
// a muted accent for each station's ribs, and a deeper one of the same hue for its seats and bins
export const KIT_ACCENTS = { "Roosevelt": 0x9db5a3, "Taylor/Clinton": 0xc49a84, "Union Station": 0xc2ab7c, "Randolph/Clinton": 0x8fa9c0 };
const SEATS = { 0x9db5a3: 0x4a8468, 0xc49a84: 0xb0603c, 0xc2ab7c: 0xb0801f, 0x8fa9c0: 0x2f6494 };

const mulberry = (a) => () => { a |= 0; a = a + 0x6d2b79f5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

// Terrazzo: soft pale chips, low in contrast so it settles to an even tone at a distance. 2 m to a repeat.
let shared = null;
function kitMaterial(THREE) {
  if (shared) return shared;
  const N = 512, cv = document.createElement("canvas"); cv.width = cv.height = N;
  const c = cv.getContext("2d"), r = mulberry(7);
  c.fillStyle = "#f4f4f2"; c.fillRect(0, 0, N, N);
  const tones = ["#e8e9e6", "#ffffff", "#e2e4e2", "#ece8e0", "#fbfbf8", "#dadedd"];
  for (let i = 0; i < 2600; i++) {
    const x = r() * N, y = r() * N, s = 1.2 + r() * r() * 4.5, a = r() * Math.PI, q = 0.5 + r() * 0.5;
    c.fillStyle = tones[Math.floor(r() * tones.length)];
    for (const ox of [-N, 0, N]) for (const oy of [-N, 0, N]) {
      if (x + ox < -12 || x + ox > N + 12 || y + oy < -12 || y + oy > N + 12) continue;
      c.beginPath(); c.ellipse(x + ox, y + oy, s, s * q, a, 0, 7); c.fill();
    }
  }
  const map = new THREE.CanvasTexture(cv);
  map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.anisotropy = 8;
  // as the film's lit(): a station is bright whatever the headlights do. Its glow is coloured by vertex too
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, map, roughness: 0.8, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.5 });
  m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n  totalEmissiveRadiance *= vColor.rgb;"); };
  m.customProgramCacheKey = () => "underground-station-kit";
  m.name = "station-kit";
  return (shared = m);
}

// Collects quads: corners a, b, c, d in order round the face as seen from its front, a colour each (or one for all)
function quads(THREE) {
  const pos = [], uv = [], col = [], nor = [], idx = [], A = new THREE.Vector3(), B = new THREE.Vector3();
  return {
    quad(p, t, k, ns) {                                            // (ns: a normal for each corner, for curved things)
      const n = pos.length / 3;
      A.subVectors(p[1], p[0]); B.subVectors(p[3], p[0]); A.cross(B).normalize();
      for (let i = 0; i < 4; i++) {
        const c = Array.isArray(k) ? k[i] : k;
        pos.push(p[i].x, p[i].y, p[i].z); uv.push(t[i][0] / 2, t[i][1] / 2); col.push(c.r, c.g, c.b); const N = ns ? ns[i] : A; nor.push(N.x, N.y, N.z);
      }
      idx.push(n, n + 1, n + 2, n, n + 2, n + 3);
    },
    geometry() {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
      g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
      g.setIndex(idx); return g;
    },
  };
}

/*
 * The side walls. from, to: along the track; wall: how far out they stand; floor, top: the wall's foot and the kit's top;
 * boards: d of one of the station's name boards (the bays count from it); paintings: [{ sg, d, w }], w the frame's width:
 * nothing in relief comes within `margin` of one. accent: the ribs' colour.
 * Relief stands at most 9 cm out, so it clears the film's stairs (10 cm off the wall).
 */
export function buildStationWalls({ THREE, at, from, to, wall = 8.6, floor = 1.1, top = 6.0, boards, paintings = [], accent = 0x9db5a3, margin = 0.45, step = 3 }) {
  const group = new THREE.Group(), mat = kitMaterial(THREE), C = (h, k = 1) => new THREE.Color(h).multiplyScalar(k);
  const FIELD = 0xe4e7e4, PANEL = 0xeceeea, STONE = 0x7d8587, SHADE = 0x4d5557;
  const BAND = [2.12, 2.90];                                       // kept flat: the teal band, the name boards, the exit signs
  const PIER = 2.75, PITCH = 0.5, RIB = 0.24;                      // half a pier; its ribs, from centre to centre, and their width at the foot
  group.name = "underground-station-kit walls";
  for (const sg of [-1, 1]) {
    const q = quads(THREE), P = (d, w, y) => at(d, sg * (wall - w), y).p;
    // a face between two lines along the track, [w, y] each, lower or outer first; subdivided to follow the curve
    const strip = (d0, d1, a, b, ka, kb, st = step) => {
      const n = Math.max(1, Math.ceil((d1 - d0) / st - 1e-6)), len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      for (let i = 0; i < n; i++) {
        let e0 = d0 + (i / n) * (d1 - d0), e1 = d0 + ((i + 1) / n) * (d1 - d0);
        const c = [P(e0, ...a), P(e1, ...a), P(e1, ...b), P(e0, ...b)], t = [[e0, a[1]], [e1, a[1]], [e1, a[1] + len], [e0, a[1] + len]], k = [ka, ka, kb, kb];
        if (sg < 0) q.quad(c, t, k); else q.quad([c[1], c[0], c[3], c[2]], [t[1], t[0], t[3], t[2]], k);
      }
    };
    // an upright face across the track at d, from w0 to w1; dir: the way it faces along the track
    const cheek = (d, dd, w0, w1, y0, y1, k0, k1, dir) => {        // (dd: how far along its foot is from its front edge)
      const c = [P(d + dd, w0, y0), P(d, w1, y0), P(d, w1, y1), P(d + dd, w0, y1)], t = [[w0, y0], [w1, y0], [w1, y1], [w0, y1]], k = [k0, k1, k1, k0];
      if ((dir > 0) !== (sg > 0)) q.quad([c[1], c[0], c[3], c[2]], [t[1], t[0], t[3], t[2]], [k[1], k[0], k[3], k[2]]); else q.quad(c, t, k);
    };
    // a raised block, its cheeks and ends splayed by `bev`; shades: the light comes from the cornice above
    const block = (d0, d1, y0, y1, w, bev, color, st) => {
      const f0 = C(color, 0.95), f1 = C(color, 1.04), side = C(color, 0.74), foot = C(color, 0.6);
      strip(d0 + bev, d1 - bev, [w, y0 + bev], [w, y1 - bev], f0, f1, st);
      cheek(d0 + bev, -bev, 0, w, y0, y1, foot, side, -1); cheek(d1 - bev, bev, 0, w, y0, y1, foot, side, 1);
      strip(d0, d1, [w, y1 - bev], [0, y1], C(color, 1.12), C(color, 1.0), st);
      strip(d0, d1, [0, y0], [w, y0 + bev], foot, C(color, 0.62), st);
    };
    // the wall itself, on the same lines as the film's own: darker at its foot, washed with light from the cornice
    const rows = [[floor, 0.8], [1.62, 0.93], [BAND[0], 0.97], [BAND[1], 0.98], [5.45, 1.1], [top, 1.0]];
    const N = Math.max(1, Math.ceil((to - from) / step));
    for (let j = 0; j + 1 < rows.length; j++) strip(from, to, [0, rows[j][0]], [0, rows[j + 1][0]], C(FIELD, rows[j][1]), C(FIELD, rows[j + 1][1]), (to - from) / N);
    // the base course, a shadow gap over it, and the cornice with a line of light under its lip
    strip(from, to, [0.075, floor], [0.075, floor + 0.36], C(STONE, 0.8), C(STONE), step);
    strip(from, to, [0.075, floor + 0.36], [0.03, floor + 0.41], C(STONE, 1.3), C(STONE, 1.2), step);
    strip(from, to, [0.012, floor + 0.41], [0.012, floor + 0.46], C(SHADE), C(SHADE), step);
    strip(from, to, [0.01, 5.5], [0.085, 5.56], C(0xfff6e4, 1.75), C(0xfff6e4, 1.9), step);
    strip(from, to, [0.085, 5.56], [0.085, top], C(PANEL, 0.98), C(PANEL, 0.86), step);
    // the bays
    const clear = (d0, d1) => !paintings.some((a) => a.sg === sg && d1 > a.d - a.w / 2 - margin && d0 < a.d + a.w / 2 + margin);
    const LO = [floor + 0.52, BAND[0] - 0.04], HI = [BAND[1] + 0.08, 5.42];
    const put = (d0, d1, w, bev, color, zones = [LO, HI], st = step) => { if (d0 > from + 0.1 && d1 < to - 0.1 && clear(d0, d1)) for (const [a, b] of zones) block(d0, d1, a, b, w, bev, color, st); };
    for (let k = Math.floor((from - boards) / KIT_BAY); k <= Math.ceil((to - boards) / KIT_BAY); k++) {
      const B = boards + k * KIT_BAY;
      for (let i = -5; i <= 5; i++) put(B + i * PITCH - RIB / 2, B + i * PITCH + RIB / 2, 0.08, 0.045, accent);
      // the field: plain round a painting, else six panels wide and two high, with 5 cm joints
      const M = B + KIT_BAY / 2, L = KIT_BAY - 2 * PIER - 0.3, hung = paintings.some((a) => a.sg === sg && Math.abs(a.d - M) < KIT_BAY / 2 - PIER);
      const nP = 6, W = L / nP, mid = (HI[0] + HI[1]) / 2;
      for (let i = 0; i < nP; i++) {
        const d0 = M - L / 2 + i * W + 0.025, d1 = d0 + W - 0.05;
        if (hung && i > 0 && i < nP - 1) continue;                 // (one panel is left at each side, where there's room for it)
        put(d0, d1, 0.035, 0.02, PANEL, [LO, [HI[0], mid - 0.025], [mid + 0.025, HI[1]]], 2);
      }
    }
    const mesh = new THREE.Mesh(q.geometry(), mat); mesh.name = "station-kit-wall"; group.add(mesh);
  }
  return group;
}

/*
 * One bench group, standing against a wall: x along the wall, y up from the platform, z out from the wall toward the track.
 * Indoor seating (Steven, 2026-12-24: the first, of wooden slats, looked like it belonged outdoors, its bin boring and too close;
 * "find benches in other countries, like paris and budapest, for inspiration"). After the Paris Metro's Andreu-Motte stations, single
 * shell seats in the station's colour, set apart along a low ledge; after Budapest's M3, that ledge a sculpted terrazzo
 * bench, its front leaning out to a rounded lip, with a backless seat at one end. Not copies of either. Four shells
 * (ledge x -1.3 to 1.3), the backless seat (1.31 to 2.05), a wheelchair space, a plain pale patch in the floor (2.2 to 3.15);
 * and, 1.5 m off on the other side, two round fluted bins under floating caps (-3.76 to -2.84), like the walls' ribs. Nothing past z = 0.70 but the patch.
 */
export function benchGeometry(THREE, { accent = 0x9db5a3, seat = SEATS[accent] ?? accent, bin = true, patch = true } = {}) {
  const all = quads(THREE), V = (x, y, z) => new THREE.Vector3(x, y, z), C = (h, k = 1) => new THREE.Color(h).multiplyScalar(k);
  // plastic and metal take one plain spot of the terrazzo texture, so no chips show on them; `stone` is on for the terrazzo
  let stone = false; const PLAIN = Array(4).fill([0.02, 0.02]);
  const q = { quad: (p, t, k, ns) => all.quad(p, stone ? t : PLAIN, k, ns), geometry: all.geometry };
  const STEEL = 0x9aa4a9, DARK = 0x23282b, COAL = 0x424b50;
  // a curved surface: at(u, v) a point, u and v from 0 to 1; shade(u, v) its colour. Smooth: its normals are measured
  const surface = (at, nu, nv, shade) => {
    const e = 1e-3, nAt = (u, v) => { const a = Math.min(1 - e, Math.max(e, u)), b = Math.min(1 - e, Math.max(e, v)); return at(a + e, b).sub(at(a - e, b)).cross(at(a, b + e).sub(at(a, b - e))).normalize(); };
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([a, b]) => [a / nu, b / nv]);
      q.quad(c.map((w) => at(...w)), c.map(([a, b]) => [a * 0.6, b * 0.9]), c.map((w) => shade(...w)), c.map((w) => nAt(...w)));
    }
  };
  // a turned thing about an upright axis at (cx, cz): its outline [[radius, y, colour], ...] from the bottom up
  const turned = (cx, cz, line, n) => {
    for (let j = 0; j + 1 < line.length; j++) {
      const [r0, y0, k0] = line[j], [r1, y1] = line[j + 1], L = Math.hypot(r1 - r0, y1 - y0) || 1, ny = (r0 - r1) / L, nr = (y1 - y0) / L;
      for (let i = 0; i < n; i++) {
        const [a, b] = [i, i + 1].map((k) => (k / n) * 2 * Math.PI), p = (t, r, y) => V(cx + r * Math.sin(t), y, cz + r * Math.cos(t)), m = (t) => V(nr * Math.sin(t), ny, nr * Math.cos(t));
        q.quad([p(a, r0, y0), p(b, r0, y0), p(b, r1, y1), p(a, r1, y1)], [[a / 4, y0], [b / 4, y0], [b / 4, y1], [a / 4, y1]], C(k0, 0.86 + 0.2 * ny), [m(a), m(b), m(b), m(a)]);
      }
    }
  };
  // a round bar from a to b
  const bar = (a, b, r, color, n = 8) => {
    const w = b.clone().sub(a).normalize(), s = (Math.abs(w.y) > 0.9 ? V(1, 0, 0) : V(0, 1, 0)).cross(w).normalize(), t = w.clone().cross(s), at = (k) => { const g = (k / n) * 2 * Math.PI; return s.clone().multiplyScalar(Math.cos(g)).addScaledVector(t, Math.sin(g)); };
    for (let i = 0; i < n; i++) {
      const m = at(i), o = at(i + 1), P = (c, d) => c.clone().addScaledVector(d, r);
      q.quad([P(a, m), P(a, o), P(b, o), P(b, m)], [[0, 0], [0.05, 0], [0.05, 1], [0, 1]], [m, o, o, m].map((d) => C(color, 0.88 + 0.2 * d.y)), [m, o, o, m]);
    }
  };
  // a prism along x: its section, [z, y] points in order up its front and back along its top; a colour for each edge's face, by the way it faces
  const prism = (x0, x1, sec, color, caps = true) => {
    const n = sec.length;
    for (let i = 0; i < n; i++) {
      const [z0, y0] = sec[i], [z1, y1] = sec[(i + 1) % n], len = Math.hypot(z1 - z0, y1 - y0), up = (z0 - z1) / len;   // up: how far the face looks up
      const k = C(color, 0.86 + 0.24 * up);
      q.quad([V(x1, y0, z0), V(x1, y1, z1), V(x0, y1, z1), V(x0, y0, z0)], [[x1, 0], [x1, len], [x0, len], [x0, 0]], k);
    }
    if (caps) for (const [x, s] of [[x0, -1], [x1, 1]]) for (let i = 1; i + 1 < n; i += 2) {   // (fanned in quads)
      const f = [sec[0], sec[i], sec[i + 1], sec[(i + 2) % n]].map(([z, y]) => V(x, y, z)), t = f.map((v) => [v.z, v.y]);
      if (s > 0) q.quad([f[0], f[3], f[2], f[1]], [t[0], t[3], t[2], t[1]], C(color, 0.72)); else q.quad(f, t, C(color, 0.72));
    }
  };
  // the ledge in terrazzo, in modules 1 cm apart over a dark recessed foot; and the backless seat, the same section but higher
  const TERRAZZO = 0xf0f1ec, ledge = (x0, x1, h) => prism(x0, x1, [[0.5, 0.045], [0.632, h - 0.095], [0.65, h - 0.055], [0.642, h - 0.022], [0.618, h - 0.005], [0.585, h], [0.09, h], [0.09, 0.045]], TERRAZZO);
  stone = true;
  for (const [x0, x1, h] of [[-1.3, -0.005, 0.34], [0.005, 1.3, 0.34], [1.31, 2.05, 0.45]]) ledge(x0, x1, h);
  stone = false;
  prism(-1.27, 2.02, [[0.44, -0.02], [0.44, 0.045], [0.1, 0.045], [0.1, -0.02]], DARK, false);
  // the shell seats: one shell each, its outline [z, y] from the front lip over the pan and up the back, dished across, 1.8 cm thick
  const line = new THREE.CatmullRomCurve3([[0.665, 0.395], [0.645, 0.432], [0.5, 0.43], [0.36, 0.418], [0.255, 0.435], [0.19, 0.52], [0.158, 0.66], [0.13, 0.8], [0.108, 0.87]].map(([z, y]) => V(0, y, z)), false, "centripetal");
  const HALF = 0.262;
  for (let i = 0; i < 4; i++) {
    const cx = -0.93 + i * 0.62;
    const shell = (off) => (u, v) => {
      const p = line.getPoint(v), g = line.getTangent(v), s = 2 * u - 1, out = V(0, -g.z, g.y);   // (out: up from the pan, forward from the back)
      const w = HALF * (1 - 0.3 * Math.max(0, (v - 0.8) / 0.2) ** 2 - 0.12 * Math.max(0, (0.12 - v) / 0.12) ** 2);   // rounded at the top and the lip
      return p.addScaledVector(out, (0.055 * s ** 4 + 0.014 * s * s) * (1 - 0.9 * Math.min(1, Math.max(0, (v - 0.55) / 0.4)) ** 1.5) - 0.006 + off).setX(cx + s * w);
    };
    const top = shell(0), under = shell(-0.018), lit = (u, v) => C(seat, 0.84 + 0.26 * (1 - v) + 0.1 * (2 * u - 1) ** 4);
    surface(top, 6, 11, lit);
    surface((u, v) => under(1 - u, v), 4, 9, () => C(seat, 0.6));
    const rim = C(seat, 1.2), M = 11;                              // its edge, a lighter line round the seat
    for (let j = 0; j < M; j++) { const a = j / M, b = (j + 1) / M; q.quad([under(0, a), top(0, a), top(0, b), under(0, b)], [[0, 0], [0.02, 0], [0.02, 0.1], [0, 0.1]], rim); q.quad([top(1, a), under(1, a), under(1, b), top(1, b)], [[0, 0], [0.02, 0], [0.02, 0.1], [0, 0.1]], rim); }
    for (let j = 0; j < 6; j++) { const a = j / 6, b = (j + 1) / 6; q.quad([under(a, 0), under(b, 0), top(b, 0), top(a, 0)], [[a, 0], [b, 0], [b, 0.02], [a, 0.02]], rim); q.quad([top(a, 1), top(b, 1), under(b, 1), under(a, 1)], [[a, 0], [b, 0], [b, 0.02], [a, 0.02]], rim); }
    turned(cx, 0.4, [[0.09, 0.34, STEEL], [0.085, 0.348, STEEL], [0.04, 0.352, STEEL], [0.04, 0.41, STEEL]], 10);
  }
  // steel arms at the ends and in the middle, standing on the ledge
  for (const x of [-1.24, 0, 1.24]) {
    const pts = [[0.56, 0.34], [0.575, 0.6], [0.55, 0.638], [0.33, 0.648], [0.295, 0.62], [0.28, 0.34]].map(([z, y]) => V(x, y, z));
    for (let i = 0; i + 1 < pts.length; i++) bar(pts[i], pts[i + 1], 0.013, STEEL, 6);
  }
  // the bins, one in the seats' colour and one charcoal: a fluted drum on a recessed foot, a steel collar, a dark mouth all round, and a cap on three pins
  if (bin) for (const [cx, color] of [[-3.55, seat], [-3.05, COAL]]) {
    const cz = 0.36, R = 0.21, F = 18, Y0 = 0.05, Y1 = 0.72;
    turned(cx, cz, [[0.17, 0, DARK], [0.17, Y0, DARK], [R, Y0, DARK]], 18);
    for (let i = 0; i < F; i++) {                                  // each flute: a flat rib, and a groove between it and the next
      const p = (k, r, y) => { const a = ((i + k) / F) * 2 * Math.PI; return V(cx + r * Math.sin(a), y, cz + r * Math.cos(a)); };
      for (const [a, ra, b, rb, k] of [[0, R, 0.56, R, 1.12], [0.56, R, 0.68, R - 0.018, 0.7], [0.68, R - 0.018, 0.88, R - 0.018, 0.58], [0.88, R - 0.018, 1, R, 0.8]])
        q.quad([p(a, ra, Y0), p(b, rb, Y0), p(b, rb, Y1), p(a, ra, Y1)], [[a / 9, 0], [b / 9, 0], [b / 9, 0.7], [a / 9, 0.7]], [C(color, k * 0.82), C(color, k * 0.82), C(color, k * 1.05), C(color, k * 1.05)]);
    }
    turned(cx, cz, [[R + 0.006, Y1, STEEL], [R + 0.006, Y1 + 0.045, STEEL], [0.165, Y1 + 0.05, DARK], [0.15, Y1 + 0.03, DARK], [0.15, 0.9, DARK], [R + 0.004, 0.9, STEEL], [R + 0.006, 0.935, STEEL], [0.17, 0.968, STEEL], [0.09, 0.985, STEEL], [0.001, 0.99, STEEL]], 20);
    for (const a of [0.9, 3.0, 5.1]) bar(V(cx + 0.185 * Math.sin(a), Y1 + 0.04, cz + 0.185 * Math.cos(a)), V(cx + 0.185 * Math.sin(a), 0.905, cz + 0.185 * Math.cos(a)), 0.009, STEEL, 5);
  }
  if (patch) q.quad([V(2.2, 0.012, 1.4), V(3.15, 0.012, 1.4), V(3.15, 0.012, 0.12), V(2.2, 0.012, 0.12)], [[2.2, 0], [3.15, 0], [3.15, 1.28], [2.2, 1.28]], C(0xe6e9e8, 1.0));
  return q.geometry();
}
export const BENCH_SPAN = [-3.8, 3.2], BENCH_DEPTH = 0.70;

/*
 * Where the bench groups go: under a name board every `every` bays, on both walls, from `first` (a board's d) to `before`
 * (short of the stair's foot), and at each d in `also`. keepOut: [{ sg, d, r }], people, signs or anything else to stay clear of on a wall's side.
 */
export function benchSpots({ first, before, every = 1, also = [], sides = [-1, 1], keepOut = [] }) {
  const spots = [], ds = [...also], apart = BENCH_SPAN[1] - BENCH_SPAN[0];   // (a board's group is left out where one in `also` is too near)
  for (let d = first; d + 3.8 < before; d += KIT_BAY * every) if (!also.some((a) => Math.abs(a - d) < apart)) ds.push(d);
  for (const sg of sides) for (const d of ds) {
    // (the group's x runs up the track on the left wall, -1, and down it on the right). Moved along up to 0.4 m if that clears someone, else left out
    const move = [0, 0.2, -0.2, 0.4, -0.4].find((m) => !keepOut.some((k) => k.sg === sg && (k.d - d - m) * -sg > BENCH_SPAN[0] - k.r && (k.d - d - m) * -sg < BENCH_SPAN[1] + k.r));
    if (move !== undefined) spots.push({ sg, d: d + move });
  }
  return spots;
}

/* The bench groups at `spots` ([{ sg, d }]) as one InstancedMesh, their backs to the wall, on the platform's surface. */
export function buildStationBenches({ THREE, at, spots, wall = 8.6, floor = 1.1, accent = 0x9db5a3, bin = true, patch = true }) {
  const mesh = new THREE.InstancedMesh(benchGeometry(THREE, { accent, bin, patch }), kitMaterial(THREE), spots.length), m = new THREE.Matrix4();
  spots.forEach(({ sg, d }, i) => {
    const a = at(d, sg * wall, floor), z = a.right.clone().multiplyScalar(-sg), y = at(d, sg * wall, floor + 1).p.sub(a.p).normalize(), x = new THREE.Vector3().crossVectors(y, z).normalize();
    m.makeBasis(x, y, z).setPosition(a.p); mesh.setMatrixAt(i, m);
  });
  mesh.name = "station-kit-benches"; mesh.computeBoundingSphere();
  return mesh;
}
