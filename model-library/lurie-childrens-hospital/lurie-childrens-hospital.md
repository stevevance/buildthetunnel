# Ann & Robert H. Lurie Children's Hospital of Chicago

225 E. Chicago Ave. Built December 22, 2026 for the Development Map: `lurie-childrens-hospital.js`, `.glb` and `.json`. Numbers are in `refs/measurements.json`: meters from 41.89626, -87.62203, x east and y north, heights above the ground (180.6 m NAVD88).

## Facts

- Finished in 2012. ZGF Architects, Solomon Cordwell Buenz (SCB, design architect for the exterior) and Anderson Mikos Architects. Mikyoung Kim designed the Crown Sky Garden.
- Floors: 22 in the architects' stacking diagram (levels 1-12 and 14-22, no 13, plus a mechanical story on top). Publicly 23; OpenStreetMap says 24.
- The Stanley Manne sign is on the ambulance side of the same building's Chicago Ave base. It is not a separate building.
- No planned change to the outside was found. City permits since June 2023 are interior work, elevators, alarms and security. No zoning case turned up in the ordinance table near the site. The planned development ordinance itself was not found or read. The new Downers Grove hospital is a different site.

## Shape

- Two offset towers joined at a white core: a north tower on Chicago Ave and a south tower on Superior St.
- North tower: x -9 to 47.5 above level 12, y -3 to 42. Its top 10 floors overhang the lower floors on the east by about 6 m.
- South tower: x -30.5 to 25.5, y -41.5 to -2.5. A lower wing on its west (x -44.5 to -30.5) stops at 60 m.
- The Crown Sky Garden is the glass-roofed box at the southeast corner (x 31.5 to 45.5, y -42 to -10), roof at 70.4 m. The glass box on Chicago Ave is the northeast end of the same two-story glass band, not the garden.
- The wavy black soffit runs along the east side under that band, from the Chicago Ave box toward the garden.

| Part | Height (m) | From |
|---|---|---|
| Core, highest point | 136.0 | LiDAR; CTBUH 447 ft |
| Helipad deck | 125.4 | LiDAR |
| Top of the glass screen | 122.9 | LiDAR, +/- 0.5 |
| Main roof | 118.7 | LiDAR |
| Top of the precast | 115.4 | LiDAR and photo agree |
| Bottom of the upper precast | 68.9 | photo, +/- 1 |
| Northeast glass box | 55.7 to 69.0 | photo, +/- 1 |
| Sky garden roof | 70.4 | LiDAR |
| Lower precast, 7-column block | 11.0 to 60.8 | photo, +/- 1 |
| Lower precast, single column | 11.0 to 52.0 | photo, +/- 1 |
| West wing roof | 60.1 (north end 65.8) | LiDAR |
| Podium in the gap beside the ADA Building | 12.8 | LiDAR |

## Each side

Columns x rows. The model draws 1,097 windows and 16 gray panels.

