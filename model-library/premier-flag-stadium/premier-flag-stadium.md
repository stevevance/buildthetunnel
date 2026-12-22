# Premier Flag stadium

Proposed interim, open-air flag football stadium for up to 4,500 people at 1229 W Concord Pl, Chicago (PD 1438), designed by Populous, for the 2027-2029 seasons. Built 2026-12-21: `premier-flag-stadium.js`, 86,312 triangles, 27 materials. See "Notes" at the end.

## Files

| File | What it is |
|---|---|
| `refs/measure-plan.py` | Registers p. 8 to OpenStreetMap, solves the two cameras on p. 9, writes the JSON. Run with a Python that has numpy (`/opt/homebrew/bin/python3.11`) |
| `refs/plan-measurements.json` | Outlines in local metres (x east, z south of -87.6600, 41.9132), registration residuals, height readings, tents, fences, kiosks |
| `refs/heights-assumed.json` | Low, use and high for each height |

## Measured

- **Page 8 isn't true north up.** It is turned 6.6 degrees clockwise. Use the transform in the JSON. Scale 0.295 m a pixel; error 0.9 m RMS, 1.6 m at worst, against 12 points (turf field, pickleball courts, the base of 1229).
- Page 11 is within about 1 degree of true north, but its proportions differ: outlines from p. 8 land up to about 6 m off on it. Trust p. 8 for position and p. 11 for what each part is.
- Field 90 x 36 m as registered; probably 100 x 40 yards (91.4 x 36.6 m).
- Bowl about 146 m across the corners. West deck with its stand 93 x 32 m; hospitality structure 60 x 16 m; each video board about 18 m wide.
- Ground 179.3 m NAVD88 and flat within about 0.5 m (2022 LiDAR); river surface 175.6 m.

## Assumed

- **Every height** (`refs/heights-assumed.json`), from the massing cameras, which fit the ground within about 4 px.
- The deck's massing neighbors don't match LiDAR, so they weren't used for scale: 1229 W Concord reads about 35 m there and 44.5 m in LiDAR; 1700 N Throop reads 7-8 m there and 5.1 m in LiDAR.
- All colors and materials. The deck pages are plain white massing.

## Leave out

- 1229 W Concord (OSM way 1008965202), the turf field and pickleball courts west of Throop, and the firehouse.
- Subarea E's 244 parking spaces: a builder option, on by default, that the map turns off.
- No OSM building stands inside the fence, so `replaces` has nothing to list there.
- `marcey-1840` is across the river. `foundry-park` is upstream to the north; check its southern edge when the model is placed.

## Sources

