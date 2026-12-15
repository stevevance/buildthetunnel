### O'Hare 21: Concourses D and E and the Global Terminal (`model-library/ohare-global-terminal/ohare-global-terminal.js`, Dev Map, standalone)

- Concourse D (SOM's Satellite Concourse 1, under construction): OSM way 1539553297's outline, a 46 m silver vault
  with crown skylights, the head with a dimpled oculus, the link to Concourse C (1 m short of it), and 19 jet bridges.
- Concourse E (Satellite Concourse 2, ground broken 2026-11-17): phase 1 only, a 308 m lozenge on OSM way 1459944636,
  with its Halo oculus and 14 jet bridges. Its plan size and position are assumed.
- Global Terminal (Studio ORD): a Y on Terminal 2's site with a pleated, half-glazed roof rising to 42 m at a
  six-point star oculus, tree columns and a wood soffit under the curb canopy, and 16 jet bridges. `phase: "built"` only.
- `phase` "today" (default) or "built"; the footprints honour it; `ohareGlobalTerminalHeadhouseFootprint()` is for
  ohare-terminal-2. y = 0 is 197.7 m NAVD88 (the landside curb at T2).
- 53,406 triangles, 10 materials built (22,072 and 8 today). Tunnel underground throughout (only its oculi drawn).

# ohare-global-terminal: sources

Model: `model-library/ohare-global-terminal/ohare-global-terminal.js` (O'Hare 21: Concourse D / Satellite Concourse 1, Concourse E / Satellite
Concourse 2 phase 1, the O'Hare Global Terminal). Retrieved 2026-12-13.

## Open data (measured)

| File | URL / service | Author, license | What it shows | What the model took |
|---|---|---|---|---|
| `osm-list.ql`, `osm-geom.ql` (queries; results read on the droplet via `sudo /usr/local/bin/overspan`) | OpenStreetMap, Overpass | OpenStreetMap contributors, ODbL | Buildings, `aeroway=terminal` and `landuse=construction` round the terminal core | Concourse D's outline (way 1539553297, `building=construction`, `construction=terminal`); Concourse E's site (way 1459944636, "O'Hare 21 Project"); Terminal 2's landside wall (way 163500141) for the Global Terminal's frontage and ends; Terminal 3's rotunda (way 163500134) and Concourse C (relation 13749364) as limits |
| `lidar-t2-cross.csv` | ISGS `Elevation/IL_Cook_DTM_2022` and `IL_Cook_DSM_2022` ImageServers (getSamples) | Illinois State Geological Survey / Cook County, public | A 333 m section from the Hilton across Terminal 2 to the apron | Curb grade 197.7 m NAVD88 at the frontage (y = 0); departures deck 202.9 m (+5.2, not drawn); apron 199.1-199.3 m (+1.5); the Hilton's roof 31.5 m (scale for Studio Gang's section) |
| `lidar-west-ew.csv` | same | same | A 1,350 m east-west line at 41.976 N across Concourse E's and D's sites | Grades: Concourse D 198.3-199.2 m (+0.9), Concourse E 200.4-201.8 m (+2.8). The 2022 data predate construction: used for ground only |

## Design material (in `private/`, not openly licensed: shape and materials only)

| File | URL | Author / publisher | Date | What it shows | What the model took |
|---|---|---|---|---|---|
| `private/sc1-som-hero.jpg` | https://static-2026.dezeen.com/uploads/2024/05/som-satellite-one-design-ohare-chicago_dezeen_2364_hero-1536x864.jpg | SOM / City of Chicago (via Dezeen) | 2024-05 | Aerial rendering of Satellite Concourse 1 | The long silver vault, the rounded head with its dimpled oculus, the link to Concourse C, dark lower level, gates both sides |
| `private/sc1-som-col4.jpg` | https://static-2026.dezeen.com/uploads/2024/05/som-satellite-one-design-ohare-chicago_dezeen_2364_col_4-852x473.jpg | SOM / City of Chicago (via Dezeen) | 2024-05 | Interior with tree columns, vault, skylights | Vault profile, crown skylights |
| `private/sc1-som-col2.jpg` | https://static-2026.dezeen.com/uploads/2024/05/som-satellite-one-design-ohare-chicago_dezeen_2364_col_2-852x473.jpg | SOM / City of Chicago (via Dezeen) | 2024-05 | The concourse's end at dusk | The south end: the roof's arched lip over a full-height glass wall, bronze-dark lower walls |
| `private/ce-fte.jpg` | https://www.futuretravelexperience.com/wp-content/uploads/2026/11/Chicago-OHare-Concourse-E.jpg | City of Chicago / SOM (via Future Travel Experience) | 2026-11 | Concourse E interior (wood ceiling, white tree columns) | Materials only |
| `private/gt-aerial.jpg` | https://studiogang.com/wp-content/uploads/4556-gp-ohare-global-terminal-chicago-airport-architecture-aerial.jpg | Studio Gang / Studio ORD | 2019 | Aerial from the landside | Ribbed roof over a glass frontage, the canopy over the curb |
| `private/gt-birdseye.jpg` | https://studiogang.com/wp-content/uploads/4557-gp-ohare-global-terminal-chicago-airport-birds-eye-view-scaled.jpg | Studio Gang / Studio ORD | 2019 | Bird's-eye view of the Y | The three lobes, transverse pleats, star oculus, the arm towards Terminal 3's rotunda |
| `private/gt-program.jpg` | https://studiogang.com/wp-content/uploads/4559-gp-ohare-global-terminal-chicago-airport-architecture-program-diagram-scaled.jpg | Studio Gang / Studio ORD | 2019 | Program diagram (ticketing, Orchard Field, Neighborhood, central green) | The plan: ticketing along the frontage from Terminal 1 to Terminal 3, the two airside arms, the hub |
| `private/gt-oculus.jpg` | https://studiogang.com/wp-content/uploads/4558-gp-ohare-global-terminal-chicago-airport-interior-architecture-oculus.jpg | Studio Gang / Studio ORD | 2019 | The oculus and Y columns inside | Glazed pleats, wood cladding (the soffit colour), Y columns |
| `private/gt-section.png` (and `section-1400.png`) | https://studiogang.com/wp-content/uploads/4562-gp-ohare-global-terminal-chicago-airport-architecture-section-drawing.png | Studio Gang / Studio ORD | 2019 | Long section, landside to the Orchard Field arm's tip | Roof heights, scaled on the Hilton (31.5 m by LiDAR): 42 m at the hub, about 28 m at the front, about 11 m at the tip |
| `private/sheet1.jpg`, `private/sheet2.jpg` | (contact sheets of the above) | | | | |

## Text sources (facts, no images kept)

- SOM press release, "Design unveiled for new satellite concourse at Chicago O'Hare" (2024-05-28): tree structure,
  curved roof with overhangs, central skylights, atrium with an oculus at the Concourse C connection, one A380 gate.
  https://www.som.com/news/design-unveiled-for-new-satellite-concourse-at-chicago-ohare/
- Dezeen, 2024-05-31, and Building Design + Construction: a 150 ft wide roof on branching columns, skylights along the
  vault, P-shaped plan, 19 gates; Dezeen 2025-08-18: Concourse D groundbreaking (August 2025).
- Chicago Sun-Times, 2026-11-17, "Construction begins on $917 million concourse at O'Hare's Terminal 2": Concourse E
  (formerly Satellite Concourse 2), lozenge plan, curved roof, glassy sides, skylights, the "Halo" perforated-aluminium
  oculus; 14 gates by 2030, 24 by 2034; Global Terminal construction from 2029.
  https://chicago.suntimes.com/architecture-design/2026/11/17/construction-groundbreaking-ohare-917-million-concourse-e-terminal-2
- Future Travel Experience, 2026-11: two levels, "more than 1,000 feet", reached by a tunnel from Concourse D.
- City of Chicago press release (2026-08) and Chicago YIMBY (2026-11): Concourse E west of Concourse D, joined by an
  underground pedestrian tunnel.
- Studio Gang project page: three volumes converging on a hub, pleated long-span steel roof clad in wood, six-pointed
  glass oculus, Y columns more than 100 ft apart, 2,200,000 sf. https://studiogang.com/projects/ohare-global-terminal/

## Not used / not available

- No openly licensed photos were fetched: every building here is unbuilt or under construction, so there was nothing
  to photograph; the renderings above (private) were the only images used. Wikimedia Commons and Flickr were not tried.
- ord21.com (Concourse E page) and Axios returned HTTP 403.
- Nothing outside the allowed list was used (no Google Maps, Nearmap or Mapillary).

## Scripts (generators, kept here)

- `check.mjs`: builds both phases in Node, prints counts, the bbox and centre, and checks footprints.
- `views.mjs`, `views.html`: the stills and the GLB in headless Chrome on the droplet (a copy of tools/model-views with
  Linux Chrome and a GLTFExporter step).
- `glb-check.mjs`: reads the GLB back, compares counts, writes the JSON sidecar.
