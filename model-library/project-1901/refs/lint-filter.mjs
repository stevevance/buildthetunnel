// Read scene-lint's --json output (file argument) and list project-1901's issues, leaving out the pairs of an object
// with itself (the film adds this model already, cab-ride.js, and ?devmap-models adds it again: each part then lies on
// its own copy).   node model-library/project-1901/refs/lint-filter.mjs lint.json
import fs from "node:fs";
const raw = fs.readFileSync(process.argv[2], "utf8");
const data = JSON.parse(raw.slice(raw.indexOf("[") < raw.indexOf("{") && raw.indexOf("[") >= 0 ? raw.indexOf("[") : raw.indexOf("{")));
const issues = Array.isArray(data) ? data : data.issues || Object.values(data).find(Array.isArray) || [];
const names = (o) => JSON.stringify(o).match(/"name":"[^"]*"/g)?.map((s) => s.slice(8, -1)) || [];
let self = 0, kept = 0;
const byType = {};
for (const i of issues) {
  const s = JSON.stringify(i);
  if (!/project-1901/.test(s)) continue;
  const n = names(i).filter((x) => x !== "project-1901");
  if (n.length >= 2 && new Set(n).size === 1) { self++; continue; }
  kept++; byType[i.type || i.kind || "?"] = (byType[i.type || i.kind || "?"] || 0) + 1;
  console.log(s.slice(0, 400));
}
console.log(`project-1901: ${kept} issues, ${self} self-pairs left out (the duplicate load); by type`, JSON.stringify(byType), "; all issues:", issues.length);
