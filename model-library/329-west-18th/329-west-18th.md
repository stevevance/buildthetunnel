# 329 West 18th Street

Ten-story concrete-frame loft building on the west bank of the South Branch, at the south side of the 18th Street bridge, as it stands in 2026. Module `329-west-18th.js`, builder `buildWest18th329`.

## Notes

- **Level:** y = 0 is Lumber St grade, 179.8 m NAVD88. The river wall and its bushes go down to y = -3.9; `{ belowGrade: false }` stops them at 0. 18th Street's viaduct deck meets the north wall at about y = 6.4, so everything below that on the north side is hidden from the street in reality.
- **Date and use:** the County gives 1911; a commercial listing gives 1913. No source found for the architect, first owner or first use.
- **Measured (2022 LiDAR, OSM, 2025 aerial):** outline, with the north wall 0.6 m and the south wall 1.1 m south of OSM's; roof deck 37.7 m, parapet 38.8 m; middle penthouse 5.8 m wide and about 2.5 m high; the taller box at its north end; five square roof units.
- **Scaled from photos:** bands at 9.5 and 34.0 m, seven 3.5 m stories between them, bays, windows, river-wall openings, banner.
- **From older photos, may have changed:** the 18th Street front and its vehicle doors (1990s); the south front (2011, and the 1990s for its east part and ground-floor doors); the two plain north bays on Lumber St (1990s).
- **Assumed:** the dock and rolling doors inside the Lumber St arcade; small roof units, pipes and the shapes of the penthouse's equipment; which lights are boarded, louvered or have air conditioners; stains, repairs, brick size; exact shapes of bushes and rubble.
- **Banner:** the leasing banner in the 2026 photo is off by default, because it's a temporary ad with a phone number; `{ banner: true }` hangs it. The stills were made with it on; the GLB has it off.
- **Left out:** the viaduct, bridge, bridge house, parking lot, vehicles, chain-link fence, the 1990s fire escapes (gone in later photos), and a 2011 banner on the Lumber St front (not confirmed today).

## Sources

OpenStreetMap contributors (ODbL), way 210537369. ISGS `IL_Cook_DSM_2022` and `IL_Cook_DTM_2022`, sampled by `refs/measure.py`. Cook County 2025 orthophoto, `refs/ortho-2025.jpg`. Photos, all on Wikimedia Commons (`https://commons.wikimedia.org/wiki/File:<name>`):

| File in refs/ | Commons name | Author, license, date | Used for |
|---|---|---|---|
| river-2026.jpg | Chicago, Illinois (2026) - 081.jpg | Another Believer, CC BY-SA 4.0, 2026-09-24 | river front, banner, levels |
| river-2024.jpg | Chicago River from Ping Tom Memorial Park, 19th Street, Chinatown, Chicago, IL (54839692155).jpg | Warren LeMay, CC BY-SA 4.0, 2024-06-20 | north half, base, planting |
| north-river-2024.jpg | Canal Street Railroad Bridge from 18th Street, February 2024.jpg | PAUL GAVINGER, CC BY 2.0, 2024-02-06 | south half, window detail, color in sun |
| lumber-2024.jpg | Amtrak train crossing the Canal St Railroad Bridge - Chicago, IL - February 2024.jpg | AlphaBeta135, CC BY 4.0, 2024-02-17 | Lumber St front, arcade, dumpsters |
| southwest-2011.jpg | Canal Street railroad bridge.jpg | Marcin Wichary, CC BY 2.0, 2011-04-30 | south and Lumber St fronts |
| haer-aerial-ne.jpg | LOOKING WEST SOUTHWEST, 18th STREET BRIDGE AT RIGHT ... (HAER ILL, 16-CHIG, 152) | Historic American Engineering Record, public domain | 18th Street front, corner, roof |
| haer-aerial-sw.jpg | LOOKING EAST NORTHEAST, CANAL STREET BRIDGE IN FOREGROUND ... (HAER ILL, 16-CHIG, 152) | same | Lumber St and south fronts, roof |

The 1913 date is from a search summary of a commercial listing, read for the fact only; its photos were not opened. The Assessor's photo wasn't available.
