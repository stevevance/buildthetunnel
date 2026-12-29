#!/usr/bin/env node
/*
 * Draw one of the film's model modules on its own (no film), from set viewpoints, as PNGs, and check it for defects.
 *
 *   node tools/model-views.mjs --model <slug> --check [--tier XS|S|M|L] [--devmap] [--expect w,d,h] [--glb] [--ref photo=<view>] [--out dir]
 *   node tools/model-views.mjs <out-dir> <module> <builder> [--centre NAME] [--opts JSON] <view> [<view> ...]
 *   node tools/model-views.mjs --self-test
 *
 *   --model   a model in model-library/<slug>/: finds its module, builder, centre and bbox by their names (or use --builder,
 *             --centre). Views may be given too (view=...); --out defaults to the model's stills/
 *   --check   run the checks below and draw one contact sheet, check-sheet.png: the only picture to look at
 *   --tier    also hold it to that tier's triangles and materials (MODELING.md)
 *   --devmap  for Chicago Cityscape's Development Map: its bbox and footprints exports are required
 *   --expect  its measured width (x), depth (z) and top (y) in metres; use "-" for one you don't know, e.g. 40,-,31.5
 *   --glb     export <slug>.glb and its <slug>.json sidecar into the model's folder, and load the GLB back
 *   --ref     a reference photo beside the model from a matching view, as ref-1.png, ref-2.png ... (repeatable)
 *   --opts    options for the builder, as JSON; --ground  the plain ground's height (default -0.05)
 *   --map-light  draw the views you name in the Development Map's light and matte materials
 *   --json    print the result as JSON
 *   view      name=cx,cy,cz@lx,ly,lz[@fov]   camera at (cx, cy, cz) looking at (lx, ly, lz), local metres (x east,
 *             y up, z south); or name=frame:dx,dy,dz   from that direction, framed on the model's bounding box
 *             (--ref takes the part after "name="); or film:<seconds>   from the film's own camera then, to the half second.
 *             With --check, the film views join the contact sheet. Only this model is drawn, without neighbours, haze or
 *             blur, so look at one real frame (tools/stills.mjs) at the end. A model with no centre is taken to be built
 *             round the film's origin
 *
 *   node tools/model-views.mjs previews/soldier-field assets/soldier-field.js buildSoldierField --centre SOLDIER_FIELD_CENTRE \
 *     se=frame:1,0.6,1 west=-400,60,0@0,25,0
 *
 * FAILS: it doesn't build or draws nothing; it's over its tier; surfaces flicker (z-fighting) over 0.25 m² or more that shows from outside; its code
 * reaches the network or the page, or imports from outside the library; a required export is missing; the GLB loads back
 * with other counts. WARNINGS: smaller flicker; more than 5% off --expect; pieces nothing holds up; it reaches past its bbox;
 * Math.random; stair-stepped ground edges. A warning may be right: say why in the report.
 *
 * Exits 0 when nothing failed, 1 when a check failed, 2 when it couldn't run. Runs on the Mac and the models droplet; CHROME
 * and CHROME_ARGS as for tools/scene-lint.mjs. Lights and sky match tools/export-models.html, on a plain ground; the
 * contact sheet's last view has the Development Map's own light.
 */
import crypto from "node:crypto";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const EXTRA_ARGS = (process.env.CHROME_ARGS || "").split(" ").filter(Boolean);
const TIERS = { XS: [5000, 10], S: [15000, 15], M: [60000, 40], L: [150000, 60] };   // triangles, materials (MODELING.md)
const die = (m) => { console.error(m); process.exit(2); };

