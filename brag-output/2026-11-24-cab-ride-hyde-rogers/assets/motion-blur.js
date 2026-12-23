/*
 * Motion blur from a few pictures instead of many (the default since 2026-12-22; index.html?blur=old or
 * tools/direct-render.mjs --blur old for the way before).
 *
 * The film's usual blur averages 8 or more pictures spread over the shutter, each a full drawing of the scene; fast things
 * show as separate copies. Here the shutter is cut into a few intervals. Each is drawn once, at its middle, with its depth.
 * From a pixel's depth and the camera at the interval's two ends, the shader works out where that point of the scene was
 * throughout the interval, and so which pixels crossed each pixel, and averages them. The intervals are then averaged.
 *
 *   const blur = createMotionBlur({ THREE, renderer, scene, camera, movers });
 *   blur.intercept(cam)                 in the scene's draw function: true when the blur took the drawing over
 *   blur.accumulate(ctx, drawAt, t, span, passes)   draw the frame at t, with a shutter of `span` seconds, into a 2D canvas
 *
 * movers: the groups that move by themselves (trains). A moving thing left out of the list blurs as if it stood still.
 * camera: the one whose children (the cab) stay put in the picture. The renderer must use a logarithmic depth buffer.
 * Not for passes drawn over the picture by other means (the river shot's ghost train) or for hq's composer.
 */
