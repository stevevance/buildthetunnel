// Node module hook: resolves the bare specifier "three" to the project's vendored assets/vendor/three.module.js
// (the droplet has no three package or Chrome). Registered by export-glb.mjs.
export async function resolve(spec, ctx, next) {
  if (spec === "three") return { url: new URL("../../assets/vendor/three.module.js", import.meta.url).href, shortCircuit: true };
  return next(spec, ctx);
}
