// Stills only (tools/model-views.mjs draws one module): 1000M with the Michigan Ave streetwall's Congress-Roosevelt
// run round it, so the Graphic Arts Building under the cantilever and the Standard Oil Building show.
import { buildThousandM, THOUSAND_M_CENTRE } from "../1000m-thousand-m.js";
import { buildMichiganAvenue } from "../../michigan-avenue/michigan-avenue.js";
export { THOUSAND_M_CENTRE };
export function buildWithNeighbours({ THREE, origin = THOUSAND_M_CENTRE } = {}) {
  const g = new THREE.Group();
  g.add(buildThousandM({ THREE, origin }));
  g.add(buildMichiganAvenue({ THREE, origin, segments: ["congress-roosevelt"] }));
  return g;
}
