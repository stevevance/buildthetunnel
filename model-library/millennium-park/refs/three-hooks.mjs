// Node module hook: resolves the bare specifier "three" to the project's vendored assets/vendor/three.module.js
// (the droplet has no three package or Chrome). Registered by export-glb.mjs.
export async function resolve(spec, ctx, next) {
  if (spec === "three") return { url: new URL("../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/three.module.js", import.meta.url).href, shortCircuit: true };
  return next(spec, ctx);
}