/* ---- the command line ---- */
const args = process.argv.slice(2);
const take = (flag) => { const i = args.indexOf(flag); if (i < 0) return null; const v = args[i + 1]; if (v === undefined) die(`${flag} needs a value`); args.splice(i, 2); return v; };
const has = (flag) => { const i = args.indexOf(flag); if (i < 0) return false; args.splice(i, 1); return true; };
const slug = take("--model"), check = has("--check"), selfTest = has("--self-test"), wantGlb = has("--glb"), devmap = has("--devmap"), asJson = has("--json"), mapLight = has("--map-light");
const tier = take("--tier")?.toUpperCase(), expect = take("--expect"), refs = []; for (let r; (r = take("--ref"));) refs.push(r);
let centre = take("--centre"), fn = take("--builder"), outDir = take("--out"), module = null;
const opts = JSON.parse(take("--opts") || "{}"), groundY = +(take("--ground") ?? -0.05);
if (tier && !TIERS[tier]) die(`--tier must be one of ${Object.keys(TIERS).join(", ")}`);
if (mapLight && check) die("--map-light is for named views: run it without --check");
if (slug && !/^[a-z0-9][a-z0-9-]*$/.test(slug)) die("--model takes a slug");
const lib = slug && path.join(ROOT, "model-library", slug);
if (slug) {
  module = `model-library/${slug}/${slug}.js`; outDir ||= path.join(lib, "stills");
  if (!fs.existsSync(path.join(ROOT, module))) die(`no ${module}`);
} else if (!selfTest) { let f; [outDir, module, f] = args.splice(0, 3); fn ||= f; }
const views = args.map((v) => (/^film:/.test(v) ? `film-${v.slice(5)}=${v}` : v));
if (views.some((v) => v.startsWith("--"))) die(`unknown option ${views.find((v) => v.startsWith("--"))}`);
if (!selfTest && (!module || (!slug && !fn) || !(views.length || check || wantGlb || refs.length)))
  die("usage: node tools/model-views.mjs --model <slug> --check [options], or <out-dir> <module> <builder> [--centre NAME] [--opts JSON] <view> ...");
// The film's camera at that second (tools/stills.mjs saves them)
let cameras = null;
const filmView = (t) => {
  if (!cameras) {
    try { cameras = JSON.parse(fs.readFileSync(path.join(ROOT, "tools/.cache/film-cameras.json"), "utf8")); } catch { die("the film's cameras aren't saved yet: run node tools/stills.mjs --cameras"); }
    const now = crypto.createHash("sha256").update(fs.readFileSync(path.join(ROOT, "assets/cab-ride.js"))).digest("hex").slice(0, 16);
    if (now !== cameras.film) console.error("note: assets/cab-ride.js has changed since the film's cameras were saved; if the route or timing changed, run node tools/stills.mjs --cameras");
  }
  const at = cameras.at[Math.round(+t * 2) / 2]; if (!at) die(`no film camera at ${t} s`);
  return { film: at, origin: cameras.origin };
};
const parseView = (s) => {
  if (s.startsWith("film:")) return filmView(s.slice(5));
  if (s.startsWith("frame:")) return { frame: s.slice(6).split(",").map(Number) };
  const [c, l, fov] = s.split("@"); if (!l) die(`not a view: ${s}`);
  return { cam: c.split(",").map(Number), look: l.split(",").map(Number), fov: fov ? +fov : undefined };
};