export function createMotionBlur({ THREE, renderer, scene, camera, movers }) {
  const W = renderer.domElement.width, H = renderer.domElement.height, SCALE = H / 720;   // (distances in pixels below are for 720p)
  // The scene's picture and depth, toned and in sRGB just as the canvas gets them: three does that for a target only when
  // it's marked as a headset's (isXRRenderTarget). RGBA8 by name, or the multisampled buffer and the texture differ in format.
  const shot = new THREE.WebGLRenderTarget(W, H, { samples: 4, stencilBuffer: true, colorSpace: THREE.SRGBColorSpace, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
  shot.isXRRenderTarget = true; shot.texture.internalFormat = "RGBA8"; shot.resolveStencilBuffer = false;
  shot.depthTexture = new THREE.DepthTexture(W, H, THREE.UnsignedInt248Type); shot.depthTexture.format = THREE.DepthStencilFormat;
  // How far each mover's points go in the interval (xyz, in the camera's space) and their distance (w; negative: the cab)
  const moved = new THREE.WebGLRenderTarget(W, H, { type: THREE.FloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
  const sum = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, depthBuffer: false });

  const flat = "varying vec2 at0; void main() { at0 = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";
  const spread = new THREE.ShaderMaterial({
    depthTest: false, depthWrite: false, toneMapped: false, transparent: true, vertexShader: flat,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation,
    uniforms: { picture: { value: shot.texture }, depth: { value: shot.depthTexture }, moved: { value: moved.texture }, far: { value: 1 }, unproject: { value: new THREE.Matrix4() },
      camA: { value: new THREE.Matrix4() }, camB: { value: new THREE.Matrix4() }, weight: { value: 1 }, most: { value: Math.ceil(8 * SCALE) }, px: { value: new THREE.Vector2(1 / W, 1 / H) }, scale: { value: SCALE } },
    fragmentShader: `
      precision highp float; precision highp sampler2D;
      varying vec2 at0;
      uniform sampler2D picture, depth, moved; uniform mat4 unproject, camA, camB; uniform vec2 px;
      uniform float far, weight, scale; uniform int most;
      // where the point seen at q is as the interval starts (a) and ends (b), as clip positions, and its distance
      void ends(vec2 q, out vec4 a, out vec4 b, out float dist) {
        float d = texture2D(depth, q).x; vec4 ray = unproject * vec4(q * 2.0 - 1.0, -1.0, 1.0); ray.xyz /= ray.w;
        if (d > 0.99999) { vec3 v = ray.xyz / -ray.z; a = camA * vec4(v, 0.0); b = camB * vec4(v, 0.0); dist = 1e9; return; }   // the sky
        dist = exp2(d * log2(far + 1.0)) - 1.0;                     // (three's logarithmic depth, undone)
        vec3 v = ray.xyz * (-dist / ray.z), go = vec3(0.0); vec4 m = texture2D(moved, q);
        if (m.a < 0.0 && abs(-m.a - dist) < 0.03 + 0.01 * dist) { a = b = vec4((q * 2.0 - 1.0) * dist, 0.0, dist); return; }     // the cab
        if (m.a > 0.0 && abs(m.a - dist) < 0.02 + 0.01 * dist) go = m.rgb;
        a = camA * vec4(v - 0.5 * go, 1.0); b = camB * vec4(v + 0.5 * go, 1.0);
      }
      vec2 when(vec4 a, vec4 b, float s) { vec4 c = mix(a, b, s); return c.w > 0.0 ? c.xy / c.w * 0.5 + 0.5 : vec2(9.0); }
      void main() {
        vec3 here = texture2D(picture, at0).rgb; vec4 a, b; float dist;
        ends(at0, a, b, dist);
        // guesses at the motion across this pixel: its own point's, then those of points around it where they differ (an
        // edge passing over it)
        vec2 from[5], to[5]; int guesses = 1; from[0] = when(a, b, 0.0) - at0; to[0] = when(a, b, 1.0) - at0;
        float longest = length((to[0] - from[0]) / px);
        for (int r = 0; r < 2; r++) for (int c = 0; c < 4; c++) {
          if (guesses > 4) break;
          vec2 o = vec2(c == 0 ? 1.0 : c == 1 ? -1.0 : 0.0, c == 2 ? 1.0 : c == 3 ? -1.0 : 0.0);
          vec2 p = clamp(at0 + o * px * scale * (r == 0 ? 4.0 : 16.0), vec2(0.0), vec2(1.0));
          ends(p, a, b, dist); vec2 f = when(a, b, 0.0) - p, g = when(a, b, 1.0) - p; bool fresh = true;
          for (int j = 0; j < guesses; j++) if (length((f - from[j]) / px) + length((g - to[j]) / px) < 2.0) fresh = false;
          if (fresh) { from[guesses] = f; to[guesses] = g; guesses++; longest = max(longest, length((g - f) / px)); }
        }
        if (longest < 0.3 && guesses == 1) { gl_FragColor = vec4(here * weight, weight); return; }
        int steps = int(clamp(ceil(longest / 1.5), 2.0, float(most))); vec3 total = vec3(0.0); float n = 0.0;
        for (int i = 0; i < steps; i++) {
          // the nearest point that is at this pixel at moment s: from each guess, step to it
          float s = (float(i) + 0.5) / float(steps), nearest = 1e10; vec2 best = at0; bool found = false;
          for (int c = 0; c < guesses; c++) {
            vec2 q = at0 - mix(from[c], to[c], s); bool good = false;
            for (int j = 0; j < 3; j++) {
              if (any(lessThan(q, vec2(0.0))) || any(greaterThan(q, vec2(1.0)))) break;
              ends(q, a, b, dist); vec2 miss = when(a, b, s) - at0;
              if (length(miss / px) < 1.0) { good = true; break; }
              q -= miss;
            }
            if (good && dist < nearest) { nearest = dist; best = q; found = true; }
          }
          if (found) { total += texture2D(picture, best).rgb; n += 1.0; }     // (none: hidden, or outside the picture, then)
        }
        gl_FragColor = vec4((n > 0.0 ? total / n : here) * weight, weight);
      }`,
  });
  const finish = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, vertexShader: flat, uniforms: { sum: { value: sum.texture } },
    fragmentShader: "varying vec2 at0; uniform sampler2D sum; void main() { vec4 c = texture2D(sum, at0); gl_FragColor = vec4(c.rgb / c.a, 1.0); }" });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), quadScene = new THREE.Scene(), quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  quad.frustumCulled = false; quadScene.add(quad);

  /* ---- the movers: a stand-in for each of their meshes, which draws how far it goes ---- */
  const goMat = new THREE.ShaderMaterial({ side: THREE.DoubleSide, blending: THREE.NoBlending,
    uniforms: { pinned: { value: 0 }, from: { value: new THREE.Matrix4() }, to: { value: new THREE.Matrix4() } },
    vertexShader: `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      uniform mat4 from, to; varying vec3 go; varying float dist;
      void main() {
        vec4 p = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          p = instanceMatrix * p;
        #endif
        go = (to * p).xyz - (from * p).xyz;
        vec4 mvPosition = viewMatrix * modelMatrix * p; dist = -mvPosition.z; gl_Position = projectionMatrix * mvPosition;
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader: `
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform float pinned; varying vec3 go; varying float dist;
      void main() {
        #include <logdepthbuf_fragment>
        gl_FragColor = vec4(go, pinned > 0.5 ? -dist : dist);
      }` });
  const goScene = new THREE.Scene(), standIns = [], groups = [camera, ...movers];
  goScene.matrixWorldAutoUpdate = false;
  for (const g of groups) g.traverse((o) => {
    if (!o.isMesh || !o.geometry.attributes.position) return;
    const m = Array.isArray(o.material) ? o.material[0] : o.material;
    if (m.transparent || !m.depthWrite || !m.colorWrite) return;     // (not in the depth either: it blurs with what's behind it)
    const s = o.isInstancedMesh ? new THREE.InstancedMesh(o.geometry, goMat, o.count) : new THREE.Mesh(o.geometry, goMat);
    if (o.isInstancedMesh) { s.instanceMatrix = o.instanceMatrix; s.frustumCulled = false; }
    s.matrixAutoUpdate = s.matrixWorldAutoUpdate = false;
    const it = { mesh: s, of: o, pinned: g === camera ? 1 : 0, from: new THREE.Matrix4(), to: new THREE.Matrix4() };
    s.onBeforeRender = () => { goMat.uniforms.pinned.value = it.pinned; goMat.uniforms.from.value.copy(it.from); goMat.uniforms.to.value.copy(it.to); goMat.uniformsNeedUpdate = true; };
    goScene.add(s); standIns.push(it);
  });
  const shown = (o) => { for (; o; o = o.parent) if (!o.visible) return false; return true; };

  /* ---- a frame ---- */
  let mode = null, seen = null, used = null;                       // mode: "look" only notes where things are, "draw" draws into `shot`
  const intercept = (cam) => {
    if (!mode) return false;
    if (mode === "look") {
      cam.updateMatrixWorld(true);
      for (const g of groups) if (g.visible) g.updateMatrixWorld(true);
      const places = new Map();
      for (const it of standIns) if (shown(it.of)) places.set(it, it.of.matrixWorld.clone());
      seen = { cam: new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix, new THREE.Matrix4().copy(cam.matrixWorld).invert()), places };
    } else { renderer.setRenderTarget(shot); renderer.render(scene, cam); renderer.setRenderTarget(null); used = cam; }
    return true;
  };
  const clearColor = new THREE.Color(), view = new THREE.Matrix4();
  const empty = (target) => {
    renderer.getClearColor(clearColor); const alpha = renderer.getClearAlpha();
    renderer.setRenderTarget(target); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.setClearColor(clearColor, alpha);
  };
  const pass = (material, target) => {
    const auto = renderer.autoClear; quad.material = material; renderer.autoClear = false;
    renderer.setRenderTarget(target); renderer.render(quadScene, quadCam); renderer.setRenderTarget(null); renderer.autoClear = auto;
  };
  const accumulate = (ctx, drawAt, t, span, passes) => {
    const u = spread.uniforms, look = (s) => { mode = "look"; drawAt(t + (s - 0.5) * span); return seen; };
    try {
      empty(sum); u.weight.value = 1 / passes;
      let a = look(0);
      for (let k = 0; k < passes; k++) {
        const b = look((k + 1) / passes);
        mode = "draw"; drawAt(t + ((k + 0.5) / passes - 0.5) * span); mode = null;
        // everything in the camera's own space, worked out here in double precision: the scene's coordinates run to
        // kilometres, too coarse in the shader for a dashboard 80 cm away
        view.copy(used.matrixWorld).invert();
        for (const it of standIns) {
          const from = a.places.get(it), to = b.places.get(it), s = it.mesh;
          s.visible = !!(from && to) && shown(it.of);
          if (s.visible) { it.from.multiplyMatrices(view, from); it.to.multiplyMatrices(view, to); s.matrixWorld.copy(it.of.matrixWorld); }
        }
        empty(moved); renderer.render(goScene, used);
        u.far.value = used.far; u.unproject.value.copy(used.projectionMatrixInverse);
        u.camA.value.multiplyMatrices(a.cam, used.matrixWorld); u.camB.value.multiplyMatrices(b.cam, used.matrixWorld);
        pass(spread, sum); a = b;
      }
    } finally { mode = null; renderer.setRenderTarget(null); }
    pass(finish, null);
    ctx.globalAlpha = 1; ctx.drawImage(renderer.domElement, 0, 0);
  };
  return { intercept, accumulate };
}
