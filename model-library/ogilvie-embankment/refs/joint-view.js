// Both models together in the film's frame (cameras in film metres), for looking at their joint at z -2442.6
import { buildOgilvieEmbankment as A } from "../ogilvie-embankment.js";
import { buildOgilvie500WestMadison as B } from "../../ogilvie-500-west-madison/ogilvie-500-west-madison.js";
export const JOINT_CENTRE = [-87.620063, 41.863968];
export function buildJoint({ THREE, origin = JOINT_CENTRE }) { const g = new THREE.Group(); g.add(A({ THREE, origin }), B({ THREE, origin })); return g; }
