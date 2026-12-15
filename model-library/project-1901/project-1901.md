**2026-12-13 — The 1901 Project: lighter ground, landscaping, a bake script (droplet, Dev Map).** Steven's decisions of 2026-12-13.
- Paving is now light concrete (#dedad2 for plazas, #e6e3dc for sidewalks, joints lighter), and only on the walks and plazas. The rest of the old lots is left undrawn. The Music Hall's roof is now a light membrane (#c4c2bd), and its terrace has pale pavers (#e2ded5), planters along the guard and seven multi-stem trees.
- Landscaping, ASSUMED where the plans show none: lawns with mowing stripes, beds, shade-tree clusters in the West Park and the park between the garage and the Music Hall, street trees in grates every 9 m on all four streets, and a tree row down the Monroe St corridor. Three crown looks (at most 72 triangles each), instanced and seeded. `trees: false` leaves them out.
- New exports: `PROJECT_1901_BBOX` and `project1901BuildingFootprints(origin)`. Size: 19,303 triangles and 39 materials (it was 2,483 and 35).
- Fixed flicker: the atrium's walls in the arena's and the office's planes, the stair's steps and beds, and the east block's end in the hall's plane.
- Linting this model with `--query devmap-models=project-1901` also loads the film's own copy (cab-ride.js:1528), so every part shows up as a FLICKER pair with itself. Only pairs of two different objects are real (`model-library/project-1901/refs/lint-filter.mjs`).
- The Blender bake (`model-library/project-1901/refs/bake.py`) could not run on the droplet: this session's permissions refused `blender`. Run it on the Mac: `blender -b -P model-library/project-1901/refs/bake.py -- model-library/project-1901/stills/project-1901-bake-input.glb model-library/project-1901/parts/project-1901-baked.glb`, then `node model-library/project-1901/refs/views.mjs previews/project-1901 model-library/project-1901/parts/project-1901-baked.glb --nolights <views>` for the baked stills (with CHROME set to the Mac's Chrome). The script has not been tested.

# The 1901 Project: reference images and sources

`model-library/project-1901/project-1901.js` draws the United Center as it stands and the first two buildings of The 1901 Project, the Music Hall and the West Garage, as the City's file for Planned Development 522 shows them in its latest sheets (minor changes of May 28 and September 24, 2026). It also draws the ground between them: the sidewalks, the walks, the plazas and the West Park (Steven, 2026-11-28: "draw the sidewalks and walkways between buildings"). The rest of Phase 1 and the later phases are not drawn (Steven, 2026-11-28); the module's header lists them.

Files in this folder are committed to the public repository: openly licensed photographs and our own analysis. Files in `private/` are kept on Steven's machine only (`private/` is gitignored) because they are the developer's and architects' drawings and renderings, even where the City publishes them.

## Open

| File | Source | Author or publisher | License | Date | What it shows | What the model took from it |
|---|---|---|---|---|---|---|
| `commons-united-center-madison-st-2015.jpg` | https://commons.wikimedia.org/wiki/File:United_Center_1.jpg | Alacoolwiki | CC BY-SA 4.0 | 2015-09-06 | The Madison St (north) front from the north-west, at street level. | The precast's color, the dark window strips in threes between white pipes, the small square windows over them, the canopy band, the dark base and doors, the blue "UNITED CENTER" letters under the eave. |
| `commons-united-center-from-willis-tower-2013.jpg` | https://commons.wikimedia.org/wiki/File:United_Center,_Looking_West_from_Willis_Tower_Skydeck,_Chicago,_Illinois_(9181592858).jpg | Ken Lund | CC BY-SA 2.0 | 2013-06-27 | The arena from the east, from the Willis Tower (before the 2017 atrium and office building), with its lots. | The white roof, its ridge strip, the octagon with lower corner blocks. |
| `lidar-united-center-10m-grid.txt` | Our analysis: Cook County 2022 LiDAR, ISGS image services `IL_Cook_DSM_2022` and `IL_Cook_DTM_2022` (https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/) | BuildTheTunnel (our analysis); data Illinois State Geological Survey / Cook County | Our work; public data | Flown spring 2022; sampled 2026-11-28 | Heights above the ground on a 10 m grid over the arena, the atrium and the office building. | Every United Center height: the roof's crown (42.3 m) and its shape, the eaves, the corner blocks (23.9 m), the atrium (21.5 m), the office building (25.9 m) and its penthouse. |

Also used, with nothing saved: OpenStreetMap (November 2026, through the Chicago Cityscape CLI, `cli/overpass.php --json`; © OpenStreetMap contributors, ODbL): the arena (way 205221993), its atrium (750458683) and office building (750458682), the two construction outlines (way 1571540732, the garage; relation 21789622, the Music Hall), the parking lots and the street center lines used to register the City's plans; and, through the film's own city file (`assets/city-wide.js`), the streets' curbs that the sidewalks reach to and the lawns east and south of the office building that the walks keep clear of.

