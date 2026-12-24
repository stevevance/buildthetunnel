// Small geometry kit for the Museum Park module: everything pushed here ends as one merged mesh per material.
// Plain colours are vertex colours on a shared matte material, so a new colour costs no material.
export function makeKit({ THREE, g, outward, proud, canvas }) {
  let seed = 77;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const bins = new Map();
  const raw = (mat, pos, nor, uv, col) => {
    let b = bins.get(mat); if (!b) bins.set(mat, b = { pos: [], nor: [], uv: [], col: [] });
    for (const [k, v] of [["pos", pos], ["nor", nor], ["uv", uv], ["col", col]]) for (let i = 0; i < v.length; i++) b[k].push(v[i]);
  };

  // ---- shared materials ----
  const std = (o) => new THREE.MeshStandardMaterial(o);
  // roofing membrane, near white (the vertex colour gives its tone): seams every 3 m, ponding stains, patches; 24 m a tile
  const roofMap = canvas((c, n) => {
    c.fillStyle = "#e6e4de"; c.fillRect(0, 0, n, n);
    for (let k = 0; k < 8; k++) { c.fillStyle = `rgba(${rnd() < 0.5 ? "120,118,105" : "255,255,250"},${0.05 + 0.09 * rnd()})`; c.fillRect(k * n / 8, 0, n / 8, n); }
    for (let k = 0; k < 46; k++) {
      const x = rnd() * n, y = rnd() * n, r = (0.02 + 0.09 * rnd()) * n, d = rnd() < 0.72;
      for (const ox of [-n, 0, n]) for (const oy of [-n, 0, n]) {
        if (x + ox + r < 0 || x + ox - r > n || y + oy + r < 0 || y + oy - r > n) continue;
        const gr = c.createRadialGradient(x + ox, y + oy, r * 0.2, x + ox, y + oy, r);
        gr.addColorStop(0, d ? "rgba(112,108,92,0.20)" : "rgba(255,255,250,0.30)"); gr.addColorStop(0.8, d ? "rgba(112,108,92,0.13)" : "rgba(255,255,250,0.12)"); gr.addColorStop(1, "rgba(150,146,130,0)");
        c.fillStyle = gr; c.beginPath(); c.arc(x + ox, y + oy, r, 0, 7); c.fill();
      }
    }
    for (let k = 0; k < 9; k++) { c.fillStyle = rnd() < 0.5 ? "rgba(255,255,255,0.35)" : "rgba(105,104,96,0.22)"; c.fillRect(rnd() * n * 0.9, rnd() * n * 0.9, (0.02 + 0.05 * rnd()) * n, (0.03 + 0.06 * rnd()) * n); }
    for (let k = 0; k < 8; k++) {
      c.fillStyle = "rgba(92,90,80,0.42)"; c.fillRect(k * n / 8, 0, 3, n);
      c.fillStyle = "rgba(255,255,255,0.4)"; c.fillRect(k * n / 8 + 3, 0, 3, n);
      c.fillStyle = "rgba(92,90,80,0.30)"; c.fillRect(k * n / 8, ((k * 5) % 8 + 0.4) * n / 8, n / 8, 3);
    }
  }, 1024);
  const paverMap = canvas((c, n) => {
    for (let i = 0; i < 4; i++) for (let k = 0; k < 4; k++) { const v = 226 + Math.floor(26 * rnd()); c.fillStyle = `rgb(${v},${v},${v - 4})`; c.fillRect(i * n / 4, k * n / 4, n / 4, n / 4); }
    c.fillStyle = "rgba(90,88,82,0.45)"; for (let i = 0; i < 4; i++) { c.fillRect(i * n / 4, 0, 2, n); c.fillRect(0, i * n / 4, n, 2); }
  }, 256);
  const MAT = {
    flat: std({ vertexColors: true, roughness: 0.9 }),
    metal: std({ vertexColors: true, roughness: 0.55, metalness: 0.2 }),
    roof: std({ vertexColors: true, map: roofMap, roughness: 0.92 }),
    paver: std({ vertexColors: true, map: paverMap, roughness: 0.9 }),
    glass: std({ vertexColors: true, roughness: 0.3, metalness: 0.2 }),
    rail: std({ vertexColors: true, transparent: true, opacity: 0.45, roughness: 0.35, side: THREE.DoubleSide, depthWrite: false }),
  };
  const TILE = { roof: 24, paver: 4 };
  const K = {
    cap: ["flat", "#e3e0de"], stone: ["flat", "#ded8cc"], stoneDim: ["flat", "#c9c3b6"], shade: ["flat", "#36413e"], dark: ["flat", "#22272a"],
    gravel: ["roof", "#cbc9bb"], tan: ["roof", "#d6d2c3"], deck: ["roof", "#cfc6b0"], patio: ["roof", "#8d9092"], grey: ["roof", "#b3b6b6"], white: ["roof", "#eeecea"], sky: ["roof", "#bfc4c0"], darkdeck: ["roof", "#5f6462"], pointe: ["roof", "#d3d8ce"],
    paver: ["paver", "#dcdad2"], paverWarm: ["paver", "#e3ddd6"], pad: ["paver", "#b9b7ad"],
    lawn: ["flat", "#899f52"], sedum: ["flat", "#a3ae6b"], olive: ["flat", "#a4a389"], hedge: ["flat", "#547628"], hedgeDark: ["flat", "#466524"],
    darkroof: ["metal", "#56605c"], rib: ["metal", "#69736f"], dome: ["metal", "#81938e"], steel: ["metal", "#a9b1a5"], pipe: ["metal", "#8c938c"], frame: ["metal", "#d6d7d6"], mullion: ["metal", "#777f7c"],
    slab: ["flat", "#cdd2d4"], slabDim: ["flat", "#a3b1b0"], furniture: ["flat", "#5a4a3c"], rail: ["rail", "#cdd7dc"], railDark: ["rail", "#2a2d30"], railBar: ["flat", "#2a2d30"], lobby: ["glass", "#434e51"], band: ["glass", "#2c535d"], water: ["glass", "#5fb3c4"],
    wood: ["flat", "#9b7c58"], canvas: ["flat", "#eef0ee"], soil: ["flat", "#6a5a48"],
  };
  const colour = {}; for (const [k, [, hex]] of Object.entries(K)) { const c = new THREE.Color(hex); colour[k] = [c.r, c.g, c.b]; }

  // ---- primitives: a triangle fan of flat points (a, b, c, d counter-clockwise from the front) ----
  const face = (key, pts, tint = 1, nor = null) => {
    const m = K[key][0], c = colour[key].map((v) => v * tint), t = TILE[m];
    let N = nor;
    if (!N) {
      const [a, b, d] = [pts[0], pts[1], pts[2]], u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - a[0], d[1] - a[1], d[2] - a[2]];
      const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n) || 1; N = [n[0] / l, n[1] / l, n[2] / l];
    }
    const pos = [], no = [], uv = [], col = [];
    for (let i = 1; i < pts.length - 1; i++) for (const j of [0, i, i + 1]) {
      const p = pts[j], q = Array.isArray(N[0]) ? N[j] : N;
      pos.push(p[0], p[1], p[2]); no.push(q[0], q[1], q[2]); col.push(...c);
      if (t) { if (Math.abs(q[1]) > 0.5) uv.push(p[0] / t, -p[2] / t); else uv.push((p[0] + p[2]) / t, p[1] / t); }
    }
    raw(MAT[m], pos, no, uv, col);
  };
  const vary = (amt = 0.03) => 1 + (rnd() * 2 - 1) * amt;
  const rect = (x0, x1, z0, z1) => [[x0, z0], [x0, z1], [x1, z1], [x1, z0]];
  const circle = (x, z, r, n = 16) => Array.from({ length: n }, (_, i) => [x + r * Math.cos(i / n * 2 * Math.PI), z + r * Math.sin(i / n * 2 * Math.PI)]);
  // a flat polygon facing up
  const poly = (key, pts, y, tint = 1) => {
    const V = pts.map(([x, z]) => new THREE.Vector2(x, z));
    for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(V, [])) {
      let t = [pts[a], pts[b], pts[c]];
      if ((t[1][0] - t[0][0]) * (t[2][1] - t[0][1]) - (t[1][1] - t[0][1]) * (t[2][0] - t[0][0]) > 0) t = [t[0], t[2], t[1]];
      face(key, t.map(([x, z]) => [x, y, z]), tint, [0, 1, 0]);
    }
  };
  // a polygon with sides and a top: y0 to y1
  const slab = (key, pts, y0, y1, topKey = key, tint = 1) => {
    if (pts.length < 3) return;
    pts = outward(pts);
    pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; face(key, [[p[0], y0, p[1]], [p[0], y1, p[1]], [q[0], y1, q[1]], [q[0], y0, q[1]]], tint); });
    poly(topKey, pts, y1, tint);
  };
  const box = (key, x0, x1, z0, z1, y0, y1, topKey) => slab(key, rect(x0, x1, z0, z1), y0, y1, topKey, vary());
  // a hollow ring: from dOut outside the outline to dIn inside it (a parapet, cornice or path)
  const band = (key, pts, dOut, dIn, y0, y1, tint = 1) => {
    const O = proud(pts, dOut), I = proud(pts, dIn), n = O.length, at = (p, y) => [p[0], y, p[1]];
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n; if (Math.hypot(O[i][0] - O[j][0], O[i][1] - O[j][1]) < 1e-3) continue;
      face(key, [at(O[i], y0), at(O[i], y1), at(O[j], y1), at(O[j], y0)], tint);
      face(key, [at(I[j], y0), at(I[j], y1), at(I[i], y1), at(I[i], y0)], tint);
      face(key, [at(O[i], y1), at(I[i], y1), at(I[j], y1), at(O[j], y1)], tint);
      face(key, [at(O[i], y0), at(O[j], y0), at(I[j], y0), at(I[i], y0)], tint);
    }
  };
  // a straight bar from a to b ([x, y, z] at its middle), w wide and h high
  const beam = (key, a, b, w, h) => {
    const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), l = d.length(); if (l < 1e-3) return; d.divideScalar(l);
    const s = Math.abs(d.y) > 0.98 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(-d.z, 0, d.x).normalize(), u = new THREE.Vector3().crossVectors(s, d).normalize();
    const P = (e, i, j) => { const o = e ? b : a; return [o[0] + s.x * i * w / 2 + u.x * j * h / 2, o[1] + s.y * i * w / 2 + u.y * j * h / 2, o[2] + s.z * i * w / 2 + u.z * j * h / 2]; };
    const C = [[-1, -1], [1, -1], [1, 1], [-1, 1]], quad = (q, dir) => {
      const e1 = [0, 1, 2].map((k) => q[1][k] - q[0][k]), e2 = [0, 1, 2].map((k) => q[2][k] - q[0][k]);
      const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
      face(key, n[0] * dir[0] + n[1] * dir[1] + n[2] * dir[2] < 0 ? q.reverse() : q);
    };
    for (let k = 0; k < 4; k++) {
      const c = C[k], e = C[(k + 1) % 4], i = (c[0] + e[0]) / 2, j = (c[1] + e[1]) / 2;
      quad([P(0, ...c), P(0, ...e), P(1, ...e), P(1, ...c)], [s.x * i + u.x * j, s.y * i + u.y * j, s.z * i + u.z * j]);
    }
    quad(C.map((c) => P(0, ...c)), [-d.x, -d.y, -d.z]); quad(C.map((c) => P(1, ...c)), [d.x, d.y, d.z]);
  };
  // any three.js geometry, moved by a matrix
  const solid = (key, geo, m, tint = 1) => {
    const q = (geo.index ? geo.toNonIndexed() : geo.clone()); if (m) q.applyMatrix4(m);
    const n = q.attributes.position.count, c = colour[key].map((v) => v * tint), col = []; for (let i = 0; i < n; i++) col.push(...c);
    raw(MAT[K[key][0]], q.attributes.position.array, q.attributes.normal.array, TILE[K[key][0]] ? q.attributes.uv.array : [], col);
  };
  // rows of points joined into a smooth sheet facing up
  const sheet = (key, rows) => {
    const w = rows[0].length, idx = [], geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(rows.flat(2), 3));
    for (let r = 0; r + 1 < rows.length; r++) for (let k = 0; k + 1 < w; k++) { const a = r * w + k; idx.push(a, a + 1, a + w + 1, a, a + w + 1, a + w); }
    geo.setIndex(idx); geo.computeVertexNormals();
    let up = 0; for (let i = 0; i < geo.attributes.normal.count; i++) up += geo.attributes.normal.getY(i);
    if (up < 0) { geo.setIndex(idx.map((_, i) => idx[i - (i % 3) + [0, 2, 1][i % 3]])); geo.computeVertexNormals(); }
    solid(key, geo);
  };
  const at = (x, y, z, sx = 1, sy = sx, sz = sx) => new THREE.Matrix4().makeScale(sx, sy, sz).setPosition(x, y, z);

  // ---- roof and deck furniture ----
  const HALF = new THREE.SphereGeometry(1, 14, 6, 0, 2 * Math.PI, 0, Math.PI / 2), LUMPS = [1, 2, 3].map((v) => {                             // three leafy lumps: a sphere of 80 faces, dented the same way every build
    const s = new THREE.IcosahedronGeometry(1, 1), p = s.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 0.88 + 0.17 * Math.sin(5.1 * x * v + 3.7 * y + v) * Math.cos(4.3 * z + 2.9 * v * y); p.setXYZ(i, x * k, y * k, z * k); }
    s.computeVertexNormals(); return s;
  });
  const domeCap = (key, x, y, z, r, h = r) => solid(key, HALF, at(x, y, z, r, h, r));
  const fan = (x, z, r, y0, y1, key = "steel") => {
    band(key, circle(x, z, r, 16), 0, -0.14, y0, y1, vary()); poly("dark", circle(x, z, r - 0.1, 16), y1 - 0.35);
    beam(key, [x - r + 0.1, y1 - 0.12, z], [x + r - 0.1, y1 - 0.12, z], 0.12, 0.1); beam(key, [x, y1 - 0.24, z - r + 0.1], [x, y1 - 0.24, z + r - 0.1], 0.12, 0.1);
  };
  const unit = (x, z, w, d, y, h, key = "steel") => {                // a rooftop unit: its box, a dark louvre round it, a fan on top
    box(key, x - w / 2, x + w / 2, z - d / 2, z + d / 2, y - 0.05, y + h);
    box("dark", x - w / 2 - 0.05, x + w / 2 + 0.05, z - d / 2 + 0.12, z + d / 2 - 0.12, y + h * 0.25, y + h * 0.7, "dark");
    poly("dark", circle(x, z, Math.min(w, d) * 0.36, 10), y + h + 0.06);
  };
  const shrub = (x, y, z, r) => solid(rnd() < 0.5 ? "hedge" : "hedgeDark", LUMPS[Math.floor(rnd() * 3)], new THREE.Matrix4().makeRotationY(rnd() * 6).premultiply(at(x, y, z, r * (0.9 + 0.3 * rnd()), r * (0.75 + 0.3 * rnd()), r)), vary(0.12));
  const hedge = (x0, x1, z0, z1, y, h = 1.2) => {
    box("hedgeDark", x0, x1, z0, z1, y - 0.05, y + h * 0.75);
    const nx = Math.max(1, Math.round((x1 - x0) / 1.9)), nz = Math.max(1, Math.round((z1 - z0) / 1.9));
    for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) shrub(x0 + (i + 0.3 + 0.4 * rnd()) * (x1 - x0) / nx, y + h * 0.7, z0 + (k + 0.3 + 0.4 * rnd()) * (z1 - z0) / nz, 0.85);
  };
  const lounger = (x, z, y, dir = 1) => { box("canvas", x - 0.95, x + 0.95, z - 0.35, z + 0.35, y - 0.02, y + 0.34); beam("canvas", [x + dir * 0.35, y + 0.3, z], [x + dir * 0.95, y + 0.75, z], 0.7, 0.08); };
  // a small tree in a planter, and a table with chairs round it
  const tree = (x, y, z, h = 3.2) => {
    band("stoneDim", circle(x, z, 0.85, 10), 0, -0.14, y - 0.04, y + 0.6); poly("soil", circle(x, z, 0.75, 10), y + 0.5);
    beam("furniture", [x, y + 0.4, z], [x, y + h * 0.65, z], 0.14, 0.14);
    for (let i = 0; i < 5; i++) shrub(x + 0.62 * Math.cos(i * 1.9) * (i ? 1 : 0), y + h * (0.62 + 0.08 * i), z + 0.62 * Math.sin(i * 1.9) * (i ? 1 : 0), 0.78 - 0.05 * i);
  };
  const table = (x, z, y, n = 6) => {
    slab("furniture", circle(x, z, 0.75, 12), y + 0.66, y + 0.74); beam("furniture", [x, y - 0.02, z], [x, y + 0.7, z], 0.14, 0.14);
    for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI, u = x + 1.2 * Math.cos(a), v = z + 1.2 * Math.sin(a); box("furniture", u - 0.24, u + 0.24, v - 0.24, v + 0.24, y - 0.02, y + 0.45); beam("furniture", [u + 0.22 * Math.cos(a), y + 0.4, v + 0.22 * Math.sin(a)], [u + 0.26 * Math.cos(a), y + 0.92, v + 0.26 * Math.sin(a)], 0.42, 0.06); }
  };
  const sofa = (x0, x1, z0, z1, y, back) => {                       // seats with a raised back along one side (n, s, e or w)
    box("cap", x0, x1, z0, z1, y - 0.02, y + 0.42); const t = 0.24, b = { n: [x0, x1, z0, z0 + t], s: [x0, x1, z1 - t, z1], w: [x0, x0 + t, z0, z1], e: [x1 - t, x1, z0, z1] }[back]; box("cap", ...b, y, y + 0.8);
  };
  // the part of an outline inside a rectangle
  const clip = (pts, x0, x1, z0, z1) => {
    for (const [ax, lim, s] of [[0, x0, 1], [0, x1, -1], [1, z0, 1], [1, z1, -1]]) {
      const out = [];
      pts.forEach((p, i) => {
        const q = pts[(i + 1) % pts.length], a = (p[ax] - lim) * s, b = (q[ax] - lim) * s;
        if (a >= 0) out.push(p);
        if ((a > 0 && b < 0) || (a < 0 && b > 0)) { const t = a / (a - b); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); }
      });
      pts = out;
    }
    return pts;
  };
  const inside = (x, z, r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > z) !== (r[j][1] > z) && x < (r[j][0] - r[i][0]) * (z - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; };
  // the stretch of an outline from near a to near b, going round it with its outside on the side balconies hang from
  const stretch = (pts, a, b, before = 0, after = 0) => {
    pts = outward(pts); const n = pts.length, s = [0];
    for (let i = 0; i < n; i++) s.push(s[i] + Math.hypot(pts[(i + 1) % n][0] - pts[i][0], pts[(i + 1) % n][1] - pts[i][1]));
    const L = s[n], where = (p) => {
      let best = [1e9, 0];
      for (let i = 0; i < n; i++) { const u = pts[i], v = pts[(i + 1) % n], l = s[i + 1] - s[i] || 1, t = Math.max(0, Math.min(1, ((p[0] - u[0]) * (v[0] - u[0]) + (p[1] - u[1]) * (v[1] - u[1])) / l / l)), d = Math.hypot(u[0] + (v[0] - u[0]) * t - p[0], u[1] + (v[1] - u[1]) * t - p[1]); if (d < best[0]) best = [d, s[i] + l * t]; }
      return best[1];
    };
    const pt = (d) => { d = ((d % L) + L) % L; let i = 0; while (i < n - 1 && s[i + 1] <= d) i++; const t = (d - s[i]) / (s[i + 1] - s[i] || 1), v = pts[(i + 1) % n]; return [pts[i][0] + (v[0] - pts[i][0]) * t, pts[i][1] + (v[1] - pts[i][1]) * t]; };
    let A = where(a), B = where(b), len = ((B - A) % L + L) % L; if (len > L / 2) { A = B; len = L - len; }
    A -= before; len += before + after;
    const out = [pt(A)];
    for (let k = 0; k < 2; k++) for (let i = 0; i < n; i++) { const d = s[i] + (k + Math.floor(A / L)) * L; if (d > A + 0.05 && d < A + len - 0.05) out.push([...pts[i], d]); }
    return [out[0], ...out.slice(1).sort((p, q) => p[2] - q[2]).map((p) => [p[0], p[1]]), pt(A + len)];
  };
  // the same line moved out by d
  const offset = (path, d) => path.map((p, i) => {
    const N = []; for (const [u, v] of [[path[i - 1], p], [p, path[i + 1]]]) if (u && v) { const l = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1; N.push([(v[1] - u[1]) / l, -(v[0] - u[0]) / l]); }
    const a = N[0], b = N[N.length - 1], k = d / Math.max(0.5, 1 + a[0] * b[0] + a[1] * b[1]);
    return [p[0] + (a[0] + b[0]) * k, p[1] + (a[1] + b[1]) * k];
  });
  // balconies along such a line, one a floor: a slab and a glass rail
  const balconies = (path, y0, y1, floorH, depth, slabKey = "slab", railKey = "rail") => {
    const I = offset(path, -0.05), O = offset(path, depth), n = path.length, P = (p, y) => [p[0], y, p[1]];
    for (let y = Math.ceil(y0 / floorH) * floorH; y < y1; y += floorH) {
      const t = y + 0.2, r = y + 1.25;
      for (let i = 0; i + 1 < n; i++) {
        const j = i + 1;
        face(slabKey, [P(O[i], y), P(O[i], t), P(O[j], t), P(O[j], y)]); face(slabKey, [P(O[i], t), P(I[i], t), P(I[j], t), P(O[j], t)]); face(slabKey, [P(O[i], y), P(O[j], y), P(I[j], y), P(I[i], y)]);
        face(railKey, [P(O[i], t), P(O[i], r), P(O[j], r), P(O[j], t)]);
      }
      face(slabKey, [P(I[0], y), P(I[0], t), P(O[0], t), P(O[0], y)]); face(slabKey, [P(O[n - 1], y), P(O[n - 1], t), P(I[n - 1], t), P(I[n - 1], y)]);
      face(railKey, [P(I[0], t), P(I[0], r), P(O[0], r), P(O[0], t)]); face(railKey, [P(O[n - 1], t), P(O[n - 1], r), P(I[n - 1], r), P(I[n - 1], t)]);
    }
  };
  // a truss between two points: chords at y0 and y1, and a zigzag between them
  const truss = (key, a, b, y0, y1, n, w = 0.22) => {
    const P = (t, y) => [a[0] + (b[0] - a[0]) * t, y, a[1] + (b[1] - a[1]) * t];
    beam(key, P(0, y0), P(1, y0), w, w); beam(key, P(0, y1), P(1, y1), w, w);
    for (let i = 0; i < n; i++) beam(key, P(i / n, i % 2 ? y1 : y0), P((i + 1) / n, i % 2 ? y0 : y1), w * 0.7, w * 0.7);
  };
  const finish = () => {
    for (const [mat, b] of bins) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(b.pos, 3)); geo.setAttribute("normal", new THREE.Float32BufferAttribute(b.nor, 3));
      if (b.uv.length) geo.setAttribute("uv", new THREE.Float32BufferAttribute(b.uv, 2));
      if (b.col.length) geo.setAttribute("color", new THREE.Float32BufferAttribute(b.col, 3));
      g.add(new THREE.Mesh(geo, mat));
    }
  };
  return { raw, MAT, colour, rnd, vary, face, rect, circle, poly, slab, box, band, beam, solid, sheet, at, domeCap, fan, unit, shrub, hedge, lounger, tree, table, sofa, clip, inside, stretch, offset, balconies, truss, finish };
}
