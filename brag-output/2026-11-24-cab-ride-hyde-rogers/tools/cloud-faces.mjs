#!/usr/bin/env node
/*
 * Lay the film's clouds (assets/clouds.js) into a finished Blender 360's faces, so the platform view gets the same
 * clouds as the film without a new full render (Steven, 2026-12-13: clouds in all three 360 views).
 *
 *   blender -b -P tools/blender-pano.py -- <scene.glb> <scene.json> <mask-dir> --size 8192 --mask [--people ..]
 *   node tools/cloud-faces.mjs <faces-dir> <mask-dir> <scene.json> <out-dir>
 *   node tools/cubemap.mjs <pano-dir> ... --from-faces <out-dir> ...
 *
 * <faces-dir>: front.png ... bottom.png and faces.json from tools/blender-pano.py. <mask-dir>: the same faces rendered with
 * --mask (their alpha is 0 where the sky shows). <scene.json>: cubemap.mjs's sidecar (each face's direction and up, the
 * sun's direction), in three's axes, as assets/clouds.js takes them. Each pixel's ray is worked out from its face, and
 * where the mask shows sky and there's a cloud, the cloud goes over the sky: lit and shaded as in the film, and the far
 * ones fade toward the sky's own colour there (the faces' sky is Blender's, graded deeper than the film's). The bottom
 * face sees no sky and is copied as it is. Uses ffmpeg to read and write the PNGs.
 */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { cloudAt, CLOUD_LIT, CLOUD_SHADE } from "../assets/clouds.js";

const [facesDir, maskDir, sidecar, outDir] = process.argv.slice(2);
if (!outDir) { console.error("usage: node tools/cloud-faces.mjs <faces-dir> <mask-dir> <scene.json> <out-dir>"); process.exit(1); }
const meta = JSON.parse(fs.readFileSync(sidecar, "utf8"));
const sun = meta.sunDir, sl = Math.hypot(sun[0], sun[2]), tx = sun[0] / sl, tz = sun[2] / sl;
const rgb = (h) => [(h >> 16) & 255, (h >> 8) & 255, h & 255];
const LIT = rgb(CLOUD_LIT), SHADE = rgb(CLOUD_SHADE);
fs.mkdirSync(outDir, { recursive: true });

const size = (file) => {
  const r = spawnSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", file], { encoding: "utf8" });
  const [w, h] = r.stdout.trim().split(",").map(Number);
  if (!w || w !== h) throw new Error(`${file}: not a square image (${r.stdout.trim()})`);
  return w;
};
const read = (file) => {
  const r = spawnSync("ffmpeg", ["-v", "error", "-i", file, "-f", "rawvideo", "-pix_fmt", "rgba", "-"], { maxBuffer: 2 ** 31 });
  if (r.status !== 0) throw new Error(`${file}: ${r.stderr}`);
  return r.stdout;
};
const write = (file, buf, n) => {
  const r = spawnSync("ffmpeg", ["-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", `${n}x${n}`, "-i", "-", "-pix_fmt", "rgba", file], { input: buf, maxBuffer: 2 ** 20 });
  if (r.status !== 0) throw new Error(`${file}: ${r.stderr}`);
};

for (const [name, f] of Object.entries(meta.faces)) {
  const src = path.join(facesDir, name + ".png"), dst = path.join(outDir, name + ".png");
  const fwd = f.slice(0, 3), up = f.slice(3, 6);
  const right = [fwd[1] * up[2] - fwd[2] * up[1], fwd[2] * up[0] - fwd[0] * up[2], fwd[0] * up[1] - fwd[1] * up[0]];
  if (fwd[1] < -0.5) { fs.copyFileSync(src, dst); console.log(`${name}: copied (no sky)`); continue; }
  const t0 = Date.now(), n = size(src);
  if (size(path.join(maskDir, name + ".png")) !== n) throw new Error(`${name}: the mask isn't ${n} px`);
  const img = read(src), mask = read(path.join(maskDir, name + ".png"));
  let clouded = 0;
  for (let j = 0; j < n; j++) {
    const y = 1 - (2 * (j + 0.5)) / n;
    for (let i = 0; i < n; i++) {
      const k = (j * n + i) * 4, sky = 1 - mask[k + 3] / 255;
      if (sky <= 0) continue;
      const x = (2 * (i + 0.5)) / n - 1;
      const dx = fwd[0] + x * right[0] + y * up[0], dy = fwd[1] + x * right[1] + y * up[1], dz = fwd[2] + x * right[2] + y * up[2];
      const l = Math.hypot(dx, dy, dz), q = cloudAt(dx / l, dy / l, dz / l, tx, tz);
      if (!q) continue;
      const a = q.a * sky;
      for (let c = 0; c < 3; c++) {
        let v = LIT[c] + (SHADE[c] - LIT[c]) * q.dark;
        v += (img[k + c] - v) * q.far;
        img[k + c] = Math.round(img[k + c] + (v - img[k + c]) * a);
      }
      clouded++;
    }
  }
  write(dst, img, n);
  console.log(`${name}: ${(clouded / (n * n) * 100).toFixed(1)}% of the face clouded, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}
fs.copyFileSync(path.join(facesDir, "faces.json"), path.join(outDir, "faces.json"));
console.log("done:", outDir);