## Private (not committed)

| File | Source | Author or publisher | License | Date | What it shows | What the model took from it |
|---|---|---|---|---|---|---|
| `PD522-city-file-2026-10-05.pdf` | https://gisapps.chicago.gov/gisimages/zoning_pds/PD522.pdf | City of Chicago, Department of Planning and Development; drawings by RIOS and others for United Center Joint Venture | Public record; license unclear (developer's and architects' drawings) | File modified 2026-10-05 | The City's whole file for PD 522, 172 pages: the minor changes of September 24, 2026 (pages 2-15) and May 28, 2026 (16-46), the ordinance as passed February 19, 2025 (47-112, Journal pages 24683-24748), and the older history back to 1991. | The primary source: the bulk table, the subareas, the phases' limits, and the sheets below. |
| `pd522-p004-pd-site-plan-2026-09.png` | The same, page 4 | RIOS | As above | Sheet dated 2026-09-01 | PD site plan PD1.00: the Western Garage, the Music Hall, the "Southeast Building (NIC)". | The two buildings' places and sizes. |
| `pd522-p015-landscape-roof-plan-2026-09.png` | The same, page 15 | Landscape architect for United Center Joint Venture | As above | 2026-09 | Landscape roof plan, 1" = 150': parking on the garage's roof, the Music Hall's terrace ("elevated park & plaza") and stair. | The garage's 88 x 103 m and its roof parking; the Music Hall's outline and terrace. The ground: which parts are sidewalk, paved plaza, planting or lawn, and where the walks run (the planters and lawns themselves are plain rectangles, not the plan's free-form beds). |
| `pd522-p023-west-garage-elevations-2026-04.png`, `pd522-p024-west-garage-southwest-corner-2026-04.png` | The same, pages 23-24 | RIOS | As above | Revised 2026-04-21 | The West Garage's four rendered elevations and a rendering of its south-west corner. | Its look: dark brick, storefronts, the open parking level, the fascia, the green core, the PARKING signs. Heights from the sections on pages 27-28 (level P2 18'-10", roof 29', building height 42' and 47'). |
| `pd522-p029-music-hall-south-elevation-2026-04.png`, `pd522-p030-music-hall-west-elevation-2026-04.png`, `pd522-p031-music-hall-north-elevation-2026-04.png` | The same, pages 29-31 | RIOS | As above | Revised 2026-04-21 | The Music Hall's south, west and north elevations with levels and materials. | Its heights (19', 36', 52'-5", 78'-6"), the volumes' extents, the materials and the stair. |
| `pd522-p032-music-hall-east-elevation-2026-04.png` | The same, page 32 (extracted 2026-12-03) | RIOS | As above | Revised 2026-04-21 | The Music Hall's east elevation: the aluminum curtain wall glazing of the lobby, the main doors, the embossed and plain metal panels, the hall's hipped top. | The lobby glass (7.5 to 14.4 m up, 43.5 m wide), the hall's top (74 ft at the walls, 78'-6" over the middle half). |
| `news-suntimes-2026-09-01-exterior-music-hall-brickvisual-rios.jpg` | Chicago Sun-Times, September 18, 2026, "Music venue expected to be centerpiece of $7 billion development project near United Center" (https://chicago.suntimes.com/real-estate/2026/09/18/music-venue-expected-to-be-centerpiece-of-7-billion-development-project-near-united-center); the file `01-exterior-music-hall-credits-brickvisual-rios.jpg`, saved at 1600 px | BrickVisual for RIOS (The 1901 Project) | News image; rights the developer's | 2026-09 | The east front at night from the plaza: the glazed lobby under a lit soffit, the marquee, the red doors, "MUSIC HALL", the wings sweeping down, the brick base and the terrace's guard. | The front's look and layout (followed over the April elevations where they differ); still 10. |
| `news-suntimes-2026-09-09-music-hall-terrace-brickvisual-rios.jpg` | The same article, `09-music-hall-terrace-credits-brickvisual-rios.jpg`, at 1600 px | BrickVisual for RIOS | As above | 2026-09 | From the terrace north-east, toward the arena and the south plaza: the lobby glass and soffit at the left, the perforated black guard, the bronze perforated cladding. | The guard, the cladding's perforations; still 11. |
| `news-rebusiness-2026-09-music-hall-rendering.jpg` | REBusinessOnline, "Chicago's 1901 Project Owners Reveal Renderings for New Music Hall" (https://rebusinessonline.com/chicagos-1901-project-owners-reveal-renderings-for-new-music-hall/) | BrickVisual and RIOS | As above | 2026-09 | A small copy (460 px) of the east-front rendering. | Nothing beyond the above. |
| `pd522-p071-subarea-map-2025-02.png`, `pd522-p074-pd-site-plan-2025-02.png` | The same, pages 71 and 74 | RIOS for United Center Joint Venture | As above | 2025-02-19 | The subarea map (A to F) and the PD site plan as passed. | The header's list of phases; not drawn. |
| `SO2024-0012317-final-statements-and-plans.pdf` | City Clerk's eLMS, matter O2024-0012317, attachment "SO2024-0012317 Final Statements and Plans.pdf" | City of Chicago; drawings by RIOS | As above | 2025-02-21 | The ordinance's final statements and exhibits, a cleaner scan than the Journal's. | Checking the Plan Commission's memo (January 16, 2025) and the Phase 1 site plan as passed. |
| `cpc-2025-01-16-1901-w-madison-pd522-deck.pdf` | https://www.chicago.gov/content/dam/city/depts/zlup/Planning_and_Policy/Agendas/cpc_materials/01_2025/3_1901_W_Madison_St_PD_522_Presentation-DRAFT_2.pdf (through Claude in Chrome: chicago.gov refuses scripted downloads) | City of Chicago, Department of Planning and Development, for the Chicago Plan Commission; United Center Joint Venture, RIOS, DLA Piper | As above | 2025-01-16 (file dated 2025-01-13) | The 71-slide deck, "The 1901 Project - 1901 West Madison Street - PD 522 Amendment". | The program (slide 9), the estimated phases (slide 11). Its Phase 1 designs were superseded in 2026 and are not what the model follows. |
| `cpc-2025-slide-10-massing-approach.jpg`, `cpc-2025-slide-11-max-heights-phases.jpg`, `cpc-2025-slide-26-open-space.jpg` | The deck, slides 10, 11 and 26 | As above | As above | 2025-01-16 | The whole plan's massing from the south-west, the maximum heights and phases by subarea, the open space. | The header's phases; kept for when the later phases are modeled. |

## Read, nothing saved

News, for dates only (read as search results; the articles themselves were not opened, and no renderings were taken from them, since the City's file has RIOS's own latest drawings):
- WTTW, June 3, 2026, "Officials Hold Groundbreaking for $7B Project to Redevelop Area Surrounding United Center": https://news.wttw.com/2026/06/03/officials-hold-groundbreaking-7b-project-redevelop-area-surrounding-united-center
- Chicago YIMBY, May 2026, "The 1901 Project Lands A Tower Crane Permit As Caissons Roll Along": https://chicagoyimby.com/2026/05/the-1901-project-lands-a-tower-crane-permit-as-caissons-roll-along.html
- Chicago Sun-Times, September 18, 2026, "Music venue expected to be centerpiece of $7 billion development project near United Center": https://chicago.suntimes.com/real-estate/2026/09/18/music-venue-expected-to-be-centerpiece-of-7-billion-development-project-near-united-center

Read for the Music Hall's refinement (2026-12-03), nothing else saved: Fox 32, "PHOTOS: First look inside new Music Hall coming to United Center campus" (https://www.fox32chicago.com/news/music-hall-united-center-photos; its gallery's images were not in the page); a web search for the renderings.

Scripts: `music-hall-views.sh` (the stills, through `tools/model-views.mjs`) and `glb-counts.py` (a GLB's triangles, meshes and materials).

## 2026-12-13: lighter ground, landscaping, the Blender bake (Steven's decisions of 2026-12-13)

No new sources were fetched. The landscaping follows the parts of the site that the September 2026 landscape roof plan
and site plan (PD 522, in `private/`, listed above) show as lawn, planting, paving or trees, and the places where they
show trees: the West Park, the park between the garage and the Music Hall, the grove east of the Music Hall, the Monroe
St corridor, and street trees. Where they show nothing, it is invented and marked ASSUMED in the module's header: the
species looks, each tree's place and size, the lawns' and beds' outlines, the terrace's planters and trees, and the
street trees' 9 m spacing. The paving colours (#dedad2 for plazas, #e6e3dc for sidewalks, #e2ded5 for the terrace) and
the Music Hall's roof membrane (#c4c2bd) are Steven's.

Scripts added:
- `views.html`, `views.mjs`: the stills (unbaked from the module; baked from the GLB, with no lights) and the GLB
  exports (`--glb` as is, `--flat` as the bake's input), in headless Chrome. A copy of `tools/model-views.mjs`'s
  harness that uses this droplet's Chrome.
- `bake.py`: the Cycles bake (`blender -b -P model-library/project-1901/refs/bake.py -- model-library/project-1901/stills/project-1901-bake-input.glb model-library/project-1901/parts/project-1901-baked.glb`).
  Its sky, sun, bevel, noise and grime are tools/blender-pano.py's, made for a bake.
- `sheet.py`: contact sheets. `lint-filter.mjs`: lists the linter's JSON issues without the self-pairs (see NOTES-entry.md).

Not used: Google Maps in any form, YoChicago, Mapillary, Nearmap.
