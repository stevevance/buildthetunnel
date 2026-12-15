import path from "node:path"; import { fileURLToPath, pathToFileURL } from "node:url";
const HERE = path.dirname(fileURLToPath(import.meta.url)), A = (f) => pathToFileURL(path.join(HERE, "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets", f)).href, O = [-87.620063, 41.863968];
const show = async (n, f, fn, keep) => { const m = await import(A(f)); m[fn](O).forEach((r, i) => { const p = []; for (let k = 0; k < r.length; k += 2) p.push([+r[k].toFixed(1), +r[k + 1].toFixed(1)]); if (p.some(keep)) console.log(n, i, JSON.stringify(p.length > 26 ? p.filter(keep) : p)); }); };
await show("RC", "roosevelt-collection.js", "rooseveltCollectionSite", (p) => p[0] > -1010);
await show("TG", "target-clark.js", "targetClarkSite", () => true);
await show("FS", "fire-stadium-78.js", "fireStadium78Site", (p) => p[0] > -935);
await show("RB", "roosevelt-road-bridge.js", "rooseveltRoadBridgeSite", (p) => p[0] > -1000 && p[0] < -850 && Math.abs(p[1] + 377) < 60);
