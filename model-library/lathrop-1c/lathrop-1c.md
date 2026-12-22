# Lathrop Homes Phase 1C (built 2026-12-21)

Seven 1938 apartment buildings being renovated and one new five-story building (S-102, 2740 N Hoyne), south of Diversey Parkway between the river and Damen Avenue, Chicago.

## Which buildings

S- numbers are the City's (permits and PD 1315). Footprints are OpenStreetMap; heights are the 2022 LiDAR, above the ground at the walls.

| Building | Address | OSM way | Roofs | Permit |
|---|---|---|---|---|
| S-01 | 2731-2759 N Leavitt, 2041-2049 W Diversey | 209884667 | 10.0 m, raised parts 12.7 m | 101055535, 71 apts |
| S-02 | 2750-2768 N Hoyne, 2029-2035 W Diversey | 209884866 | 9.8 m, raised 12.5 m, south wing 5.7 m | 101055536, 49 apts |
| S-04 | 2633-2667 N Hoyne | 209883807 | 5.7 m | 101055537, 18 apts |
| S-05 | 2601-2631 N Hoyne | 209883481 | 5.7 m | 101055538, 16 apts |
| S-06 | 2600-2618 N Hoyne | 209883428 | 9.8 m, raised 12.5 m, north wing 5.7 m | 101055539, 40 apts |
| S-07 | 2628-2662 N Hoyne | 209883993 | 5.7 m | 101055540, 16 apts |
| S-08 | 2664-2704 N Hoyne | 209884098 | 9.8 m, raised 12.4 m | 101055541, 40 apts |
| S-102 (new) | 2740 N Hoyne | none | see below | 101055542, 59 apts |

