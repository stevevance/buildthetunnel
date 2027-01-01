// The raised streets with the six buildings on them, each lifted to its street: for pictures, and to check that they meet.
//   node tools/model-views.mjs <out-dir> model-library/canal-street-viaducts/scripts/canal-street-scene.js buildCanalStreetScene --centre CANAL_STREET_VIADUCTS_CENTRE <view> ...
import { buildCanalStreetViaducts, CANAL_STREET_VIADUCTS_CENTRE, LIFTS } from "../canal-street-viaducts.js";
import { buildServerfarmCh1 } from "../../serverfarm-ch1/serverfarm-ch1.js";
import { buildCanalStation } from "../../canal-station/canal-station.js";
import { buildUsCustomsHouse } from "../../us-customs-house/us-customs-house.js";
import { buildUspsChicagoPdc } from "../../usps-chicago-pdc/usps-chicago-pdc.js";
import { buildOldPostOffice } from "../../old-post-office/old-post-office.js";
import { buildHarrisonStreetBridge } from "../../harrison-street-bridge/harrison-street-bridge.js";
import { buildSouthgateMarket } from "../../southgate-market/southgate-market.js";
export { CANAL_STREET_VIADUCTS_CENTRE };
export function buildCanalStreetScene({ THREE, origin = CANAL_STREET_VIADUCTS_CENTRE }) {
  const g = new THREE.Group(), up = (o, id) => { o.position.y += LIFTS[id]; g.add(o); };
  g.add(buildCanalStreetViaducts({ THREE, origin }));
  up(buildServerfarmCh1({ THREE, origin, parking: false, rim: -LIFTS["serverfarm-ch1"] }), "serverfarm-ch1");
  up(buildCanalStation({ THREE, origin }), "canal-station");
  up(buildUsCustomsHouse({ THREE, origin, parking: false }), "us-customs-house");
  up(buildUspsChicagoPdc({ THREE, origin, depth: LIFTS["usps-chicago-pdc"] }), "usps-chicago-pdc");
  up(buildOldPostOffice({ THREE, origin }), "old-post-office");
  g.add(buildHarrisonStreetBridge({ THREE, origin }));
  up(buildSouthgateMarket({ THREE, origin, taylor: false }), "southgate-market");
  return g;
}
