// Preview only: the bridge with its two neighbours, each built at its own CENTRE, round one origin (the bridge's centre).
// Used by tools/model-views.mjs for still 5; not for the map.
import { buildLakeShoreDriveBridge, LAKE_SHORE_DRIVE_BRIDGE_CENTRE, LAKE_SHORE_DRIVE_BRIDGE_RIVER_Y } from "../../assets/lake-shore-drive-bridge.js";
import { buildLakeShore400 } from "../../assets/lake-shore-400.js";
import { buildDusablePark } from "../../assets/dusable-park.js";
export const COMBINED_CENTRE = LAKE_SHORE_DRIVE_BRIDGE_CENTRE;
export function buildCombined({ THREE, origin = COMBINED_CENTRE }) {
  const g = new THREE.Group();
  // the river at its true level, OSM's water round the mouth (v3); stills need model-views.mjs --ground -8
  g.add(buildLakeShoreDriveBridge({ THREE, origin, waterY: LAKE_SHORE_DRIVE_BRIDGE_RIVER_Y, previewWater: true }));
  g.add(buildLakeShore400({ THREE, origin }));
  g.add(buildDusablePark({ THREE, origin }));
  return g;
}
