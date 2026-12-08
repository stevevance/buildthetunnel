// The north portal on its own, with the ground round it and stand-ins for the trench floor and the bore (for the
// previews and the GLB; the film draws those itself).
import { buildNorthPortal, NORTH_PORTAL_CENTRE } from "../../assets/north-portal.js";
export { NORTH_PORTAL_CENTRE };
export const buildNorthPortalStandalone = (o) => buildNorthPortal({ ...o, apron: true });
