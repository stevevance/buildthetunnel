// Damen Green Line v2: export the GLB with tools/export-models.html in the droplet's Chrome, write its sidecar, and
// read the GLB back for its counts. Run from the project root: node model-library/damen-green-line/refs/export-v2.mjs
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import puppeteer from "puppeteer-core";

const ROOT = process.cwd(), OUT = path.join(ROOT, "previews/damen-green-line"), NAME = "damen-green-line-v2";
fs.mkdirSync(OUT, { recursive: true });
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript" };
const server = http.createServer((req, res) => {
  const file = path.join(ROOT, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.statusCode = 404; return res.end(); }
  res.setHeader("Content-Type", TYPES[path.extname(file)] || "application/octet-stream");
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: true, protocolTimeout: 0,
  args: ["--ignore-gpu-blocklist", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox"] });
const page = await browser.newPage();
page.on("pageerror", (e) => console.error("page error:", e.message));
await page.goto(`http://127.0.0.1:${server.address().port}/tools/export-models.html`, { waitUntil: "load" });
await page.waitForFunction(() => window.ready, { timeout: 120000 });
const { glb } = await page.evaluate(() => window.exportModel("damen-green-line"));
await browser.close();
server.close();
const buf = Buffer.from(glb, "base64");
fs.writeFileSync(path.join(OUT, `${NAME}.glb`), buf);

// read it back: the JSON chunk's meshes, materials and triangles
const json = JSON.parse(buf.subarray(20, 20 + buf.readUInt32LE(12)).toString());
let tris = 0;
for (const node of json.nodes || []) {
  if (node.mesh === undefined) continue;
  const inst = node.extensions?.EXT_mesh_gpu_instancing ? json.accessors[Object.values(node.extensions.EXT_mesh_gpu_instancing.attributes)[0]].count : 1;
  for (const p of json.meshes[node.mesh].primitives) tris += inst * (p.indices !== undefined ? json.accessors[p.indices].count : json.accessors[p.attributes.POSITION].count) / 3;
}
const counts = { triangles: tris, materials: (json.materials || []).length, meshes: (json.meshes || []).length, bytes: buf.length };
fs.writeFileSync(path.join(OUT, `${NAME}.json`), JSON.stringify({
  name: NAME, module: "model-library/damen-green-line/damen-green-line.js", builder: "buildDamenGreenLine", origin: [-87.677146, 41.884973],
  groundNAVD88m: 181.6, axes: "metres; x east, y up, z south (glTF: +y up)", counts,
  heights: "v2 2026-12-08: rail 6.45 m and Damen Ave girders 7.3 m from the 2022 LiDAR; station parts stacked on the rail (assumed)",
}, null, 2));
console.log(NAME, JSON.stringify(counts));