| File or page | Source | Author | License | Date | Shows | Taken from it |
|---|---|---|---|---|---|---|
| `private/cpc-2026-12-17-p08-siteplan-aerial.png` | [Plan Commission deck](https://www.chicago.gov/content/dam/city/depts/zlup/Planning_and_Policy/Agendas/cpc_materials/12_2026/3_1229_W_Concord_Pl_PD_1438_CPC_Presentation-Draft-External.pdf), p. 8 | Applicant, for the City's Plan Commission | Copyrighted; public document | Draft 2026-12-10 | Plan on an aerial | All outlines |
| `private/cpc-2026-12-17-p09-massing.png` | Same, p. 9 | Same | Same | Same | Massing from northwest and southeast | Heights, forms |
| `private/cpc-2026-12-17-p11-siteplan.png` | Same, p. 11 | Same | Same | Same | Labeled site plan | Names of compounds, seat blocks, gates |
| `private/cpc-2026-12-17-p06.png` | Same, p. 6 | Same | Same | Same | Subareas | Context |
| OpenStreetMap | openstreetmap.org, by Overpass | Contributors | ODbL | 2026-12-21 | Streets, courts, buildings | Registration |
| Cook County LiDAR 2022, DTM and DSM | Illinois State Geological Survey | ISGS, Cook County | Public | 2022 | Ground and roofs | Ground level, neighbors |
| [Sun-Times, 2026-12-08](https://chicago.suntimes.com/bears/2026/12/08/nfl-backed-flag-football-league-plans-to-build-stadium-in-lincoln-yards) | Facts only | Sun-Times | - | 2026-12-08 | - | Populous, temporary venue, suites, club seats, lights for night games |
| [Sun-Times, 2026-12-17](https://chicago.suntimes.com/real-estate/2026/12/17/edgewater-synagogue-emanuel-project-chicago-plan-commission) | Facts only | Sun-Times | - | 2026-12-17 | - | $30 million, through the 2029 season, first season from June 18, 2027 |
| [Sports Video Group](https://www.sportsvideo.org/2026/12/08/premier-flag-names-chicago-home-of-inaugural-season-stadium-planned-at-lincoln-yards/) | Facts only | SVG | - | 2026-12-08 | - | Populous; suites |
| `private/populous-southeast-view.jpg`, `private/populous-northwest-view.jpg` | Sharper copies of page 9's two views, supplied by the coordinator | Populous | Copyrighted | December 2026 | Massing, uncolored | Corner blocks, canopies at both ends, the stairs by the northwest tower, tents and tables |
| `refs/nassau-cricket-stadium-cc0.jpg` | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Nassau_County_Cricket_Stadium_-_IND_v_IRE.jpg) | NCanny2 | CC0 | 2024-06-05 | Populous's modular cricket stadium, New York | White hospitality pavilion and rails, bare metal seating, a black screen |
| `refs/london-2012-stadium-cc-by.jpg` | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Olympic_Stadium_(London),_3_August_2012.jpg) | los_bandito_anthony | CC BY 2.0 | 2012-08-03 | Populous's London 2012 stadium | White structure, a rhythm of tall wall panels |
| [Populous project page](https://populous.com/projects/nassau-county-international-cricket-stadium) | Facts only | Populous | - | 2024 | - | Reused modular grandstands; it says nothing about color |

The rest of the deck (elevations, sheets A301, A310 and A311) wasn't seen: one scripted download returned 403.

## Added 2026-12-21: the full presentation

The user supplied the whole PDF (`private/cpc-2026-12-17-presentation.pdf`, 16 pages, the draft of 2026-12-10). Page 12 is a section through
the east stand, field, west stand and three-tiered structure: `refs/section-heights.json` has the heights read off it, and they replace the
assumed ones. Page 14 says seating, structures, flooring and fencing are rented systems, mostly steel and aluminum, with a hybrid grass
field. Page 15 (lighting) is blank: "Pending submission from applicant". No page gives colors.

## Notes

- Builder option `fanArea: false` draws the stadium alone (with its video boards and light poles).
- **The east stand's back** follows Populous's southeast view: the upper rows lean out over open ground, with closed panels underneath. Page
  12's section shows a solid wall to the ground there instead. The user chose the view on 2026-12-21.
- Numbers in the module are in the field's own frame, turned 29.12 degrees from true north; the turn is baked into the meshes.
- **Page 12's section looks south, not north.** It has the east stand on the left, and its video board sits exactly where page 8 puts the
  south one. So the three glass boxes, the 5.4 m deck and the two low openings it shows belong to the south stand. Page 9 shows three
  similar canopies and two openings at both ends, so the model has boxes, a 5.4 m deck and two entries at both.
- The fence is 72 m from `foundry-park`'s site at the closest point; nothing overlaps.

### Assumed

- All colors: white base, light-blue panels in three shades, red for stair towers, gates, thin deck edges and board frames, aluminum seats.
- Light poles: four, 30 m, one near each corner. The City's lighting page is blank.
- Stair towers 10.6 m tall with windows (page 9 reads about 11 m); the east blocks' stairs' direction, and a second stair off the west deck's south side.
- The overhang's depth (5.2 m), its underside's height (4.3 m rising to 6.7 m) and its panels. No supports are drawn, as in the view.
- Row depths and rises (fitted to the section), seat spacing, aisles, and the entries' exact rows. The seat count isn't matched to 4,500.
- The corners' decks at 4.9 m; page 9 alone reads 5 to 6 m there. Panel widths, rails, mullions, windows and doors.
- The hospitality building's balcony, and the air handlers at its foot.
- The fence's north side, between the stadium and the support compounds. The deck has no single line there.
- Both gates' exact places and design, the turnstiles, the paved loop's line (after page 11) and the paving's colors.
- Bars' colors and fittings, tents' peaks, tables, umbrellas, west-deck canopies' size, team benches, field markers, darker end zones.
- Trees in planters along the fence and on the entry plaza.

### Left out

The support compounds, their fences and tents; the flat sheet behind the south video board; the small power compound and its fence at the
Concord cul-de-sac; 1229 W Concord, the firehouse, the turf field, courts and parking.

### Stills

`stills/`: 1 aerial from the southwest, 2 the Concord gate, 3 the fan area, 4 the hospitality building, 5 the northwest tunnel and ramp, 6 and 7
page 9's two viewpoints, 8 Throop St, 9 under the east overhang. All in the Development Map's light.
