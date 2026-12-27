/* What each building's walls look like, guessed from its size, height and OpenStreetMap's tags: { w: wall color, f: stories, shop, shed, frame
   (clapboard), gable, yr }. The campus is plain volumes for now, in limestone and pale brick. */
const h = (n) => { const x = Math.sin(n * 12.9898 + 4.1) * 43758.5453; return x - Math.floor(x); }, of = (l, k) => l[Math.floor(k * l.length)];
export function recorded(b) {
  const k = h(b.id % 9973), f = Math.max(1, Math.round((b.h - 0.8) / 3.4));
  if (b.u) return { w: of([0xcfc6b2, 0xc4baa4, 0xd6d0c2, 0xb9a992, 0xc9c5bb], k), f: Math.max(1, Math.round(b.h / 3.9)), shop: 0, yr: 1960 };
  if (b.a < 70) return { w: of([0xc9c4b8, 0xa89f90, 0xb9b2a6], k), f: 1, shed: true, shop: 0, yr: 1950, gable: k > 0.5 };
  if (b.a < 260 && b.h < 11.5) return k < 0.62 ? { w: of([0xe2ded2, 0xc7cbc4, 0xb7c0c4, 0xd6cba8, 0x9fa99a, 0xc2b59b], h(k * 99)), f: Math.min(f, 2), frame: true, gable: true, shop: 0, yr: 1910 } : { w: of([0x8e4a38, 0x9a5a42, 0xa8794f, 0xb08d63], h(k * 77)), f: Math.min(f, 3), gable: k > 0.8, shop: 0, yr: 1925 };
  if (b.h > 30) return { w: of([0xb9b3a8, 0xa9896c, 0xc8c3b8, 0x9c6b52, 0xaeb4b8], k), f, shop: 1, yr: 1990 };
  const shop = /retail|commercial|office/.test(b.k) || (b.d < 90 && k > 0.45) ? 1 : 0;
  return { w: of([0x8a4635, 0x9c5e45, 0xb0845a, 0xa77c58, 0xc0ab86, 0x7d4436], k), f, shop, yr: 1925 };
}
