// Fetch the aerials used for this model: node refs/fetch-aerials.mjs (TLS is verified; NAIP is the fallback)
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const DIR = path.dirname(fileURLToPath(import.meta.url));
const SERVICES = [["cook2025", "https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer/exportImage"],
  ["naip", "https://imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPImagery/ImageServer/exportImage"]];
// UTM 16N boxes: the west and east halves, and the breach and climbing wall close up
const BOXES = { west: ["455120,4620930,455590,4621110", "1600,613"], east: ["455590,4620930,456060,4621110", "1600,613"], breach: ["455840,4620950,456020,4621085", "1600,1200"] };
for (const [name, [bbox, size]] of Object.entries(BOXES)) for (const [src, base] of SERVICES) {
  try {
    const r = await fetch(`${base}?bbox=${bbox}&bboxSR=26916&imageSR=26916&size=${size}&format=jpg&f=image`, { signal: AbortSignal.timeout(40000) });
    const buf = Buffer.from(await r.arrayBuffer());
    if (r.ok && buf[0] === 0xff) { fs.writeFileSync(`${DIR}/aerial-${src}-${name}.jpg`, buf); console.log("saved", src, name, buf.length); break; }
    console.log("no", src, name, r.status);
  } catch (e) { console.log("err", src, name, e.cause?.code || e.message); }
}
