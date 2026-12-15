// The north portal with its neighbours, for stills only (tools/model-views.mjs): the portal and ramp, Bally's resort
// (the casino) and the Ohio St feeder ramp, all built round the same origin as in the film. With { ground: true }, a
// plain ground with the trench cut out of it, as the film's (run the harness with --ground -12 so its own plane is below).
import { buildNorthPortal, northPortalTrench, NORTH_PORTAL_CENTRE } from "../../assets/north-portal.js";
import { buildBallysResort } from "../../assets/ballys-resort/index.js";
import { buildOhioFeeder } from "../../assets/ohio-feeder.js";
export const CONTEXT_CENTRE = NORTH_PORTAL_CENTRE;
export function buildNorthPortalContext({ THREE, origin = CONTEXT_CENTRE, ground = false }) {
  const g = new THREE.Group();
  g.add(buildNorthPortal({ THREE, origin }), buildBallysResort({ THREE, origin }), buildOhioFeeder({ THREE, origin }));
  if (ground) {
    const r = northPortalTrench(origin), hole = new THREE.Path();
    for (let i = 0; i < r.length; i += 2) (i ? hole.lineTo(r[i], -r[i + 1]) : hole.moveTo(r[i], -r[i + 1]));
    const sh = new THREE.Shape([[-700, -700], [700, -700], [700, 700], [-700, 700]].map(([x, y]) => new THREE.Vector2(x, y)));
    sh.holes.push(hole);
    const geo = new THREE.ShapeGeometry(sh); geo.rotateX(-Math.PI / 2); geo.translate(0, -0.06, 0);
    g.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x8d928c, roughness: 1 })));
    // the trench's floor (cab-ride.js draws it, with the slab track)
    const fl = buildNorthPortal({ THREE, origin, apron: true }).children.find((m) => m.name === "north-portal-floor-standin");
    if (fl) g.add(fl);
  }
  return g;
}
