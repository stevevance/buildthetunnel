// Settings for the models gallery (explore.buildthetunnelchicago.org/models/).

// Where the GLB files come from: R2 (bucket cabride-media, under models/), through the buildthetunnel-media Worker
// (media-worker/), as the cab ride page's video does. They're too big for git (about 90 MB together). Add ?local to the
// page's address to load the copies in glb/ instead (gitignored, never deployed): for testing.
export const MEDIA_BASE = "https://buildthetunnel-media.buildthetunnel.workers.dev/";

export function glbUrl(file) {
  return new URLSearchParams(location.search).has("local") ? `glb/${file}` : `${MEDIA_BASE}models/${file}`;
}

// <model-viewer>, loaded only when someone opens a model that has a GLB
export const MODEL_VIEWER = "https://cdn.jsdelivr.net/npm/@google/model-viewer@3.5.0/dist/model-viewer.min.js";

// GLBs up to this size load as soon as their card opens; bigger ones wait for a click
export const AUTOLOAD_BYTES = 3e6;
