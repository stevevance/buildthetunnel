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
- **From photos:** the southeast corner (block, bands, windows, door, signs), the garage ramp's rods, curbs and gantry, and the trellis.
- **Assumed:** every window, storefront and opening on the Canal St, north and south walls; the wedge's glass front and metal sides; the dock doors; the upper garage openings; rod spacing and ramp supports; steps and planters in detail; planting, furniture, cars and wear. No open photo of the Canal St front was found.
- **Signs:** only those readable in the 2024-02-20 photos (the corner sign, gantry, clearance bar and totem). They name Whole Foods, Bank of America, PetSmart and DaVita Dialysis. No store sign is on the Canal St front: the aerial shows the yellow-barred and navy awnings, not their words.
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
| `private/pack/ortho.jpg` | Cook County 2025 orthophoto | Cook County GIS | Public data | 2025 | Plan, roof, awnings, walks, stalls |
| (read only) | [IL_Cook DSM and DTM 2022](https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_DTM_2022/ImageServer) | Illinois State Geological Survey, Cook County | Public data | Flown spring 2022 | All heights |
| (read only) | [OpenStreetMap](https://www.openstreetmap.org/way/155559112), ways 155559112 and 155559122 | OpenStreetMap contributors | ODbL | Read 2027-01-01 | Outlines, garage entrances |
| (facts only, from search results) | [Pepper Construction's project page](https://www.pepperconstruction.com/project/southgate-market), [Eckenhoff Saunders' page](https://esadesign.com/portfolio/361/) | Pepper Construction; Eckenhoff Saunders Architects | Facts only, no image used | Searched 2027-01-01 | Architect, owner, five levels, 30 ft cable trellis, suspended bridge |

Open sources only: yes
