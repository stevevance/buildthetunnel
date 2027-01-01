# Southgate Market

Made: 2027-01-01. Last changed: 2027-01-01.

1101 S Canal St, Chicago: a five-level shopping center with parking on its roof, on the east side of Canal St between Taylor St and Roosevelt Rd. Designed by Eckenhoff Saunders Architects for JPS Interests, built by Pepper Construction. The model shows it as it stood in 2024-2025, with the parking deck joined to its south wall.

## Elevation

`y = 0` is the Canal St sidewalk at the main entrance, 182.6 m NAVD88. **On a flat map at 180.8 m (the base of `canal-street-viaducts`), lift it 1.8 m.**

| Place | NAVD88 (m) | y (m) |
|---|---|---|
| Canal St sidewalk at Taylor St | 183.9 | +1.3 |
| Canal St sidewalk at the main entrance | 182.6 | 0 |
| Canal St sidewalk at the south end | 181.3 | -1.3 |
| Raised walk, shops' floor, parking deck | 184.35 | +1.75 to +1.8 |
| Taylor St at the top of the garage ramp | 186.3 | +3.7 |
| Garage ramp, highest part | 190.4 | +7.8 |
| Amtrak yard behind (east) | 178.0 | -4.6 |
| Roof deck | 199.55 | +16.95 |

The yard drive, docks and lower service road are below the map's flat ground once lifted (-2.8 m). `rim: true` adds plain walls round them up to that ground.

## Notes

- **Measured** (LiDAR, aerial, OpenStreetMap): the plan, roof deck, parapet, entrance wedge, stair heads, wells, sunken roof ramp, awnings, canopies, raised walk, garage ramp, service road, parking deck and its ramps, tree and light positions. About 0.2 m in height, 0.5 m in plan.
- **Measured from Steven's photos,** by solving each camera's position against the plan (within about 4 pixels of 2000 for the 2016 photo, 6 for the 2011 corner): the bands at +7.2 to +7.8, +12.6 to +13.2 and +16.2 to +16.8 m, the parking openings, the awnings, the shop glass, the terrace and the garage beam.
- **The southwest corner's cut** is 4.7 m long in the 2011 photo and the LiDAR; OpenStreetMap draws it 6.9 m. The model follows the photo; the exported footprint keeps OpenStreetMap's outline.
- **The 2011 photos show the southwest corner:** the drive comes in from Canal St, under the west edge of the parking deck, just south of the building. The garage ramp to the roof is at the other end of the south wall.

### What each wall rests on

| Wall | Rests on |
|---|---|
| Canal St, north of the wedge | 2016 photo: all of it |
| Northwest corner | 2016 photo: two of its three panes, bands, sign. Its third pane and the glass below the awning at the north edge are assumed |
| Entrance wedge | 2016 photo: north side's ribbed metal and glass slice, west side's fins, canopy edge. Assumed: south side (same metal), doors, the front steps' exact place |
| Canal St, south of the wedge | 2011 photo: the south end, seen at a steep angle (stripes, band, louver, black awnings, shop glass). Aerial and LiDAR: the awnings and the roof-edge planter's ends. Assumed: the lower planter and opening, the doors, and the glass behind the yellow awnings |
| Southwest corner, terrace, steps | 2011 photo, up to about +9 m. Assumed above that, as on the northwest corner |
| South wall, west 20 m | 2011 photos. Assumed: the height and exact place of the Whole Foods sign |
| South wall, middle and east | Aerial: canopy, roof-edge planter. Assumed: the blank block, entrance glass and lower planter |
| Garage entrance | 2011 photos. Assumed: the south end of the opening (about 12 m in all) |
| Southeast corner, east wall | 2024 photos, unchanged. The dock doors and upper garage openings are assumed |
| North wall, northeast corner | Assumed: blank striped block and bands on the north; the corner is unchanged |

