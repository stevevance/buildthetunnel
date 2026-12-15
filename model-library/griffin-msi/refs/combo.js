// For checking the seam: the museum and the south entrance model, each placed at its own CENTRE the way the
// Development Map places them (111,195 m per degree of latitude there), in one scene round the museum's CENTRE.
import { buildGriffinMsi, GRIFFIN_MSI_CENTRE } from "../griffin-msi.js";
import { buildGriffinMsiSouthEntrance, GRIFFIN_MSI_SOUTH_ENTRANCE_CENTRE as S } from "../../griffin-msi-south-entrance/griffin-msi-south-entrance.js";
export function buildCombo({ THREE }) {
  const g = new THREE.Group(), C = GRIFFIN_MSI_CENTRE;
  g.add(buildGriffinMsi({ THREE }));
  const e = buildGriffinMsiSouthEntrance({ THREE });              // built round its own CENTRE
  e.position.set((S[0] - C[0]) * 111320 * Math.cos(C[1] * Math.PI / 180), 0, (C[1] - S[1]) * 111195);
  g.add(e);
  return g;
}
