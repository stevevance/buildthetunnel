/*
 * Draw The Hatchery and hub32-kedzie together on a local copy of the Development Map, without touching its model list:
 *   node model-library/the-hatchery/refs/map-test.mjs <map-repo-folder> <out-folder>     (from the film's folder)
 */
import { createRequire } from "node:module"; import fs from "node:fs"; import path from "node:path";
const [repo, out] = process.argv.slice(2);
const puppeteer = createRequire(process.cwd() + "/x.js")("puppeteer-core");
const b = await puppeteer.launch({ executablePath: process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, args: ["--use-angle=metal", "--window-size=1400,900"], defaultViewport: { width: 1400, height: 900 } });
const p = await b.newPage(), errs = [], served = new Set();
p.on("pageerror", (e) => errs.push(e.message)); p.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
const entry = `{ id: "the-hatchery", name: "The Hatchery", area: "West", status: "existing", view: {center: [-87.7055, 41.88395], zoom: 18.1, bearing: 55, pitch: 55}, lngLat: [-87.70521, 41.88397], bbox: [-87.70612, 41.88364, -87.70389, 41.88426], module: "/js/models/the-hatchery.js?v=test", builder: "buildTheHatchery", replaces: "theHatcherySite" },\n`;
await p.setRequestInterception(true);
p.on("request", (r) => {
  const u = new URL(r.url()), js = (body) => { served.add(u.pathname); return r.respond({ contentType: "text/javascript", headers: { "access-control-allow-origin": "*" }, body }); };
  if (/google-analytics|googletagmanager|hubspot|hs-|facebook|linkedin|clarity/.test(u.href)) return r.abort();
  if (/js\/devmap-models(\.min|-src)?\.js$/.test(u.pathname)) { const s = fs.readFileSync(path.join(repo, "js/devmap-models-src.js"), "utf8"), i = s.lastIndexOf("{", s.indexOf('id: "hub32-kedzie"')); return js(s.slice(0, i) + entry + s.slice(i)); }
  if (/js\/models\/(the-hatchery|hub32-kedzie)\.js$/.test(u.pathname)) return js(fs.readFileSync(path.join(repo, u.pathname.slice(u.pathname.indexOf("js/models")))));
  r.continue();
});
await p.goto("http://localhost:8887/maps/development.php", { waitUntil: "domcontentloaded", timeout: 60000 });
await p.waitForFunction(() => typeof _mlModels !== "undefined" && Object.keys(_mlModels).some((s) => mlMap[s] && mlMap[s].getLayer("ml-models")), { timeout: 90000, polling: 500 });
errs.length = 0;
const views = {
  "map-1-above": { center: [-87.7055, 41.88398], zoom: 18.1, bearing: 12, pitch: 42 },
  "map-2-kedzie": { center: [-87.70575, 41.88385], zoom: 19.5, bearing: 62, pitch: 74 },
  "map-3-northeast": { center: [-87.7051, 41.88402], zoom: 18.35, bearing: 222, pitch: 60 },
  "map-4-seam": { center: [-87.70597, 41.88385], zoom: 20.1, bearing: 0, pitch: 15 },
};
for (const [n, v] of Object.entries(views)) {
  await p.evaluate((v) => mlMap[Object.keys(_mlModels)[0]].jumpTo(v), v);
  await p.waitForFunction(() => ["the-hatchery", "hub32-kedzie"].every((id) => Object.values(_mlModels)[0].loaded.some((e) => e.id === id)), { timeout: 60000 });
  await new Promise((r) => setTimeout(r, n.includes("-1-") ? 12000 : 7000));
  await p.screenshot({ path: path.join(out, n + ".png") });
}
console.log("served:", [...served].join(" "), "\nerrors:", errs.slice(0, 8)); await b.close();