- **Assumed elsewhere:** rod spacing and ramp supports, planting, furniture, cars and wear.
- **The east side's upper band** is still at +12.4 m, 0.5 m lower than the one measured on the west, so the two don't line up at the southeast and northeast corners. The 2024 photos it came from weren't re-measured.
- **Signs:** store names only where the store is still there (checked 2027-01-01): LA Fitness, Visionworks, Whole Foods Market and PetSmart hold current City licenses. Marshalls' license ended 2026-12-15, but so did every Marshalls license in Chicago, and marshalls.com lists this store (no. 1095) with its hours, so it counts as open. Starbucks (lapsed 2021) leaves a blank board; the DSI panel on the garage beam is blank. Michaels (lapsed 2022) is left off. The directional signs over the garage lanes are blank. The corner sign, gantry, clearance bar and totem are as in the 2024 photos.
- **The parking deck** (OpenStreetMap way 155559122) is included: it's raised 3.5 m, the garage ramp lands on it and the south entrance opens onto it. `parking: false` takes off its cars, stall lines and lights.
- **Taylor St's ramp** east of Canal St is included, because the garage ramp leaves from it. `taylor: false` takes it off.
- **Left out:** Bank of America, White Palace Grill, and the yard's tracks.

## Sources

| File | Source | Author / publisher | License | Date | Shows; used for |
|---|---|---|---|---|---|
| `refs/lemay-54193556661-southeast-corner.jpg` | [Flickr 54193556661](https://www.flickr.com/photos/warrenlemay/54193556661/) | Warren LeMay | CC BY-SA 2.0 | 2024-02-20 | Southeast corner: block, bands, windows, signs, ramp |
| `refs/lemay-54192653047-garage-ramp.jpg` | [Flickr 54192653047](https://www.flickr.com/photos/warrenlemay/54192653047/) | Warren LeMay | CC BY-SA 2.0 | 2024-02-20 | Garage ramp, rods, trellis, gantry |
| `refs/lemay-54192653512-corner-above.jpg` | [Flickr 54192653512](https://www.flickr.com/photos/warrenlemay/54192653512/) | Warren LeMay | CC BY-SA 2.0 | 2024-02-20 | Upper windows and bands |
| `refs/lemay-54193557331-yard.jpg` | [Flickr 54193557331](https://www.flickr.com/photos/warrenlemay/54193557331/) | Warren LeMay | CC BY-SA 2.0 | 2024-02-18 | Yard drive, fence, lights |
| `private/steven/canal-front-north-end-2016-02.jpg` | Steven Vance, own photo, private | Steven Vance | Private, not published | 2016-02 | Canal St front north of the wedge, and the wedge: stripes, bands, louver, navy awnings, parking opening and planters, glass and fins, rails, signs |
| `private/steven/south-corner-starbucks-2011-05.jpg` | Steven Vance, own photo, private | Steven Vance | Private, not published | 2011-05 | Southwest corner: tall glass, black awnings, terrace, steps, ribbed base, planters, boxed-out louver, south wall's west end |
| `private/steven/garage-entrance-2011-05.jpg` | Steven Vance, own photo, private | Steven Vance | Private, not published | 2011-05 | Garage entrance: beam, tapered column, sign places |
| `private/pack/ortho.jpg` | Cook County 2025 orthophoto | Cook County GIS | Public data | 2025 | Plan, roof, awnings, walks, stalls |
| (read only) | [IL_Cook DSM and DTM 2022](https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_DTM_2022/ImageServer) | Illinois State Geological Survey, Cook County | Public data | Flown spring 2022 | All heights |
| (read only) | [OpenStreetMap](https://www.openstreetmap.org/way/155559112), ways 155559112 and 155559122 | OpenStreetMap contributors | ODbL | Read 2027-01-01 | Outlines, garage entrances |
| (read only) | [Business Licenses](https://data.cityofchicago.org/d/r5kz-chrr) | City of Chicago | Public data | Read 2027-01-01 | Which stores are still licensed at 1101 S Canal St |
| (facts only, from search results) | [Pepper Construction's project page](https://www.pepperconstruction.com/project/southgate-market), [Eckenhoff Saunders' page](https://esadesign.com/portfolio/361/) | Pepper Construction; Eckenhoff Saunders Architects | Facts only, no image used | Searched 2027-01-01 | Architect, owner, five levels, 30 ft cable trellis, suspended bridge |

Open sources only: yes
