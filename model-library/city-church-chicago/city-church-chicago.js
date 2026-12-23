// City Church Chicago, Phase 1 (PD 1586, O2023-2283, 116-138 S Paulina St), on the north-west corner of Paulina St and
// Adams St where Ogden Ave crosses them: a church with a large central auditorium, under construction since fall 2026
// (foundation permit 2026-09-14, full building permit 2026-10-10; ARCO/Murray design-build). Phase 2 is interior fit-out
// and Phase 3 is a 12-storey, 76-unit tower on the north part of the site, so the tower isn't drawn.
//
// The building as built differs from the design approved by the Plan Commission on April 18, 2024 (Hutton & Hutton / LIVE
// design group: glass walls, a cantilevered sign box over a glass corner entrance). The model follows a photo of
// Friday, December 12, 2026, taken from across Ogden Ave at the south-east corner, and uses the 2024 drawings only for
// overall sizes:
//   - The tall block (the auditorium), grey precast panels with vertical seams, 13.0 m to the top of its parapet, set
//     back 13 m from Adams. Its south-east corner is a plain bay, 10.5 m wide on the court and two panels long on
//     Paulina, with a wide recessed ground-floor opening (the entrance) facing south onto an open entrance court.
//   - Paulina (east) side: the corner bay with a ground-floor window per panel; then tall pointed-arch windows, two per
//     panel, over one low rectangular window per panel. The parapet over the pointed-window stretch is 0.8 m higher than
//     over the corner bay, with a small light cap where the two meet.
//   - A two-storey wing (9.0 m) west of the court that comes forward to Adams: on its east face, toward the court, two
//     big plywood-boarded openings over grey brick and storefronts; on Adams, pilasters with an upper and a lower window
//     per bay.
//
// Where the numbers come from:
//   Length along Paulina 66.8 m (219 ft) and the roof at 40'-0" (12.2 m): the 2024 east elevation in the Plan Commission
//     deck (Chicago Cityscape document 3158), measured against its scale bar; the parapet is assumed 0.8 m above the roof.
//   Width 53.7 m (176 ft): the 2024 site plan (Chicago YIMBY, April 2024), scaled by the block between Wood and Paulina;
//     with that length it gives the "roughly 40,000 sq ft" footprint the reports give. The site plan also shows the
//     notched south-east corner that is the entrance court.
//   The 13 m setback, panel width 7.4 m, the window sizes and heights, the 0.8 m parapet step, the corner bay's size and
//     the wing's 9.0 m height and bay layout: ASSUMED from the photo, by proportion.
//   Position: the lot in the City's zoning map (PD 1586, whose boundary runs to the street centerlines), less the 33-foot
//     half-streets: 53.7 m wide between Paulina and the lot's west line, with the south wall on the Adams property line.
//     Turned 1.2 degrees counterclockwise to run parallel to Paulina.
//   The 2024 digital signs on the corner bay aren't up in the photo; screens: true draws them flat on its two faces.
//
// Counts: about 2,000 triangles, 11 materials (all matte), one 512 px canvas texture.
//
//   import { buildCityChurchChicago } from "./city-church-chicago.js";
//   scene.add(buildCityChurchChicago({ THREE, origin: CITY_CHURCH_CHICAGO_CENTRE }));

export const CITY_CHURCH_CHICAGO_CENTRE = [-87.66969, 41.879244];   // the middle of the building
export const CITY_CHURCH_CHICAGO_BBOX = [-87.670035, 41.878928, -87.669345, 41.87956];   // west, south, east, north

const W = 53.7, D = 66.8;                // east-west width, north-south length along Paulina

/* The footprint the model replaces (the basemap's box for the lot), as closed rings of local metres [x, z, ...]. */
export function cityChurchChicagoSite(origin = CITY_CHURCH_CHICAGO_CENTRE) {
	var KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
	var c = CITY_CHURCH_CHICAGO_CENTRE;
	var cx = (c[0] - origin[0]) * KX, cz = (origin[1] - c[1]) * KY;
	var x0 = cx - W / 2 - 1, x1 = cx + W / 2 + 1, z0 = cz - D / 2 - 1, z1 = cz + D / 2 + 1;
	return [[x0, z0, x1, z0, x1, z1, x0, z1, x0, z0]];
}

