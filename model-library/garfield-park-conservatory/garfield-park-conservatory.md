# Garfield Park Conservatory and its gardens

Built 2026-12-23 for Chicago Cityscape's Development Map. 130,710 triangles, 42 materials. 300 N Central Park Ave, Chicago; Jens Jensen, with Hitchings & Co., opened 1908. y = 0 is the street, 183.07 m NAVD88; the building stands about 0.8 m above it.

## Measured

Heights are above the ground at the building, from the 2022 Cook County LiDAR (ISGS surface and bare-earth models).

| House | Height | How it was read |
|---|---|---|
| Palm House | 18.1 m at the ridge | 45 m of straight ridge |
| Fern Room (wide frosted gable) | 10.2 m | the whole ridge; slopes rise 0.49 m per metre |
| Show House and Sugar from the Sun (long vaults) | 9.8 m | ridge and curve over 37 m |
| Desert House (west vault) | 9.8 m | ridge and curve over 17 m |
| Aroid House and Children's Garden (corner pavilions) | 11.8 m; the ends stop at 9.4 m | cross-sections both ways |
| Horticulture Hall | 9.7 m | cross-section over 48 m |
| Growing houses | 4.4 m (west five ridges), 4.0 m (east four) | cross-section |
| Entrance pavilion | 5.8 m; monitor 7.1 m; lantern 9.4 m | cross-sections |
| Head house | 4.8 and 3.9 m | |
| Service building, Monet garden building, garden door | 4.9, 3.4 and 4.2 m | roof medians |

- **Can the LiDAR be trusted on glass?** Yes for 2022: across each roof the median and the 90th percentile are within about 0.3 m on most slopes. Near the ridges, and on the Palm House's shaded sides, some returns are 1-2 m low (they passed through), so the ridges use the 90th percentile. The 2018 surface is noisy, often 2-8 m low, but its highest returns agree with 2022 to 0.2 m at every ridge. No published height was found to compare with.
- Plan: OpenStreetMap way 163779324 and its rooms, moved 1-2 m to Cook County's 2025 aerial. The whole complex is turned 1 degree from north, as the aerial shows.
- Ground levels and the 84 trees' places and heights: 2022 LiDAR. Beds, paths, lily pool, terrace, playground: OpenStreetMap.

## Which sides are seen

- **Seen in photos:** the east front and doorway; the roofs from the east and the west; the west end with its brick garden door, pavilions and window rows; the bluestone terrace; Horticulture Hall's roof and east windows from a distance; the inside of the Palm House, Fern Room, Show House and Desert House.
- **Assumed:** the walls of the growing houses, head house and service buildings; the north wall by the growing houses; the Palm House's north and south foot (drawn like its east side); bar spacing under 1 m; window counts; kinds and places of all plants, the labyrinth's pattern (its place and size are seen), bed layouts in the demonstration garden, benches, planters, the boulders in the fountain, flower colors; light variation from pane to pane.
- **Left out:** the name over the doors, banners, the two bull statues on the north lawn, the parking lots, the 'L' and its station, and OSM way 163779335 (a 270 m row of sheds against the railroad, along the Park District yard; nothing ties it to the conservatory). Included behind: the service building and its link, the small white building, the shed (way 163781600), cold frames, the yard wall.

## Sources

| File in refs/ | Source, author, license | Took from it |
|---|---|---|
| drone-2018-front, -roofs, -gardens, -back.jpg | Frames of [Flyover above Garfield Park Conservatory](https://commons.wikimedia.org/wiki/File:Flyover_above_Garfield_Park_Conservatory.webm), 2018-06-21, CC BY 3.0, by its uploader (named on that page) | Roof shapes, glass, ribs, vents, monitor, garden door, gardens |
| front-2007.jpg | [Richie D., Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Garfield_Park_Conservatory_Structure.jpg), CC BY 2.0 | Steps, lamps, doorway, planters |
| front-2013.jpg | [Teemu008](https://commons.wikimedia.org/wiki/File:Conservatory_(10514254985).jpg), CC BY-SA 2.0 | The front after the glass was replaced |
| palm-house-2024.jpg, desert-house-2024.jpg | [Zeddawg02](https://commons.wikimedia.org/wiki/File:Garfield_Park_Conservatory_-_March_2024_(1).jpg), CC0 | Planting and glass seen from inside |
| osm.json | OpenStreetMap contributors, ODbL | Plan and grounds |
| lidar.py, fetch_rasters.py, site_data.py | Scripts: the ISGS and Cook County services they read are named inside | Heights, ground, trees |

In `private/`: Cook County's 2025 aerial, the LiDAR rasters, and Eric Allix Rogers's Flickr photos (used with permission; looked at for the front and the planting, not copied). A Commons photo named "Garfield Park Conservatory exterior" (2022) shows Indianapolis's conservatory and wasn't used. No Google, Street View or Nearmap image was used.
