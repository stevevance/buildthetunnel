// node model-library/auburn-park/refs/bounds.mjs: each mesh's world bounding box (a check while building)
import { register } from "node:module";
register("./three-hooks.mjs", import.meta.url);
const THREE = await import("three");
const m = await import("../auburn-park.js");
const g = m.buildAuburnPark({ THREE });
g.updateMatrixWorld(true);
g.traverse((x) => { if (x.isMesh) { const b = new THREE.Box3().setFromObject(x); console.log(x.name.padEnd(32), b.min.toArray().map((v) => v.toFixed(0)).join(","), b.max.toArray().map((v) => v.toFixed(0)).join(",")); } });
