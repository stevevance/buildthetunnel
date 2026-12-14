/*
 * Fair-weather clouds (Steven, 2026-12-13: "That looks really nice"; still, scattered, on by default).
 *
 * One function, used by both pictures so they show the same clouds in the same places:
 *  - the film's sky dome (assets/cab-ride.js, CLOUDS), painted once into the dome's picture;
 *  - the Blender platform 360's faces (tools/cloud-faces.mjs), laid in where its sky mask shows sky.
 *
 * A ray from the camera in direction (dx, dy, dz) (three's axes: y up) is followed up to a flat cloud deck CLOUD_H metres
 * above the camera; the clouds there are a seeded value noise (the same every run), so they shrink and crowd toward the
 * horizon as real ones do. The clouds are relative to the camera (the dome follows it), as far away as the sky.
 * Returns null where there's no cloud, or { a, dark, far }: a its coverage (0..1), dark how much it's in shade (0..1:
 * thick middles, and the side away from the sun), far how much it fades into the haze (0..1).
 * (tx, tz): the sun's direction on the ground, a unit vector.
 */
export const CLOUD_H = 1600, COVER = 0.6;
// the clouds' colours (linear): lit and in shade
export const CLOUD_LIT = 0xf4f6f9, CLOUD_SHADE = 0x9aa6b4;

const smooth = (x) => { x = Math.min(Math.max(x, 0), 1); return x * x * (3 - 2 * x); };
const hash = (x, y) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const vnoise = (x, y) => {
  const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  const a = hash(ix, iy), b = hash(ix + 1, iy), c = hash(ix, iy + 1), d = hash(ix + 1, iy + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
const fbm = (x, y) => { let s = 0, amp = 0.5; for (let o = 0; o < 6; o++) { s += amp * vnoise(x, y); const nx = 1.6 * x - 1.2 * y + 31.7, ny = 1.2 * x + 1.6 * y - 17.3; x = nx; y = ny; amp *= 0.5; } return s / 0.984; };
// (a slow warp, so the clouds come in loose groups, and a broad swell under them)
const density = (x, z) => { const w = fbm(x / 9000 + 5.2, z / 9000 - 1.3); return fbm(x / 1500 + w * 1.2, z / 1500 - w * 1.2) * 0.8 + vnoise(x / 4200 - 9.1, z / 4200 + 3.3) * 0.25; };

export function cloudAt(dx, dy, dz, tx, tz) {
  if (dy <= 0.015) return null;
  const k = CLOUD_H / dy, x = dx * k, z = dz * k;
  const d = density(x, z), a = smooth((d - COVER) / 0.07) * (1 - smooth((k - 14000) / 26000));
  if (a <= 0.002) return null;
  const dark = Math.min(1, Math.max(0, (density(x + tx * 220, z + tz * 220) - d) * 4 + smooth((d - COVER - 0.06) / 0.15) * 0.35));
  return { a, dark, far: smooth((k - 6000) / 30000) * 0.7 };
}