| Side | Windows | Grid | Source |
|---|---|---|---|
| North front | 146 | Upper: 9 x 10, glass slot, 1 x 10. Lower: 1 x 8, glass slot, 7 x 10. Two groups of 2 x 2 gray panels | Counted: user's and architect's photos |
| North, set back beside the ADA Building | 105 | South tower 3 x 10; bay beside the core 1 x 7; west wing 6 x 10; return over the drive 1 x 8 | First two counted (Nearmap, architect's photo); last two assumed |
| South front | 222 | Upper: 1 x 10, glass slot, 9 x 10. Lower: 1 x 10, narrow slot, 12 x 10, glass slot, 3 x 8. Two groups of gray panels | Counted: Nearmap, 2020 photo |
| South, north tower beside the inside corner | 40 | 4 x 10 | Counted: Nearmap |
| East | 304 | North tower 8 x 10, glass slot, 1 x 10; south tower 7 x 10; lower floors 10 x 8 and 8 x 8 | Upper counted (Nearmap); lower columns assumed from the spacing |
| West | 280 | North tower 7 x 10 above and 5 x 10 below, then glass; south tower 8 x 10; west wing 8 x 10 | Towers counted (Nearmap, architect's photo); wing: 3 of 8 columns visible |

Gray panels on the south: upper group in columns 2-5, rows 5-8; lower group in columns 8-11 of the 12, rows 6-9. The top three rows of the lower blocks (one on the 8-row blocks) are the dark mechanical level.

Gray panel positions, north: upper group in columns 5-8, rows 5-8 counted from the east end; lower group in columns 2-5 of the 7, rows 6-9. The top three rows of the lower block, and the top window of the single column, are dark (mechanical level).

## Materials and colors

Sampled from the user's overcast December photo, so match again in daylight: precast #c8c1be, glass reflecting sky #a8c8d2, dark teal windows #233436, gray panels #8c8d8f to #6a7889, glass screen #67747e, black finned band #1f272d, columns #a8a8a7. In sun the precast is near white and the glass is green-teal.

At dusk the gray panels' frames glow in colors (`private/architects/scb-Lurie1.jpg`).

## Street level

- Northeast corner: glass lobby two stories high, set back behind large round columns, with a thin flat canopy across the front. The lobby's glass wall curves southwest, so the upper floors cover a drive along the east side.
- Chicago Ave, west part: a teal glass band, metal grid screens, two roll-up doors with yellow headers (ambulance entrance and exit), gray panels between them.
- Chicago Ave: south curb about y 49.6, sidewalk about 8 m, with planting beds, trees and a bus shelter. Superior St: north curb about y -48.9, sidewalk about 8 m, with three long planting beds and trees. Both curbs are read from a shaded orthophoto, +/- 0.7 m.
- Bridges: a curved glass one over Superior St to the Huron-Superior garage (roof 11.3 m); two to Prentice on the east (roofs 11.1 and 26.5 m). OpenStreetMap also has a link from the west wing to the ADA Building.

## Position check

The City's street centerlines and OpenStreetMap's agree within 0.3 m on Chicago Ave, 0.6 m on Superior St and 0.9 m on Mies van der Rohe Way.

OpenStreetMap ids to hide: 47055764 (hospital), 1284384388 (overhang), and if the model draws them, bridges 1081288681, 1081288683 and 1081288685. Keep 47055762 (Prentice), 159142387 (ADA Building) and 47055766 (garage).

`refs/ortho-lidar.py` asks the image servers for a height in degrees' proportion. With a plain meters proportion they widen the box north-south and the picture comes out squashed.

## Left out

Two hospital names and logo at the base, the research institute's name, the hand logo on the northeast glass box, wayfinding signs. The lobby's hanging whales and painted column are inside and are not modeled.

## Assumed

- The lower east side's column counts (10 and 8), the west wing's north side (6) and its hidden middle columns; dark top rows on the west and the hidden north sides.
- The soffit curve's exact line, read by eye from one architect's photo and the 2012 aerial; the black lip's profile; the column under the overhang's south end.
- Window recess 0.74 m, bars 1.15 m wide, fin spacing about 0.78 m, blinds and pane colors.
- The whole Superior St base (glass between plain piers), the second floor crossing the drive, the drive's columns and the lobby glass's exact curve.
- The ADA Building link's height below its roof. It is real: OpenStreetMap maps it, LiDAR puts its roof near 65 m and Nearmap shows it.
- Bridge floors, frames and undersides. Roof heights and outlines are measured.
- Inside the sky garden: round planters, bamboo and trees. The colored walls and artwork are left out.
- Roof pipes, vents, small units, railings and the helipad's struts; exact edges of the green beds.
- Street trees, their species and leaves, shrubs, streetlights and the bus shelter's details. Slight tint differences between precast pieces stand for light aging.

## Model notes

- Origin at the center above, y = 0 at 180.6 m NAVD88. About 87,000 triangles, 36 materials.
- `lurieChildrensHospitalBuildingFootprints(origin)` gives flat closed rings for the hospital, the overhang, three bridges and the ADA link (way 1284384390).
- Helipad letters (its H too), numbers and arrows are left out; the cross and circle are drawn.
- Comparisons with photos are in `private/compare/`.

## Sources

| File | Author, license | Shows |
|---|---|---|
| `refs/commons-aerial-northeast-2012.jpg` | Rotor Guru, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Rooftop_Hospital_Heliport.jpg | Roof, north and east from the air, April 2012 |
| `refs/commons-southeast-2020.jpg` | Alin's Strappy Life with Autism, CC BY 2.0, https://commons.wikimedia.org/wiki/File:A_view_of_the_Simpson_Querrey_Biomedical_Research_Center_at_Lurie_Childrens_Hospital_from_SRALab_(50706718767).jpg | South and east upper floors, sky garden, December 2020 |
| `refs/commons-north-2015.jpg` | hakkun, CC BY-SA 3.0, https://commons.wikimedia.org/wiki/File:Ann_%5E_Robert_H._Lurie_Children%27s_Hospital_-_panoramio.jpg | North side, February 2015 |
| `refs/commons-north-2011.jpg` | Jaysin Trevino, CC BY 2.0, https://commons.wikimedia.org/wiki/File:LurieChildren%27sHospital2011.jpg | North side, June 2011 |
| `refs/ortho-2025.jpg`, `ortho-2025-osm.jpg` | Cook County 2025 orthophoto; outlines (c) OpenStreetMap contributors, ODbL | Roof and streets |
| `refs/lidar-grid.json` | Illinois State Geological Survey, 2022 LiDAR | Heights every 3 m |
| `refs/osm.json` | (c) OpenStreetMap contributors, ODbL | Outlines, bridges, streets |
| `private/nearmap/*.jpg` | Nearmap, for looking only, approved for this model; private. A file named for a compass button shows the opposite side: `north*` the south front, `south*` the north, `west*` the east, `east*` the west | Window counts, roof |
| `private/photos/user-from-mca-plaza.jpg` | The user | North side, December 2026 |
| `private/photos/IMG_5087.jpeg`, `IMG_5088.jpeg` | The user | Lobby and sky garden interiors, July 2018 |
| `private/architects/scb-*.jpg` | SCB's project page, https://scb.com/?p=253; private | North front, dusk aerial, soffit |
| `private/architects/ad-*.jpg` | Nick Merrick, Hedrich Blessing, and the architects' plans, on ArchDaily (909319); private | Northeast view, plans, stacking diagram, sky garden plan |

City street centerlines and permits were read from Chicago Cityscape's copies because the City's data portal did not answer. News and trade pages were used only through search summaries for facts.

**2026-12-22:** brightened at the user's request (whiter precast, lighter glass, a faint glow on both), because the Chicago Ave front is in the map light's shade.
