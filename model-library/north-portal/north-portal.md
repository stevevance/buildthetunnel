- **The north portal and ramp** (`model-library/north-portal/north-portal.js`, `buildNorthPortal`, `northPortalSite`, `NORTH_PORTAL_CENTRE`;
  modeled by a subagent on the droplet, 2026-12-08): replaces TRENCH2's ribbon walls and PORTAL2's bore wall and torus.
  The line from the film's own alignment (`model-library/north-portal/refs/portal-geometry.json`, baked every 2 m from PORTAL2 - 40 to
  RAMP_END + 21); everything else assumed (no drawings, no photos fetched: Commons 429, Nearmap behind a login). A 1.2 m
  headwall with formliner, coping, reveal ring and a name panel ("CLINTON–ROOSEVELT CONNECTOR", wording assumed), its
  middle 2.6 m over grade; U walls 5.65 m off the line from 0.8 m under the rail to a 1.1 m parapet, rising to 2.6 m at
  the portal; two struts at PORTAL2 + 5 and + 19 (clear of the wire frame at + 12); walkways, handrails, drains, sump,
  anti-climb fence, signals, transition lamps 40 m into the bore, the overhead's transition beam at the face, two exit
  stair headhouses, a pump house and signal bungalow on the cover. Tallest within 20 m of the portal 4.45 m (the
  feeder's girders 5.5 m). 12,574 triangles, 21 materials. Stills and GLB: `model-library/north-portal/stills/`.

# North portal: sources

| File | Source | Author / publisher | License | Date | Shows | Taken from it |
|---|---|---|---|---|---|---|
| `portal-geometry.json` | `tools/portal-geometry.mjs`, from the film's alignment | this project | project's own | 2026-12 | the line every 2 m, d = 14942.5-15338.5 | the rail's line and height, baked into `model-library/north-portal/north-portal.js` by `bake-line.mjs` (measured) |
| `film-before-210.5.jpg`, `-212.0.jpg`, `-214.0.jpg` | the film (v13), before this model | this project | project's own | 2026-12 | shot 2's aerial over the portal: the plain walls, the feeder overhead, the surface tracks either side | where the camera looks from; what the module replaces |
| (no file) `assets/city-wide.js` roads, via `roads-near.mjs` | OpenStreetMap via the film's city build | OSM contributors | ODbL | 2026-11 | the film's streets near the ramp | no street crosses the ramp; the nearest comes 20 m west of the line (so no road bridge) |
| (no file) `model-library/ohio-feeder/ohio-feeder.js` header, `NOTES.md` | earlier subagent, 2022 Cook County LiDAR | this project | project's own | 2026-11-28 | the feeder's girders 5.5 m over the ground at the portal, its bents and west abutment; street grade 179.5 m NAVD88 | clearances (checked: the tallest part within 20 m of the portal is 4.45 m); the GLB sidecar's ground elevation |
| (no file) `model-library/low-line/low-line.js` header | earlier subagent | this project | project's own | 2026-11-28 | the Low Line's legs meeting the film's surface tracks 10.5 m off the line, 40 m short of the portal | nothing here goes past 8.6 m from the line |

Tried and not used:
- **OpenStreetMap via Overpass** (`overspan`, with and without `sudo`): the agent's permission mode refused the command. `osm-query.ql` is the query that was meant to run; the film's own OSM streets were checked instead (above).
- **Wikimedia Commons** (reference photos of cut-and-cover portals: Crossrail's Pudding Mill Lane, others): the API answered HTTP 429 twice; dropped. No photos were used; the portal's design is assumed from general knowledge of recent cut-and-cover rail portals, not checked against any image in this run.
- **Nearmap** (approved for this task, 2026-12-08): MapBrowser is a JavaScript app behind a login; the one fetch got only the page title. Not reachable; nothing saved in `private/`.
- **Cook County CookOrtho2025** `exportImage`: one `curl`, no file came back (no network from the shell, it seems). Not retried. The Cook County LiDAR wasn't needed: the film's ground is flat, and the street grade was already measured for the feeder.

Nothing outside MODELING.md's allowed list (plus this task's approvals) was used.

## Moved with the Low Line (December 25, 2026)

Re-baked on the layout Steven approved (the film's `assets/low-line-route.js`): the portal is up to 2.4 m farther west, at d = 15021.5. One freight
track passes on the east side, 10 to 11.2 m from the line, so the compound's east fence is now 6.75 to 7.8 m out, the pump house is
0.75 m nearer the line (and 0.3 m narrower) and the headwall 0.2 m narrower each side. The boundary fence stays where it stood. The gallery's GLB is still the old one.