export function buildCityChurchChicago({ THREE, origin = CITY_CHURCH_CHICAGO_CENTRE, screens = false }) {
	var KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
	var c = CITY_CHURCH_CHICAGO_CENTRE;
	var root = new THREE.Group();
	root.name = "city-church-chicago";
	root.position.set((c[0] - origin[0]) * KX, 0, (origin[1] - c[1]) * KY);
	root.rotation.y = 1.2 * Math.PI / 180;   // parallel to Paulina St

	/* The precast: 7.4 m panels with dark seams and a little tone variation from a seed (no Math.random). */
	var seed = 4107;
	function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
	var cv = document.createElement("canvas"); cv.width = cv.height = 512;
	var g = cv.getContext("2d");
	for (var p = 0; p < 4; p++) {                        // four panels across: a 29.6 m tile
		var v = 192 + Math.round(rnd() * 10);
		g.fillStyle = "rgb(" + v + "," + v + "," + (v - 4) + ")"; g.fillRect(p * 128, 0, 128, 512);
		g.fillStyle = "rgba(55,55,52,0.4)"; g.fillRect(p * 128, 0, 3, 512);
	}
	var tex = new THREE.CanvasTexture(cv);
	tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(1 / 29.6, 1 / 29.6);

	var M = function (o) { return new THREE.MeshStandardMaterial(Object.assign({ roughness: 0.85, metalness: 0 }, o)); };
	var PRECAST = M({ map: tex });
	var CAP = M({ color: 0xd9d4c6, roughness: 0.85 });                     // the light cap where the parapet steps
	var WING = M({ color: 0xc9c3b4, roughness: 0.9 });                     // the low wing's light precast frame
	var BRICK = M({ color: 0x8e8c86, roughness: 0.9 });                    // its grey brick
	var CONCRETE = M({ color: 0xbdb9b1, roughness: 0.95 });                // the entrance court
	var PLYWOOD = M({ color: 0xb98f5a, roughness: 0.9 });                  // boarded openings
	var PLASTIC = M({ color: 0x8c9ca6, roughness: 0.7 });                  // the plastic-wrapped pointed windows
	var GLASS = M({ color: 0x3e4a52, roughness: 0.6, metalness: 0.1 });    // matte, so MapLibre doesn't streak it
	var FRAME = M({ color: 0x2a2a2a, roughness: 0.7, metalness: 0.1 });    // the window frames and screens
	var ROOF = M({ color: 0xcfd0cc, roughness: 0.9 });

	/* A box by its west/east, bottom/top and north/south edges (x, y, z). */
	function box(mat, x0, x1, y0, y1, z0, z1) {
		var m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat);
		m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
		root.add(m); return m;
	}
	/* A pointed-arch window on the east wall: a flat shape facing east, centred at zc, from y0 to its tip at y1. */
	function pointed(x, zc, y0, y1, w, mat) {
		var s = new THREE.Shape(), r = w / 2, ys = y1 - y0 - w * 1.1;   // the arch springs w * 1.1 below the tip
		s.moveTo(-r, 0); s.lineTo(r, 0); s.lineTo(r, ys);
		s.quadraticCurveTo(r, ys + w * 0.65, 0, y1 - y0);
		s.quadraticCurveTo(-r, ys + w * 0.65, -r, ys); s.lineTo(-r, 0);
		var m = new THREE.Mesh(new THREE.ShapeGeometry(s, 6), mat);
		m.rotation.y = Math.PI / 2;                                   // the shape's x runs north-south, facing east
		m.position.set(x, y0, zc);
		root.add(m);
	}

	var xe = W / 2, xw = -W / 2, zs = D / 2, zn = -D / 2;
	var H = 13.0, HP = 13.8;                 // parapet tops: over the corner bay, and over the pointed-window stretch
	var PANEL = 7.4;                         // precast panel width on Paulina
	var S = 13;                              // how far the tall block's south wall sits back from Adams
	var zt = zs - S;                         // the tall block's south wall
	var cornerW = 10.5;                      // the corner bay: 10.5 m of the tall block's south wall, at its east end
	var cornerL = 2 * PANEL;                 // and two panels on Paulina
	var zc = zt - cornerL;                   // where the corner bay meets the pointed-window stretch
	var HL = 9.0;                            // the low wing, from Adams back to the tall block, west of the entrance court
	var xwE = xe - cornerW;                  // the wing's east face
	var i, z;

	/* ---- the masses ---- */
	box(PRECAST, xe - cornerW, xe, 3.2, H, zc, zt);                   // the corner bay
	box(PRECAST, xe - cornerW + 0.8, xe - 0.8, 0, 3.2, zc, zt - 0.6);  // its ground floor, set back behind the entrance glass
	box(PRECAST, xe - 0.8, xe, 0, 3.2, zt - 0.6, zt);                  // the corner pier
	box(PRECAST, xe - cornerW, xe - cornerW + 0.8, 0, 3.2, zc, zt);     // the west pier
	box(PRECAST, xe - 0.8, xe, 0, 3.2, zc, zt - 0.6);                  // the east wall's ground floor
	box(PRECAST, xw, xe - cornerW, 0, H, zc, zt);                      // the tall block west of the bay, above and behind the wing
	box(PRECAST, xw, xe, 0, H, zn, zc);                                // the tall block north of the bay
	box(PRECAST, xe - 0.4, xe, H, HP, zn, zc);                         // the higher parapet over the pointed windows
	box(CAP, xe - 0.45, xe + 0.05, H, HP + 0.15, zc - 0.6, zc);       // the light cap at the step
	box(WING, xw, xwE, 0, HL, zt, zs);                                 // the low wing along Adams
	box(ROOF, xw + 0.4, xe - 0.4, H, H + 0.03, zn + 0.4, zt - 0.4);              // roof membranes, inside the parapet lines
	box(ROOF, xw + 0.4, xwE - 0.4, HL, HL + 0.03, zt + 0.1, zs - 0.4);

	/* ---- Paulina (east) side ---- */
	var nPanels = Math.floor((zc - zn) / PANEL);                      // the pointed-window stretch, panel by panel
	for (i = 0; i < nPanels; i++) {
		var z0 = zc - i * PANEL;                                       // the panel's south edge
		pointed(xe + 0.03, z0 - PANEL * 0.29, 5.2, 11.0, 1.4, PLASTIC);
		pointed(xe + 0.03, z0 - PANEL * 0.71, 5.2, 11.0, 1.4, PLASTIC);
		box(FRAME, xe, xe + 0.1, 0.6, 2.7, z0 - PANEL / 2 - 2.5, z0 - PANEL / 2 + 2.5);   // one low window per panel, 5 m wide
	}
	for (i = 0; i < 2; i++) {                                         // the corner bay's two ground-floor windows
		z = zt - PANEL / 2 - i * PANEL;
		box(FRAME, xe, xe + 0.1, 0.6, 2.7, z - 2.5, z + 2.5);
	}

	/* ---- the entrance court: the corner bay's south wall, with its wide recessed opening ---- */
	box(GLASS, xe - cornerW + 0.8, xe - 0.8, 0, 3.2, zt - 0.6, zt - 0.5);
	box(CONCRETE, xwE, xe, 0, 0.12, zt, zs);                           // the court's paving

	/* ---- the wing: its east face on the court (two boarded bays over grey brick) and its south face on Adams ---- */
	for (i = 0; i < 2; i++) box(PLYWOOD, xwE, xwE + 0.15, 4.5, 8.0, zt + 0.8 + i * 6.2, zt + 6.2 + i * 6.2);   // two big boarded openings
	box(BRICK, xwE, xwE + 0.1, 0, 4.4, zt, zs);                                     // grey brick below them
	for (i = 0; i < 2; i++) box(FRAME, xwE + 0.1, xwE + 0.2, 0.5, 2.8, zt + 1.2 + i * 6.2, zt + 5.8 + i * 6.2);     // storefronts
	var nb = Math.floor((xwE - xw) / 4.2);                            // the Adams side: pilasters, an upper and a lower window per bay
	for (i = 0; i < nb; i++) {
		var x0 = xwE - (i + 1) * 4.2;
		box(FRAME, x0 + 1.0, x0 + 3.2, 5.0, 7.6, zs, zs + 0.12);
		box(FRAME, x0 + 1.0, x0 + 3.2, 0.8, 2.8, zs, zs + 0.12);
	}

	/* ---- the 2024 digital signs, flat on the corner bay (off by default: not up yet) ---- */
	if (screens) {
		box(FRAME, xe - cornerW + 1.2, xe - 1.2, 5.5, 11.5, zt, zt + 0.15);
		box(FRAME, xe, xe + 0.15, 5.5, 11.5, zc + 1.5, zt - 1.2);
	}

	return root;
}

// The same outline, under the name every model exports, so a map can hide its own building there
export const cityChurchChicagoBuildingFootprints = cityChurchChicagoSite;
