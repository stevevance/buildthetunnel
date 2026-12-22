# 2800 N. Sheridan Rd

Researched and modeled 2026-12-22 (the building itself isn't built). Numbers: `refs/measurements.json`. The model: `sheridan-2800.js`.

## Status

| Fact | Value | Source |
|---|---|---|
| Council | Both zoning matters passed as substitutes 2026-12-16: SO2026-0027091 (new planned development, App 23117) and SO2026-0027096 (takes the site out of PD 1019, App 23118) | City Clerk eLMS |
| Plan Commission | Approved at the 2026-11-19 hearing | Hearing date: SO2026-0027096. Approval: reported by Urbanize |
| PD number | Not found; blank in the July filing, and the final 0027091 text isn't attached | eLMS |
| Size | 28 stories, 330 ft | Deck elevations; July PD table |
| Homes | 345, 69 affordable (reported mix: 97 studios, 166 one-, 71 two-, 11 three-bedrooms) | City deck via document 4257; mix from Urbanize. July PD maximum: 355 |
| Commercial | 10,000 sq ft retail, 50,000 sq ft fitness club | Document 4257 |
| Parking | 275 cars. Bikes: 350 drawn on the plan, 345 reported | Document 4257, deck p20, Urbanize |
| Schedule | Permits early 2027, start mid-2027, finish mid-2029 | Reported by Urbanize |
| Demolition | Permit 101079259, issued 2026-07-08, wreck a 7-story masonry building | Permits table. Whether it's down is unknown |

Pending: O2026-0030543, a Low Affordability Community designation, in committee since 2026-12-08.

## Which drawings to use

- **Use:** document 4257, the November 2026 draft Plan Commission deck, pages 13-27 (`private/nov/pNN.png`).
- **Out of date:** document 3928, March 2026 (`private/march/`): 303 homes, 324 ft, black metal, balconies, brick podium with an angled corner, smaller garage. It has the only rendering of the pool deck (file 8394; 8397 is the old fitness building).
- **July 2026 PD exhibits** (`private/elms/b983bc59*.pdf`): same massing as November; the source for the printed lot lines.

## Sources

| File | What | Credit and terms |
|---|---|---|
| `private/nov/` | Deck pages 13-27, https://www.chicagocityscape.com/document/4257 | Antunovich Associates; private reference |
| `private/march/` | 12 screenshots, https://www.chicagocityscape.com/document/3928 | Antunovich Associates; private reference |
| `private/elms/` | Clerk attachments and OCR | City of Chicago public record |
| `refs/osm.json` | Buildings and streets | OpenStreetMap contributors, ODbL |
| `refs/lidar-*.csv` | Ground and surface profiles (metres, NAVD88) | ISGS 2022 Cook County LiDAR |
| `private/parcels.txt` | 2025 parcels: 14-28-124-029 (south); -018, -017, -016 (north) | Cook County |

Not retrieved: the full deck. chicago.gov returned 403 and it wasn't pursued:
https://www.chicago.gov/content/dam/city/depts/zlup/Planning_and_Policy/Agendas/cpc_materials/11_2026/2800_N_Sheridan_Rd_PD_and_LPO_CPC_Presentation.pdf

Facts read from articles: https://chicago.urbanize.city/project/2800-n-sheridan,
https://chicago.urbanize.city/post/city-council-approves-development-2800-n-sheridan,
https://chicago.urbanize.city/post/demo-permit-issued-proposed-development-2800-n-sheridan

## Assumed

Level 1 at 181.05 m; lot anchored on its Sheridan side; middle volume's top front is a glass screen before the Level 28 terrace;
metal, precast and glass colors read from renderings; terrace furniture, planting, rooftop units; blank north and west garage walls'
finish (elevations show them plain); sidewalk paving away from the renderings.

## Decisions (the user, 2026-12-22)

- The 12 details are approved, from document 4257 (November 2026). Tier L, up to 110,000 triangles and 45 materials.
- The Level 28 pool deck follows the March 2026 rendering, recolored to the new gray.
- No signs or lettering, including "2800". The Elks Memorial stays a gray map building.
- The drop-off wall gets a few flat color blocks in similar colors, not a copy of the design in the rendering.

## Position check

Frame: the south lot's south-east corner, 193.25 ft along the printed Diversey line, sits on the county parcel's corner
(-87.6394748, 41.9330065), turned 1.48 degrees counter-clockwise. Checked against `m_chicago_roads` (City street centerlines):

| Check | Expected | Found | Difference |
|---|---|---|---|
| Diversey lot line to centerline | 33.1 ft (PD map: 347.08 - 314.00) | 35.8 ft | 2.7 ft |
| Same, to the pavement's painted center on the site plan (p20) | about 35 ft | 35.8 ft | about 1 ft |
| Sheridan lot line to centerline, 100 ft north | 46 ft to the painted center (p20) | 46.3 ft | under 1 ft |
| Same, from half the right-of-way (80 ft scaled from p20) | about 40 ft | 46.3 ft | 6 ft |
| Depth of the two lots plus alley | 314.0 ft | OSM's north neighbor starts at 310.0 to 310.6 ft | 3 to 4 ft |
| West lot line | E 0 | parcel at E -3.0; OSM's west neighbor at E 1.8 to 3.7 | 2 to 4 ft each way |

The City's Sheridan line follows the pavement, which isn't centered in the right-of-way, so the painted center is the fair test there.
The position is good to about 3 ft (1 m).

## Built

What each approved detail became:

1. Three volumes at 330, 314 and 298 ft on the 10-point outline, with dark strips in the two joints. The middle front rises to 314 as
   a glass screen before the terrace. At the back, the terrace level's edge runs on under the amenity rooms (p26).
2. A slab-edge cover at each of the 12 scaled heights, tapered fins at each bay (6 per front, 7 per end wall), and no band above 270 ft.
3. Five blue-gray tones plus a rare warm one; a narrow panel in each bay that changes side every two floors.
4. Precast frames 29.3 ft apart at the street and half that above, with green-black stone bases. The two west bays of Level 2 stand
   open before the dog run (p21, p25).
5. Curved glass, terrace, blades and roof edge, in pieces of 2 to 5 degrees.
6. Ribbed panels, five awnings and planting on the ledge.
7. Lobby glass, and a flat dark canopy round the north-east corner with a wood underside.
8. Glass corner set back under the roof edge, two wide bays, then three narrow ones with fins; the low strip at the north end.
9. Open drop-off with columns; ten flat color blocks in our own arrangement.
10. Long pool, small pool, rooftop room, loungers, tables and planters.
11. Two pools placed from p24, two rows of loungers, planting and glass guards, a green roof on the amenity rooms.
12. Green roofs on the bridge and the podium, dog run, 12 street trees where p20 puts them, planters, 8 tables with green umbrellas.

Compared with p25 (east, south) and p26 (north, west) from straight on; p27 has details, not elevations. That moved the west wall's louvers and
the rooftop room, and added the slab edge at the back of Level 28.

More assumed: every color, as the map's light darkens them; the storefront glass is opaque and tan, standing for lit rooms; door places
and alley doors; bay spacing on the back walls; joints on the blank walls; rooftop units, stair boxes' heights, tables, loungers, tree sizes
and shapes, flowers, dog-run furniture, bollards; the terrace deck at 297 ft; the wood under the canopy; the bus shelter is left out.

The rooftop room is 34 ft deep in p25 and p26 but scales to about 41 ft in p23; the elevations were followed.
OpenStreetMap's neighbors overlap the model by up to 4 ft at the west lot line and 2 ft at the north; the footprints export stays inside them.
Hide way 210686959 only.

The check: see `sheridan-2800.json` for counts. Tier L passed with no flicker.
