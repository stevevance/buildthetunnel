// The six buildings beside Southgate Market and The Maxwell, each lifted to its street: for pictures, and to check that they meet.
//   node tools/model-views.mjs <out-dir> model-library/canal-street-stores/scripts/corner-scene.js buildCornerScene --centre CANAL_STREET_STORES_CENTRE <view> ...
import { buildCanalStreetStores, CANAL_STREET_STORES_CENTRE } from "../canal-street-stores.js";
import { buildSouthgateMarket } from "../../southgate-market/southgate-market.js";
import { buildTheMaxwell } from "../../the-maxwell/the-maxwell.js";
export { CANAL_STREET_STORES_CENTRE };
export function buildCornerScene({ THREE, origin = CANAL_STREET_STORES_CENTRE }) {
  const g = new THREE.Group();
  for (const [build, lift, opts] of [[buildCanalStreetStores, 0.55, { floor: -0.5 }], [buildSouthgateMarket, 1.8], [buildTheMaxwell, 1.6]]) { const o = build({ THREE, origin, ...opts }); o.position.y += lift; g.add(o); }
  return g;
}
