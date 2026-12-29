/*
 * Fine texture for the film's flat colours, and leafy trees (on since 2026-12-22; index.html?nolook for
 * the way before).
 *
 *   const { grain, water, leafyTrees } = createSurfaces({ THREE, anisotropy });
 *   grain(material, "ballast")      the same material, its colour broken up by a texture laid on the world in metres. No UVs
 *                                   needed: flat things are textured from above, upright ones from the side. Kinds: GRAINS.
 *   leafyTrees(spots, far)               -> [InstancedMesh, ...] for spots [{ x, z, h (height), r (crown's radius), c (0..1) }]
 *
 *                                   far: a lighter kind, for trees only seen from a distance
 *
 * Every texture averages to no change, so a surface keeps its colour, and far off, where its grain is too fine to see, it
 * looks as it did but for the broad, faint patches. All of it is seeded: the same every time.
 */
export function createSurfaces({ THREE, moreTrees = false, anisotropy = 8 }) {
  const N = 512;
  const rand = (seed) => { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  // smooth noise that repeats every N pixels, `cells` cells across, added up over octaves; about -1..1
  const noise = (seed, cells, octaves) => {
    const out = new Float32Array(N * N); let amp = 1, all = 0;
    for (let o = 0; o < octaves; o++, cells *= 2, amp *= 0.55) {
      const r = rand(seed + o * 101), g = Float32Array.from({ length: cells * cells }, () => r() * 2 - 1); all += amp;
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const u = x / N * cells, v = y / N * cells, i = Math.floor(u), j = Math.floor(v), e = (k) => k * k * (3 - 2 * k), a = e(u - i), b = e(v - j);
        const G = (p, q) => g[(q % cells) * cells + (p % cells)];
        out[y * N + x] += amp * ((G(i, j) * (1 - a) + G(i + 1, j) * a) * (1 - b) + (G(i, j + 1) * (1 - a) + G(i + 1, j + 1) * a) * b);
      }
    }
    return out.map((v) => v / all);
  };
  // f(i) -> [r, g, b] multipliers round 1; stored halved, and scaled so each channel averages exactly 1
  const texture = (f) => {
    const px = new Float32Array(N * N * 3), mean = [0, 0, 0];
    for (let i = 0; i < N * N; i++) { const c = f(i); for (let k = 0; k < 3; k++) { px[i * 3 + k] = c[k]; mean[k] += c[k] / (N * N); } }
    const data = new Uint8Array(N * N * 4);
    for (let i = 0; i < N * N; i++) { for (let k = 0; k < 3; k++) data[i * 4 + k] = Math.min(255, Math.max(0, Math.round(px[i * 3 + k] / mean[k] * 127.5))); data[i * 4 + 3] = 255; }
    const t = new THREE.DataTexture(data, N, N);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter;
    t.generateMipmaps = true; t.anisotropy = anisotropy; t.needsUpdate = true;
    return t;
  };
  // crushed stone: each pixel belongs to its nearest stone, with a tone of its own, lit from one side, dark in the gaps
  const stones = (seed, across) => {
    const r = rand(seed), S = Array.from({ length: across * across }, () => [r(), r(), 0.62 + r() * 0.7, r() * 0.12 - 0.06]);
    return texture((i) => {
      const u = (i % N) / N * across, v = Math.floor(i / N) / N * across, cu = Math.floor(u), cv = Math.floor(v);
      let d1 = 9, d2 = 9, best = null, bx = 0, by = 0;
      for (let q = -1; q <= 1; q++) for (let p = -1; p <= 1; p++) {
        const s = S[((cv + q + across) % across) * across + ((cu + p + across) % across)], dx = cu + p + s[0] - u, dy = cv + q + s[1] - v, d = Math.hypot(dx, dy);
        if (d < d1) { d2 = d1; d1 = d; best = s; bx = dx; by = dy; } else if (d < d2) d2 = d;
      }
      const gap = Math.min(1, (d2 - d1) / 0.22), l = best[2] * (0.35 + 0.65 * gap) * (1 + 0.45 * (bx + by));
      return [l * (1 + best[3]), l, l * (1 - best[3])];
    });
  };
  const speckle = (seed, cells, amount, tint = 0) => { const a = noise(seed, cells, 4), b = noise(seed + 7, 8, 3); return texture((i) => { const l = 1 + a[i] * amount; return [l * (1 + b[i] * tint), l, l * (1 - b[i] * tint)]; }); };
  // each: its texture, the metres one copy covers, and how strong the broad patches are
  const GRAINS = {
    ballast: { tex: () => stones(11, 34), size: 2.4, broad: 0.22 },
    grass: { tex: () => speckle(21, 64, 0.85, 0.22), size: 3.1, broad: 0.42 },
    concrete: { tex: () => speckle(31, 32, 0.34, 0.03), size: 3.7, broad: 0.22 },
    asphalt: { tex: () => speckle(41, 128, 0.4, 0.02), size: 2.9, broad: 0.18 },
    ground: { tex: () => speckle(51, 32, 0.4, 0.08), size: 4.3, broad: 0.26 },
  };
  const made = {}, patches = { value: null };
  const patchTexture = () => { const n = noise(61, 5, 4); return texture((i) => { const l = 1 + n[i]; return [l, l, l]; }); };
  const grain = (material, kind) => {
    const G = GRAINS[kind], tex = (made[kind] ||= { value: G.tex() });
    patches.value ||= patchTexture();
    material.onBeforeCompile = (s) => {
      s.uniforms.grainTex = tex; s.uniforms.grainPatches = patches;
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 grainAt;").replace("#include <project_vertex>", `#include <project_vertex>
        { vec4 g = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          g = instanceMatrix * g;
        #endif
        grainAt = (modelMatrix * g).xyz; }`);
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 grainAt; uniform sampler2D grainTex, grainPatches;").replace("#include <color_fragment>", `#include <color_fragment>
        { vec3 n = abs(cross(dFdx(grainAt), dFdy(grainAt)));
          vec2 g = n.y > 0.7 * max(n.x, n.z) ? grainAt.xz : vec2(n.x > n.z ? grainAt.z : grainAt.x, grainAt.y);
          vec3 fine = texture2D(grainTex, g / ${G.size.toFixed(2)}).rgb * 2.0;
          float broad = texture2D(grainPatches, g.yx / 61.0).r + texture2D(grainPatches, g / 17.0).r;   // (each averages a half)
          diffuseColor.rgb *= fine * (1.0 + ${G.broad.toFixed(2)} * (broad - 1.0) * 2.0); }`);
    };
    material.customProgramCacheKey = () => "grain-" + kind;
    return material;
  };

  /* ---- water: ripples that lean the surface about, so it mirrors one part of the sky or another, over its own colour ----
     sky: { haze, mid, top } the dome's colours, sun: the direction to it. The reflection is of the painted sky's gradient
     (not its clouds, nor what stands on the bank). material.userData.time.value, in film seconds, moves the ripples.
     river: { color, edge: [x, z, slope] } makes the water west of a line (x at z, moving slope metres east per metre south) a river: its own
     colour, a chop that shows from the air, and patches of wind on it (Steven, 2026-12-29: "the water should look realistic"). */
  const water = ({ color, sky, sun, river = null, extra = {} }) => {
    const a = noise(91, 7, 5), b = noise(97, 11, 5), at = (n, x, y) => n[((y + N) % N) * N + ((x + N) % N)];
    const data = new Uint8Array(N * N * 4);                       // each ripple's lean, along x and z
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const h = (X, Y) => 1 - Math.abs(at(a, X, Y)) * 1.6 + at(b, X, Y) * 0.7;   // (crests sharper than troughs)
      const i = (y * N + x) * 4;
      data[i] = Math.min(255, Math.max(0, 127.5 + (h(x - 1, y) - h(x + 1, y)) * 900)); data[i + 1] = Math.min(255, Math.max(0, 127.5 + (h(x, y - 1) - h(x, y + 1)) * 900)); data[i + 2] = 0; data[i + 3] = 255;
    }
    const tex = new THREE.DataTexture(data, N, N);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.generateMipmaps = true; tex.anisotropy = anisotropy; tex.needsUpdate = true;
    const material = new THREE.MeshStandardMaterial({ color, roughness: 1, side: THREE.DoubleSide, ...extra });
    material.userData.time = { value: 0 };
    const mirror = material.userData.mirror = { map: { value: null }, matrix: { value: new THREE.Matrix4() }, on: { value: 0 } };   // (what the river mirrors: riverMirror in cab-ride.js)
    material.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, { mirrorMap: mirror.map, mirrorMatrix: mirror.matrix, mirrorOn: mirror.on, ripples: { value: tex }, waterTime: material.userData.time, skyHaze: { value: sky.haze }, skyMid: { value: sky.mid }, skyTop: { value: sky.top }, toSun: { value: sun }, riverColor: { value: new THREE.Color(river ? river.color : color) }, riverEdge: { value: new THREE.Vector3(...(river ? river.edge : [-1e9, 0, 0])) } });
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 waterAt;").replace("#include <project_vertex>", "#include <project_vertex>\nwaterAt = (modelMatrix * vec4(transformed, 1.0)).xyz;");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
        varying vec3 waterAt; uniform sampler2D ripples; uniform float waterTime; uniform vec3 skyHaze, skyMid, skyTop, toSun, riverColor, riverEdge; uniform sampler2D mirrorMap; uniform mat4 mirrorMatrix; uniform float mirrorOn;
        float riverAt() { return 1.0 - smoothstep(-150.0, 150.0, waterAt.x - riverEdge.x - (waterAt.z - riverEdge.y) * riverEdge.z); }`).replace("#include <color_fragment>", "#include <color_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, riverColor, riverAt());").replace("#include <opaque_fragment>", `{
          vec2 p = waterAt.xz; float T = waterTime, river = riverAt();
          vec2 lean = (texture2D(ripples, p / 9.0 + vec2(0.021, 0.013) * T).rg - 0.5) * 0.30
            + (texture2D(ripples, p.yx / 31.0 + vec2(-0.008, 0.006) * T).rg - 0.5) * 0.22
            + (texture2D(ripples, p / 173.0 + vec2(0.001, -0.002) * T).rg - 0.5) * 0.16;
          if (river > 0.0) {   // a small chop, running in two directions; from the air it only frets the reflections
            vec2 q = mat2(0.94, 0.34, -0.34, 0.94) * p;
            lean = mix(lean, lean * 0.55 + (texture2D(ripples, q / vec2(24.0, 15.0) + vec2(0.016, 0.026) * T).rg - 0.5) * 0.16
              + (texture2D(ripples, q.yx / vec2(47.0, 66.0) + vec2(-0.010, 0.008) * T).rg - 0.5) * 0.09, river);
          }
          vec3 n = normalize(vec3(lean.x, 1.0, lean.y)), eye = normalize(cameraPosition - waterAt), r = reflect(-eye, n); r.y = abs(r.y); vec3 glint = r;
          // (seen low across the water, the waves too fine to draw lean toward the eye: they mirror less, and higher sky)
          float mirror = 0.03 + 0.5 * pow(1.0 - clamp(dot(n, eye), 0.0, 1.0), 5.0); r.y = r.y * 0.75 + 0.25;
          vec3 above = mix(mix(skyHaze, skyMid, smoothstep(0.0, 1.0, r.y * 6.0)), skyTop, smoothstep(0.0, 1.0, r.y * 1.4));
          float broad = texture2D(grainPatches, p / 410.0).r + texture2D(grainPatches, p.yx / 97.0).r;   // (wind, in patches)
          outgoingLight *= 1.0 + 0.35 * (broad - 1.0) + 1.1 * (lean.x * toSun.x + lean.y * toSun.z);
          // the river: its sky a little greyer, what stands on the banks mirrored in it (mirrorMap, where the film draws one), more so where wind has roughened it
          if (river > 0.0) {
            above = mix(above, vec3(dot(above, vec3(0.3, 0.5, 0.2))), 0.45 * river);
            if (mirrorOn > 0.0) { vec4 m = mirrorMatrix * vec4(waterAt, 1.0); vec2 at = clamp(m.xy / m.w + vec2(lean.x, lean.y * 1.6) * 0.055, 0.001, 0.999); above = mix(above, texture2D(mirrorMap, at).rgb, mirrorOn * river); }
            mirror = mix(mirror, 0.75 * (mirror + 0.13 + 0.07 * smoothstep(0.8, 1.3, broad)), river);   // (0.75: Steven, 2026-12-29, "25% less reflective")
          }
          outgoingLight = mix(outgoingLight, above, mirror) + vec3(1.0, 0.95, 0.85) * 1.2 * pow(max(dot(glint, toSun), 0.0), 260.0);
        }
        #include <opaque_fragment>`).replace("uniform sampler2D ripples;", "uniform sampler2D ripples, grainPatches;");
      patches.value ||= patchTexture(); s.uniforms.grainPatches = patches;
    };
    material.customProgramCacheKey = () => "water";
    return material;
  };

  /* ---- trees: a trunk and limbs, a dark heart, and sprays of leaves on cards round it ---- */
  // A spray: leaves on twigs. Its colour runs on past the leaves' edges (only alpha cuts them), so far off they don't go dark.
  let spray = null;
  const sprayTexture = () => {
    if (spray) return spray;
    const S = 256, cv = document.createElement("canvas"); cv.width = cv.height = S;
    const c = cv.getContext("2d", { willReadFrequently: true }), r = rand(71);
    for (let i = 0; i < 175; i++) {
      const a = r() * Math.PI * 2, d = Math.sqrt(r()) * S * 0.43, l = 120 + Math.floor(r() * 135), L = S * (0.045 + r() * 0.03);
      c.save(); c.translate(S / 2 + Math.cos(a) * d, S / 2 + Math.sin(a) * d); c.rotate(a + (r() - 0.5) * 2.2);
      c.fillStyle = `rgb(${l},${l},${l})`; c.beginPath(); c.moveTo(-L, 0); c.quadraticCurveTo(0, -L * 0.75, L, 0); c.quadraticCurveTo(0, L * 0.75, -L, 0); c.fill(); c.restore();
    }
    const im = c.getImageData(0, 0, S, S).data, data = new Uint8Array(S * S * 4);
    for (let i = 0; i < S * S; i++) { const a = im[i * 4 + 3], l = a > 40 ? im[i * 4] : 185; data.set([l, l, l, a], i * 4); }
    spray = new THREE.DataTexture(data, S, S); spray.colorSpace = THREE.SRGBColorSpace; spray.magFilter = THREE.LinearFilter; spray.minFilter = THREE.LinearMipmapLinearFilter;
    spray.generateMipmaps = true; spray.anisotropy = 4; spray.needsUpdate = true;
    return spray;
  };
  // Shapes, drawn at 10 m tall with a 3.6 m crown: lobes [x, y, z, radius, squash], and how many cards. Made up, after
  // the parkway trees common here: a round-headed maple, an upright linden, a spreading honey locust, a tall cottonwood.
  const SHAPES = [
    { lobes: [[0, 6.6, 0, 2.7, 1], [1.5, 5.6, 0.6, 1.9, 0.9], [-1.4, 5.8, -0.8, 2.0, 0.9], [0.2, 8.0, -0.4, 1.8, 0.95], [-0.4, 5.4, 1.6, 1.8, 0.85]], cards: 210, fork: 3.0, tint: 0x74a64e },
    { lobes: [[0, 5.2, 0, 2.3, 1], [0.2, 6.9, 0.1, 2.0, 1.05], [-0.1, 8.4, 0, 1.4, 1.1], [0.9, 4.6, -0.7, 1.6, 0.9], [-0.9, 4.7, 0.7, 1.6, 0.9]], cards: 190, fork: 2.6, tint: 0x639648 },
    { lobes: [[1.4, 7.2, 0.4, 1.9, 0.6], [-1.5, 7.0, -0.5, 2.0, 0.6], [0, 8.4, 0.2, 2.1, 0.65], [0.3, 6.6, 1.7, 1.6, 0.55], [-0.2, 6.5, -1.8, 1.6, 0.55]], cards: 170, fork: 3.4, tint: 0x93b55f },
    { lobes: [[0, 7.6, 0, 2.1, 1.05], [1.1, 6.0, 0.8, 1.7, 1], [-1.0, 6.4, -0.8, 1.7, 1], [0.7, 8.7, -0.5, 1.3, 1], [-0.8, 5.0, 0.9, 1.5, 0.85]], cards: 200, fork: 3.2, tint: 0x7fae58 },
    ...(moreTrees ? [                                              // (the joined ride: the kinds the newer films have too)
    // more kinds, so rows and woods don't repeat (2026-12-25): leafy nearly to the ground, broad and flat, and a slim one
    { lobes: [[0, 3.4, 0, 2.5, 1.05], [1.2, 2.4, 0.9, 1.7, 1], [-1.3, 2.6, -0.7, 1.8, 1], [0.3, 5.8, -0.3, 2.3, 1.05], [-0.3, 8.1, 0.2, 1.6, 1.1]], cards: 220, fork: 1.5, tint: 0x6a9a4a },
    { lobes: [[1.7, 6.6, 0.3, 2.0, 0.75], [-1.8, 6.3, 0.4, 2.0, 0.75], [0.2, 6.9, -1.7, 1.9, 0.75], [-0.1, 6.2, 1.8, 1.9, 0.7], [0, 8.2, 0, 2.2, 0.75]], cards: 210, fork: 2.4, tint: 0x86a552 },
    { lobes: [[0, 4.4, 0, 1.5, 1.4], [0.3, 6.4, 0.2, 1.5, 1.3], [-0.2, 8.3, -0.1, 1.1, 1.4], [0.5, 3.4, -0.4, 1.1, 1.2]], cards: 170, fork: 1.9, tint: 0x5c8c50 },
    ] : []),
  ];
  const build = (shape, seed, far) => {                            // far: about a quarter of the cards, each larger, and a plainer heart
    const few = far ? 0.27 : 1, big = far ? 1.6 : 1;
    const r = rand(seed), leaf = { p: [], n: [], u: [], c: [] }, wood = { p: [], n: [] }, V = (...a) => new THREE.Vector3(...a);
    const mid = V(0, 6.6, 0), low = Math.min(...shape.lobes.map(([, y, , q, s]) => y - q * s)), high = Math.max(...shape.lobes.map(([, y, , q, s]) => y + q * s));
    const shade = (p, inner) => { const up = (p.y - low) / (high - low); return (0.62 + 0.5 * Math.min(1, Math.max(0, up * 1.15))) * inner; };
    const total = shape.lobes.reduce((s, l) => s + l[3] * l[3], 0);
    for (const [x, y, z, q, squash] of shape.lobes) {
      const g = new THREE.IcosahedronGeometry(q * 0.74, far ? 0 : 1), a = g.attributes.position;   // the heart: what shows between the leaves
      for (let i = 0; i < a.count; i++) {
        const p = V(x + a.getX(i), y + a.getY(i) * squash, z + a.getZ(i)), n = V(a.getX(i), a.getY(i), a.getZ(i)).normalize(), s = shade(p, 0.62);
        leaf.p.push(p.x, p.y, p.z); leaf.n.push(n.x, n.y, n.z); leaf.u.push(-1, -1); leaf.c.push(s, s, s);
      }
      g.dispose();
      for (let k = Math.round(shape.cards * few * q * q / total); k > 0; k--) {
        const o = V(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1); if (o.lengthSq() > 1 || o.lengthSq() < 0.01) { k++; continue; }
        o.normalize(); const out = 0.72 + 0.34 * r(), p = V(x + o.x * q * out, y + o.y * q * out * squash, z + o.z * q * out);
        if (shape.lobes.some(([X, Y, Z, Q, sq]) => X !== x && Math.hypot(p.x - X, (p.y - Y) / sq, p.z - Z) < Q * 0.62)) continue;   // buried in another lobe
        const face = o.clone().add(V(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(1.3)).normalize();
        const e = V(0, 1, 0).cross(face); if (e.lengthSq() < 0.001) e.set(1, 0, 0); e.normalize().applyAxisAngle(face, r() * 6.28);
        const f = face.clone().cross(e), w = (0.62 + 0.4 * r()) * big, n = o.clone().lerp(p.clone().sub(mid).normalize(), 0.45).add(V(0, 0.15, 0)).normalize(), s = shade(p, 0.72 + 0.28 * (out - 0.72) / 0.34) * (0.88 + 0.24 * r());
        for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) {
          const v = p.clone().addScaledVector(e, i * w).addScaledVector(f, j * w);
          leaf.p.push(v.x, v.y, v.z); leaf.n.push(n.x, n.y, n.z); leaf.u.push(i / 2 + 0.5, j / 2 + 0.5); leaf.c.push(s, s, s);
        }
      }
    }
    const limb = (a, b, ra, rb, sides) => {
      const g = new THREE.CylinderGeometry(rb, ra, a.distanceTo(b), sides, 1, true).toNonIndexed();
      g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize())); g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
      wood.p.push(...g.attributes.position.array); wood.n.push(...g.attributes.normal.array); g.dispose();
    };
    const fork = V(0.06, shape.fork, -0.05);
    limb(V(0, -0.2, 0), fork, 0.27, 0.18, far ? 4 : 8);
    if (!far) for (const [x, y, z] of shape.lobes) limb(fork, V(x * 0.8, y, z * 0.8), 0.12, 0.04, 5);
    const geometry = (o) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(o.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(o.n, 3));
      if (o.u) { g.setAttribute("uv", new THREE.Float32BufferAttribute(o.u, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(o.c, 3)); } return g; };
    return { leaf: geometry(leaf), wood: geometry(wood) };
  };
  const leafyTrees = (spots, far = false) => {
    const leafMat = new THREE.MeshStandardMaterial({ map: sprayTexture(), vertexColors: true, roughness: 0.9, side: THREE.DoubleSide, alphaTest: 0.42 });
    leafMat.onBeforeCompile = (s) => {
      s.fragmentShader = s.fragmentShader
        .replace("#include <map_fragment>", "if (vMapUv.x < -0.5) diffuseColor.rgb *= 0.5; else {\n#include <map_fragment>\n}")   // (the heart has no leaves cut out of it)
        // a card is lit as the part of the crown it's on, whichever way it faces
        .replace("#include <normal_fragment_begin>", "float faceDirection = 1.0; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;");
    };
    leafMat.customProgramCacheKey = () => "leaves";
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x5d5044, roughness: 1 });
    const dummy = new THREE.Object3D(), tint = new THREE.Color(), out = [], h = (n) => { const x = Math.sin(n * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };
    SHAPES.forEach((shape, v) => {
      const list = spots.filter((t) => Math.floor(t.c * SHAPES.length) === v);
      if (!list.length) return;
      const g = build(shape, 81 + v, far), leaves = new THREE.InstancedMesh(g.leaf, leafMat, list.length), wood = new THREE.InstancedMesh(g.wood, woodMat, list.length);
      list.forEach((t, i) => {
        dummy.position.set(t.x, 0, t.z); dummy.rotation.set((h(t.c * 31) - 0.5) * 0.07, t.c * 97.3, (h(t.c * 53) - 0.5) * 0.07); dummy.scale.set(t.r / 3.4, t.h / 10, t.r / 3.4); dummy.updateMatrix();
        leaves.setMatrixAt(i, dummy.matrix); wood.setMatrixAt(i, dummy.matrix);
        const a = h(t.c * 71), b = h(t.c * 113);
        tint.set(shape.tint); tint.r *= 0.85 + 0.35 * a; tint.g *= 0.88 + 0.24 * b; tint.b *= 0.85 + 0.3 * a; leaves.setColorAt(i, tint);
      });
      leaves.userData.leaves = true;                               // (cab-ride.js LIGHT: they cast shadows and take none)
      out.push(leaves, wood);
    });
    return out;
  };
  return { grain, water, leafyTrees };
}
