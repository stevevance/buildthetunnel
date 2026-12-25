# O'Hare Heating and Refrigeration Plant (`ohare-heating-refrigeration-plant`, Development Map)

The black steel and glass Heating and Refrigeration (H&R) Building at Chicago O'Hare International Airport and its three
cooling towers, as they stand in 2025. Module: `ohare-heating-refrigeration-plant.js`. 39,896 triangles, 26 materials.

## Facts

- Architect: Naess & Murphy (later C.F. Murphy Associates); chief designer Stanislaw Z. Gladych, project manager Carter Manny Jr.
  Completed in 1962. North addition 1974 (C.F. Murphy Associates with John Dolio & Associates); west addition 1987
  (the source names no architect). 80,700 square feet in all: 27,410 original, 17,420 north, 35,870 west.
- Cooling towers: South (456) 1994; North (460), given as both 2006 and 2007; East (457; "Southeast" in OpenStreetMap) 2014.
- Found not eligible for the National Register, because of its alterations.
- Future: no source found says it will be demolished. It keeps heating the terminals, and will share cooling with the
  Midfield Cooling Plant from the early 2030s.

## Measured, scaled, assumed

- y = 0 is the plant's own grade, 199.5 m NAVD88. The neighbors have no single datum: each puts its own site's grade on the
  map's flat ground (Terminal 2 apron 199.0 m, Terminal 3 apron 199.2 m, Hilton 197.6 m, Global Terminal curb 197.7 m).
- Measured, 2022 LiDAR: roof 13.9 m, stack tops 24.4 m (the 2025 photo's geometry agrees), decks 9.0, 12.2 and 7.9 m, fan
  ring tops 10.4, 13.9 and 9.5 m, rooftop units, the north dock at 1.3 m.
- LiDAR and aerial positions were moved 0.8-0.9 m west and 0.4 m north to sit on OpenStreetMap's outlines.
- Scaled from the City's floor plan: 62 x 18 window modules, 7.76 m bays, generators 1-8, chillers 1-9, the office core,
  partitions, docks, entrance.
- From photos: five rows of panes, columns in front of the glass, the west wall's two black panels and louver, colors, the
  towers' louvers, stairs and pipes. All four walls are glass.
- Assumed: machine heights and pipe runs indoors, the end walls' column spacing, railings, lamp posts, the small platforms'
  exact places on the east, the number of blades on the fans, the pipe heights on the East tower.
- Left out: trees, the picket fence, cars, signs and lettering, one plywood window seen in 2025, the two substations, the FAA
  antenna building, the guardhouse, the light mast.

## Overlap with the neighbors

None of the six finished O'Hare models draws this plant or a cooling tower. Terminal 3's Concourse L stinger (way 675104517)
passes about 3 m south of the South Cooling Tower; nothing here reaches it.

## Sources (retrieved 2026-12-24)

Wikimedia Commons had no photo of the plant. The Library of Congress search returned nothing readable (two tries).

| File | Source | License | Date | Used for |
|---|---|---|---|---|
| refs/lemay-2025-west-front.jpg | Warren LeMay, https://www.flickr.com/photos/warrenlemay/54600736380 | CC BY-SA 4.0 | 2025-05-17 | West front, stacks, panels, louver, entrance |
| private/ea/ea.pdf | Mead & Hunt for the FAA, "Determination of Eligibility: Heating & Refrigeration Plant", in the Terminal Area Plan Final EA, Appendix G-3, https://www.faa.gov/sites/faa.gov/files/TAP_Final_EA_Appendix_G_3.pdf | Public document, kept private | November 2022, photos 2019 | History, floor plan (fig. 4), all elevations, interior, towers (figs. 37-39) |
| private/pack-lidar/ndsm.npy | Illinois State Geological Survey, Cook County LiDAR | Public | 2022 | Heights |
| private/pack-lidar/ortho.jpg | Cook County orthophoto | Kept private | 2025 | Roof, fans, pipes |
| private/pack-lidar/osm.json | OpenStreetMap contributors | ODbL | 2026-12-24 | Outlines: ways 163500120, 163500125, 163500135, 163500136, 1473994740 |
| (text only) | airport-suppliers.com, "O'Hare's $250m Midfield Cooling Plant Takes Shape" | Facts only | 2026 | The plant's future |