- Being demolished: 209884810 (2742-2748; S-102 goes here), 209884242 (2706-2740; Parking Area 1), 209883612 (OSM 2628-2646, the City's 2620-2626; Parking Area 2).
- Not in Phase 1C: S-03 and S-101 east of Hoyne, the Water's Edge senior tower (209884195). OSM's old 2739-2745 and 2747-2759 N Hoyne ways are earlier-phase sites.
- The powerhouse (S end, OSM 209883435, 2567 N Hoyne, permit 101055499) is in the same work area, but the bond ordinance says it isn't part of "the Project". Roofs about 17 and 19 m, stack at least 52 m by LiDAR.

## New building, S-102

From PD 1315 exhibits 5 and 5A-5D (Jan. 31, 2025). Architect of record on the permit: Thomas Kerwin (bKL).
- L-shaped: 121 ft 4 in along Hoyne, about 194 ft deep (scaled). Footprint in `refs/measurements.json` traced by eye, good to about 1 m (redone 2026-12-22).
- Floor levels: 0, 14'-1", 23'-9", 33'-5", 43'-1"; roof slab 52'-9"; 59'-7" is labelled top of brick at parapet, but scaled it matches the elevator overrun. Scaled: main parapet about 54-55 ft, the north part steps down to a fourth floor at about 45 ft, which looks set back behind a three-story front about 34 ft high (read from exhibit 5A).
- Labels: multi-tone brick blend; brick with projected courses; limestone or cast stone entry frame; aluminum windows; aluminum storefront entry door; solid brick screen.
- Unknown: brick and window colors, roof surface and equipment. The drawings are black and white and predate the permit by 18 months.

## Measurements

`refs/measure.py` writes `refs/measurements.json` (footprints, heights, raised roof parts, S-102) and `refs/lidar-height-2022.png`; `refs/ortho_osm.py` draws the aerial overlay. Both read `private/osm.json` (Overpass, 2026-12-21).
Raised parts are flat: big ones about 80-170 m2 (read as a fourth floor, though the permits say 3 stories) and small ones about 4 x 5.5 m (read as stair heads, some set at 45 degrees). Those readings are inferred.
Request the image services with cells square in degrees, or they widen the box and shift everything.

## Images

| File | URL | Author, license, date | Shows / used for |
|---|---|---|---|
| refs/lathrop-homes-2012-alanscottwalker.jpg | https://commons.wikimedia.org/wiki/File:Lathrop_Homes.JPG | Alanscottwalker, CC BY-SA 3.0, 2012-06-08 | A tall and a two-story building, boarded up; exact buildings not identified. Brick, corner bands, white door surrounds, balconies |
| refs/ortho-2025-osm.jpg | CookOrtho2025, gis.cookcountyil.gov | Cook County, 2025 | Roofs, courts, trees, with OSM outlines |
| refs/lidar-height-2022.png | IL_Cook_DSM_2022 and DTM_2022, data.isgs.illinois.edu | Own plot of ISGS data | Heights; S-102 outline in red |
| private/pd1315-ex5-s102-site-plan.jpg, private/pd1315-ex6-south-site-plan.jpg, private/s102-elevations-sheet.jpg, private/pd1315-ex5a-east-closeup.jpg | https://gisapps.chicago.gov/gisimages/zoning_pds/PD1315.pdf (PDF pages 9-14) | City of Chicago / Lathrop Community Partners, Jan. 31, 2025, not openly licensed | Site plans and S-102 elevations |

Facts only: bond ordinance SO2026-0024082 (eLMS), City building permits, Sun-Times (2026-12-14), REjournals, Building Design+Construction, Chicago YIMBY (2026-04).
Refused: Living New Deal photos, chicago.gov CDC staff report and environmental page, SAH Archipedia. NPGallery's nomination PDF is a one-page placeholder.

## Stage

Permits issued July 14 to August 4, 2026; ceremonial groundbreaking December 14, 2026; completion expected summer 2028. No wrecking permit for the three demolitions was found in our permits table.

## Added 2026-12-21: approvals and new references

The user approved the detail list (all eight buildings, tier L), the powerhouse with its smokestack, and these private references for this
model only. They're in `private/` (gitignored): looked at, never copied into the model or the repo.

- `photos/`: 14 of the user's own photos. 2011-04-27: the powerhouse and stack from the Damen bridge. 2020-04-05 and 2026-04-09_12-50: finished
  buildings of the earlier phases. 2020-12-20 and 2026-04-09_12-53-22: buildings before renovation (the latter is the shared courtyard between S-01
  and S-02 from Diversey, boarded up). 2024-11-12: the powerhouse and stack, close. 2025-09-09: a renovated corner with banded brick.
- `living-new-deal-walker-2024-sheet.jpg`: Richard A Walker, 2024, via livingnewdeal.org ("Creative Commons", no version). The best guide to the
  renovated look: banded brick on the entrance bays and corners, pale stone door surrounds, small round windows high on the entrance bays,
  multi-pane dark windows in singles and pairs, a half-basement row, pale coping, roof railings on some; on a two-story row, paired doors in
  stone surrounds with round stone medallions between. Also two archive photos, one an aerial of the whole site when new.
- `nearmap-angled-{n,s}-{north,south,east,west}.png`: Nearmap, 2026-03-09, the north and south halves of the site (no s-east). "north" means the camera
  looks north.
- `bkl-s101-neighbor-sheet.jpg`: bKL's own page (photos by Tom Rossiter) of S-101, its finished building next door (2019). Not S-102: a guide to the
  architect's brick, trim and windows only.

## The model (2026-12-21)

`lathrop-1c.js` builds it from `parts/plan.js`, which `refs/make_parts.py` writes (needs shapely, numpy and Pillow): each footprint split into parts by roof
height, the walls that show, door places, grounds and tree places. Edit the script, not the data. About 141,000 triangles, 16 materials, tier L.

- `buildLathrop1c({ THREE, origin, parking = true, powerhouse = true })`. The Development Map passes `parking: false`: the two lots, their drives and
  the lots' trees go, and lawn shows instead.
- `lathrop1cBuildingFootprints(origin, { powerhouse })`: the seven 1938 buildings, S-102, the powerhouse, and the three buildings being replaced
  (OSM 209884810, 209884242, 209883612). `lathrop1cSite(origin, { powerhouse })`: the ground drawn. Also `LATHROP_1C_CENTRE` and `LATHROP_1C_BBOX`.
- Not drawn: S-03, S-101, the senior tower on Leavitt, streets and public sidewalks.

Measured: the 1938 and powerhouse outlines (OSM); roofs at 5.7, 9.8 and 12.5 m, stair boxes, the powerhouse's roofs at 5.3, 17 and 19.3 m, and the places
and heights of 120 trees (2022 LiDAR; tops above 6 m, trunks nudged off walls and walks). From PD 1315's drawings: S-102's outline (about 1 m), window columns, roof steps, floor
levels, belt course at the fourth floor, stepped roofs, elevator tower at 18.2 m, the square lawn, courts and lots (scaled by eye).

Assumed:
- **1938 buildings:** window columns about 2.75 m apart and their sizes; which bays have doors; that a banded entrance bay stands under each stair box that
  touches a wall (S-08's two entrances have no stair box); balconies on 10 of the 17 entrances; roof railings on S-01, S-02, S-06 and S-08 (the photos
  show them on finished buildings of earlier phases); door pairs about every 10 m on the two-story rows; grime and repair patches; white roof patches' shapes.
- **S-102:** brick, stone and window colors (like S-101); how far windows are set back; doors' look; white roof and all rooftop units.
- **Powerhouse:** 57 m stack, scaled from two photos to about 3 m (LiDAR gives at least 52 m); window sizes and counts on the north and west walls;
  openings drawn glazed, no graffiti; garage door.
- **Grounds:** most walks' exact lines, shrubs, young trees, benches, lamps, lot stripes and islands, pavers.

Private photos and drawings were looked at beside the model, never copied into it. Brick, windows, doors, roofs and leaves are painted in code.

## S-102 redone from the elevations (2026-12-22)

The first version spaced S-102's windows by rule and had its south side inside out. It now follows exhibits 5 and 5A-5D column by column (`FACES` in the
module, the boxes under `N3,N4,N5,NE` in `refs/make_parts.py`):
- **Roof steps:** five-story bar (top 16.7 m); four-story strip along the south of the west end, 9.7 m wide and 2.5 m deep (13.8 m); four-story north wing,
  11 m wide (13.8 m); three-story front east of it, 5.2 m deep (10.7 m); elevator tower, 7.7 x 8.3 m (18.2 m).
- **South side:** the elevator tower and the west end stand forward; the long wall between them is set back 4 m and 2.5 m from them.
- **East side:** the five-story part right of the entrance bay is 8.2 m wide with one column and a pair; one brick screen, under the single column.
- **Site plan against elevations:** the massing agrees within about 0.3 m. They differ on doors: the plan has an entry on the west side of the north wing,
  where 5C faintly shows a wide window (drawn as a glazed door, from the plan); 5B has a door in the north side near the wing that the plan doesn't mark (drawn).
- **Still approximate:** 5B, 5C and 5D print the walls that stand back very faintly, so their windows are good to about 0.2 m, and glazing bars are simplified.
- Trees the LiDAR shows within 5 m of the new walls are left out.
