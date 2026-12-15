// The standalone station with the viaducts' model beside it, for tools/model-views.mjs: checks that the mezzanine meets
// Halsted's sidewalk.  node tools/model-views.mjs <out> model-library/chicago-halsted-station/scripts/standalone-both.js buildBoth --centre CENTRE <views>
import { buildChicagoHalstedStation, CHICAGO_HALSTED_STATION_CENTRE } from "../chicago-halsted-station.js";
import { buildChicagoHalstedViaducts } from "../../chicago-halsted-viaducts/chicago-halsted-viaducts.js";
export const CENTRE = CHICAGO_HALSTED_STATION_CENTRE;
export function buildBoth({ THREE, origin = CENTRE, viaducts = true, ...opts }) {
  const g = new THREE.Group();
  g.add(buildChicagoHalstedStation({ THREE, origin, ...opts }));
  if (viaducts) g.add(buildChicagoHalstedViaducts({ THREE, origin }));
  return g;
}
