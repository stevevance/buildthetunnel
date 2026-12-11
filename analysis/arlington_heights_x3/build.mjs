#!/usr/bin/env node
/*
 * Build the "Arlington Heights to the Sears Tower" artifact page: inline the
 * map layers (data.js) into template.html and write arlington-heights-x3.html,
 * the file published at https://claude.ai/artifact/1cjVBcaYsvSq33vZ34V8X4.
 *
 *   node analysis/arlington_heights_x3/build.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const t = fs.readFileSync(path.join(HERE, "template.html"), "utf8");
let d = fs.readFileSync(path.join(HERE, "data.js"), "utf8");
const D = JSON.parse(d.slice(d.indexOf("=") + 1, -1));
delete D.hydro;   // unused by the page (see README)
d = "window.MAPDATA=" + JSON.stringify(D) + ";";
const out = t.replace("/*__DATA__*/", () => d);
[...out.matchAll(/<script>([\s\S]*?)<\/script>/g)].forEach((m) => new Function(m[1]));   // parse check
fs.writeFileSync(path.join(HERE, "arlington-heights-x3.html"), out);
console.log("arlington-heights-x3.html", (out.length / 1024).toFixed(0), "KB");
