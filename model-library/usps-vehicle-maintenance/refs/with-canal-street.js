// The garage lifted onto canal-street-viaducts, to check that they meet. In brag-output/2026-11-24-cab-ride-hyde-rogers:
//   node tools/model-views.mjs <out-dir> model-library/usps-vehicle-maintenance/refs/with-canal-street.js buildGarageOnCanalStreet --centre USPS_VEHICLE_MAINTENANCE_CENTRE <view> ...
import { buildCanalStreetViaducts } from "../../canal-street-viaducts/canal-street-viaducts.js";
import { buildUspsVehicleMaintenance, USPS_VEHICLE_MAINTENANCE_CENTRE } from "../usps-vehicle-maintenance.js";
export { USPS_VEHICLE_MAINTENANCE_CENTRE };
export function buildGarageOnCanalStreet({ THREE, origin = USPS_VEHICLE_MAINTENANCE_CENTRE }) {
  const g = new THREE.Group(), m = buildUspsVehicleMaintenance({ THREE, origin }); m.position.y = 3.25;
  g.add(buildCanalStreetViaducts({ THREE, origin }), m); return g;
}