/* ---- the code itself, read without running it ---- */
// The source with its comments blanked out, so a URL or "no Math.random" in a comment isn't taken for code
const uncomment = (s) => s.replace(/("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|\/\/[^\n]*|\/\*[\s\S]*?\*\//g, (m, str) => str ?? m.replace(/[^\n]/g, " "));
const scan = (files) => {
  const bad = [], warn = [];
  for (const [name, src] of files) uncomment(src).split("\n").forEach((line, i) => {
    const at = `${name}:${i + 1}`, l = line.replace(/document\.createElement\(\s*["']canvas["']\s*\)/g, "");   // (textures are painted on canvases)
    const m = l.match(/\bfetch\(|\bimport\(|XMLHttpRequest|\beval\(|\bFunction\(|https?:\/\/|\bdocument\.|\bwindow\.|localStorage|WebSocket|\bnavigator\./);
    if (m) bad.push(`${at} uses ${m[0]}`);
    const from = l.match(/^\s*import\s*["']([^"']+)["']|^\s*(?:import|export)\b[^"'()]*\bfrom\s*["']([^"']+)["']/)?.slice(1).find(Boolean);
    if (from && !/^\.\/(parts\/)?[\w-]+\.js$|^\.\.\/([\w-]+\/)?[\w-]+\.js$/.test(from)) bad.push(`${at} imports ${from}`);
    if (/Math\.random/.test(l)) warn.push(`${at} uses Math.random: derive variation from a seed`);
  });
  return { bad, warn };
};
const sources = () => {
  const files = [module]; const dir = path.dirname(path.join(ROOT, module));
  if (slug) for (const d of ["", "parts"]) { const p = path.join(dir, d); if (fs.existsSync(p)) for (const f of fs.readdirSync(p)) if (f.endsWith(".js")) files.push(path.join(path.dirname(module), d, f)); }
  return [...new Set(files.map((f) => path.normalize(f)))].map((f) => [path.relative(path.dirname(module), f), fs.readFileSync(path.join(ROOT, f), "utf8")]);
};

/* ---- the page ---- */
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg" };
const server = http.createServer((req, res) => {
  if (req.url === "/favicon.ico") { res.statusCode = 204; return res.end(); }      // (or Chrome logs a 404, which reads as a page error)
  const file = path.join(ROOT, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.statusCode = 404; return res.end(); }
  res.setHeader("Content-Type", TYPES[path.extname(file)] || "application/octet-stream");
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, protocolTimeout: 0, args: ["--ignore-gpu-blocklist", "--use-angle=metal", ...EXTRA_ARGS] });
let errors = [];
const open = async () => {
  const page = await browser.newPage(); errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await page.goto(`http://127.0.0.1:${server.address().port}/tools/model-views.html`, { waitUntil: "load" });
  await page.waitForFunction(() => window.ready, { timeout: 120000 });
  return page;
};
const save = (file, url) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, Buffer.from(url.split(",")[1], "base64")); if (!asJson) console.log(file); };

/* ---- the checks ---- */
const BUILDER = /^build[A-Z]/, plain = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const runCheck = async (page, { url, files, tier, devmap, expect, name }) => {
  const fails = [], warns = [], info = {};
  const { bad, warn } = scan(files); bad.forEach((b) => fails.push(`code: ${b}`)); warns.push(...warn);
  let ex;
  try { ex = await page.evaluate((m) => window.exportsOf(m), url); } catch (e) { fails.push(`doesn't load: ${e.message.split("\n")[0]}`); return { fails, warns, info }; }
  const names = Object.keys(ex), builders = names.filter((n) => BUILDER.test(n) && ex[n] === "function"), centres = names.filter((n) => /_CENT(RE|ER)$/.test(n));
  const builder = fn || builders.find((b) => plain(b) === "build" + plain(name || "")) || builders[0], centreName = centre || centres[0] || null;
  const bbox = names.find((n) => /_BBOX$/.test(n)) || null, prints = names.find((n) => /footprints$/i.test(n) && ex[n] === "function");
  if (!builder) { fails.push("no build* export"); return { fails, warns, info }; }
  if (devmap) { if (!centreName) fails.push("no *_CENTRE export"); if (!bbox) fails.push("no *_BBOX export"); if (!prints) fails.push("no *BuildingFootprints export"); }
  Object.assign(info, { builder, centre: centreName });
  let b, r;
  try { b = await page.evaluate((...a) => window.build(...a), url, builder, centreName, opts, groundY); }
  catch (e) { fails.push(`doesn't build: ${e.message.split("\n")[0]}`); return { fails, warns, info }; }
  try { r = await page.evaluate((o) => window.inspect(o), { bbox }); }
  catch (e) { fails.push(`the check itself broke: ${e.message.split("\n")[0]}`); return { fails, warns, info }; }
  Object.assign(info, { ...r.counts, buildMs: b.ms, size: r.size, top: r.top, pieces: r.pieces });
  if (!r.counts.triangles || !r.size) { fails.push("it builds, but draws nothing"); return { fails, warns, info }; }
  if (r.flicker.error) warns.push(`flicker not checked: ${r.flicker.error}`);
  else if (!r.flicker.triangles) fails.push("the flicker check saw no triangles, so it checked nothing");
  if (tier) {
    const [t, m] = TIERS[tier];
    if (r.counts.triangles > t) fails.push(`${r.counts.triangles.toLocaleString("en-US")} triangles, over tier ${tier}'s ${t.toLocaleString("en-US")}`);
    if (r.counts.materials > m) fails.push(`${r.counts.materials} materials, over tier ${tier}'s ${m}`);
  }
  // Flicker over a quarter of a square metre or more fails; a smaller spot is a warning
  const say = (f) => `flicker: "${f.a}" and "${f.b}" share a plane near ${f.at.x}, ${f.at.y}, ${f.at.z}; about ${f.area} m² of it shows from outside (looking from ${f.eye.join(",")}, ${f.width} m wide). Move one 2 cm, or cut it away`;
  for (const [list, to] of [[r.flicker.seen.filter((f) => f.area >= 0.25), fails], [r.flicker.seen.filter((f) => f.area < 0.25), warns]]) {
    list.slice(0, 8).forEach((f) => to.push(say(f)));
    if (list.length > 8) to.push(`flicker: ${list.length - 8} more pairs`);
  }
  if (expect) expect.split(",").forEach((v, i) => {
    const want = parseFloat(v), got = [r.size[0], r.size[2], r.top][i]; if (!want) return;
    if (Math.abs(got - want) / want > 0.05) warns.push(`${["width", "depth", "top"][i]} is ${got} m; expected ${want} m`);
  });
  if (r.floating.n) warns.push(`${r.floating.n} piece(s) with nothing holding them up, the lowest at ${r.floating.first.map((f) => `x ${f[0]}, y ${f[1]}, z ${f[2]}`).join("; ")}`);
  if (r.outside > 5) warns.push(`reaches ${r.outside} m past its bbox`);
  if (r.stairs.runs >= 12) warns.push(`stair-stepped ground edges (${r.stairs.runs} steps, first near x ${r.stairs.at[0]}, z ${r.stairs.at[1]}): draw a smooth outline`);
  errors.forEach((e) => fails.push(`page error: ${e.split("\n")[0]}`));
  return { fails, warns, info };
};
const report = (name, { fails, warns, info }) => {
  if (asJson) return console.log(JSON.stringify({ model: name, ok: !fails.length, fails, warns, info }));
  console.log(`${fails.length ? "FAIL" : "PASS"}  ${name}  ${info.triangles ? `${info.triangles.toLocaleString("en-US")} triangles, ${info.materials} materials, ${info.instances} instances, ${info.size?.join(" x ")} m, built in ${info.buildMs} ms` : ""}`);
  fails.forEach((f) => console.log(`  FAIL  ${f}`)); warns.forEach((w) => console.log(`  warn  ${w}`));
};

/*
 * Small models with one defect each, and a sound one: the checks must catch every defect and pass the sound one. Run it after
 * changing a check.
 */
const FIXTURES = (() => {
  const box = (w, h, d, x, y, z, color = "0x888888") => `{ const m = new THREE.Mesh(new THREE.BoxGeometry(${w}, ${h}, ${d}), new THREE.MeshStandardMaterial({ color: ${color} })); m.position.set(${x}, ${y}, ${z}); g.add(m); }`;
  const mod = (body, top = "") => `${top}\nexport const T_CENTRE = [-87.6, 41.9];\nexport const T_BBOX = [-87.601, 41.899, -87.599, 41.901];\nexport function tBuildingFootprints() { return []; }\nexport function buildT({ THREE }) { const g = new THREE.Group(); ${body} return g; }`;
  const house = box(20, 10, 12, 0, 5, 0) + box(6, 3, 6, 0, 11.5, 0, "0x445566");
  // a flat surface of 1 m cells along a diagonal, as if painted on a grid
  const cells = `const p = []; for (let i = 0; i < 30; i++) for (let j = 0; j <= i; j++) p.push(i,.1,j, i,.1,j+1, i+1,.1,j+1, i,.1,j, i+1,.1,j+1, i+1,.1,j); const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); q.computeVertexNormals(); g.add(new THREE.Mesh(q, new THREE.MeshStandardMaterial({ color: 0x55aa55 })));`;
  return [
    ["sound", mod(house, "// see https://example.com, no Math.random"), { devmap: true, expect: "20,12,13" }, null],
    ["empty", mod(""), {}, /draws nothing/],
    ["throws", mod("throw new Error('no');"), {}, /doesn't build/],
    ["flicker", mod(house + box(5, 0.2, 5, 6.5, 9.901, 0, "0xff2222")), {}, /flicker: /],
    ["flicker hidden inside", mod(house + box(5, 3, 5, 6.5, 4, 0, "0xff2222") + box(5, 3, 5, 6.5, 4, 0, "0x2222ff")), {}, null],
    ["floating", mod(house + box(2, 2, 2, 0, 20, 0)), {}, /nothing holding/],
    ["over its tier", mod(`g.add(new THREE.Mesh(new THREE.SphereGeometry(5, 128, 128), new THREE.MeshStandardMaterial()));`), { tier: "XS" }, /over tier XS/],
    ["outside import", mod(house, "import x from 'three';"), {}, /imports three/],
    ["network", mod(house, "const u = 'https://example.com'; export const load = () => fetch(u);"), {}, /uses (fetch|https)/],
    ["wrong size", mod(house), { expect: "20,12,40" }, /top is 13 m/],
    ["past its bbox", mod(house + box(2, 2, 2, 300, 1, 0)), {}, /past its bbox/],
    ["stair-stepped", mod(house + cells), {}, /stair-stepped/],
    ["no footprints", mod(house).replace("tBuildingFootprints", "other"), { devmap: true }, /BuildingFootprints/],
  ];
})();

let code = 0;
try {
  if (selfTest) {
    for (const [name, src, o, want] of FIXTURES) {
      const page = await open(), r = await runCheck(page, { url: "data:text/javascript," + encodeURIComponent(src), files: [["fixture.js", src]], name: "t", ...o });
      const said = [...r.fails, ...r.warns], ok = want ? said.some((s) => want.test(s)) : !said.length;
      if (!ok) code = 1; console.log(`${ok ? "ok  " : "MISS"}  ${name}: ${said.join(" | ") || "nothing found"}`); await page.close();
    }
  } else {
    const page = await open();
    if (check || slug) {
      const r = await runCheck(page, { url: module, files: sources(), tier, devmap, expect, name: slug });
      if (wantGlb && r.info.triangles) {
        const x = await page.evaluate(() => window.glb());
        const base = path.join(slug ? lib : outDir, slug || path.basename(module, ".js")), bytes = Buffer.from(x.glb, "base64");
        fs.writeFileSync(`${base}.glb`, bytes);
        let old = {}; try { old = JSON.parse(fs.readFileSync(`${base}.json`, "utf8")); } catch { /* a new model */ }   // (keep what was written by hand: the ground, notes)
        const side = { ...old, model: slug || path.basename(module, ".js"), module, builder: r.info.builder, options: opts, origin: x.centre ?? old.origin, axes: "x east, y up, z south; metres round origin", counts: x.counts, loadedBack: x.loadedBack, size: r.info.size, bytes: bytes.length };
        fs.writeFileSync(`${base}.json`, JSON.stringify(side, null, 2) + "\n");
        if (x.counts.triangles !== x.loadedBack.triangles) r.fails.push(`the GLB loads back with ${x.loadedBack.triangles} triangles, not ${x.counts.triangles}`);
        if (side.groundElevationNAVD88_m == null) r.warns.push(`${path.basename(base)}.json has no groundElevationNAVD88_m: add it`);
        if (slug) {   // its sources and dates (MODELING.md, "Sources")
          let md = ""; try { md = fs.readFileSync(`${base}.md`, "utf8"); } catch { /* none yet */ }
          if (!/^#+ Sources/m.test(md)) r.warns.push(`${slug}.md has no Sources section: add it`);
          if (!/^Open sources only: (yes|no)/m.test(md)) r.warns.push(`${slug}.md doesn't say "Open sources only: yes" or "no"`);
          if (!/^Made: 20\d\d-\d\d-\d\d\. Last changed: 20\d\d-\d\d-\d\d\./m.test(md)) r.warns.push(`${slug}.md has no dates: "Made: YYYY-MM-DD. Last changed: YYYY-MM-DD."`);
        }
        if (!asJson) console.log(`${base}.glb (${(bytes.length / 1e6).toFixed(1)} MB)`);
      }
      if (r.info.triangles) {
        for (const [i, ref] of refs.entries()) {
          const k = ref.lastIndexOf("="), file = ref.slice(0, k); if (k < 0 || !fs.existsSync(file)) die(`--ref needs photo=<view>: ${ref}`);
          const url = `data:${TYPES[path.extname(file).toLowerCase()] || "image/jpeg"};base64,${fs.readFileSync(file).toString("base64")}`;
          save(path.join(outDir, `ref-${i + 1}.png`), await page.evaluate((u, v) => window.compare(u, v), url, parseView(ref.slice(k + 1))));
        }
        if (mapLight && !check) await page.evaluate(() => window.mapLook());      // (the contact sheet does this itself, last)
        const onFilm = [];
        for (const s of views) {
          const k = s.indexOf("="), v = parseView(s.slice(k + 1)); save(path.join(outDir, `${s.slice(0, k)}.png`), await page.evaluate((v) => window.view(v), v));
          if (v.film) { onFilm.push({ ...v, name: s.slice(k + 1) + " s" }); if (!(await page.evaluate((v) => window.inView(v), v))) r.warns.push(`${s.slice(k + 1)} s: the model is outside the film's picture then`); }
        }
        if (check && !asJson) save(path.join(outDir, "check-sheet.png"), await page.evaluate((v) => window.sheet(v), [
          { name: "from the south-east", frame: [1, 0.6, 1], far: 0.9 }, { name: "from the north-west", frame: [-1, 0.6, -1], far: 0.9 },
          { name: "street level, from the south", street: [0, 1] }, { name: "street level, from the west", street: [-1, 0] },
          { name: "from above", frame: [0.001, 1, 0.001], far: 1.3 }, ...onFilm, { name: "as the Development Map lights it", frame: [-0.7, 0.8, 1], far: 0.9, map: true }]));
      }
      report(slug || module, r); if (r.fails.length) code = 1;
    } else {
      const box = await page.evaluate((...a) => window.build(...a), module, fn, centre, opts, groundY);
      console.log("bounding box", JSON.stringify(box));
      for (const s of views) { const k = s.indexOf("="); save(path.join(outDir, `${s.slice(0, k)}.png`), await page.evaluate((v) => window.view(v), parseView(s.slice(k + 1)))); }
      if (errors.length) { errors.forEach((e) => console.error("page error:", e)); code = 1; }
    }
  }
} catch (e) { console.error(e.message); code = 2; }
await browser.close(); server.close();
process.exit(code);
