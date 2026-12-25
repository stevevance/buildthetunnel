# Quincy station, CTA Loop elevated (220 S Wells St)

Built 2026-12-25 for Chicago Cityscape's Development Map: the 1897 station as it stands in 2026, exterior only.

- Opened October 1897; architect Alfred M. Hedley. Restored 1985-1988; elevators opened December 14, 2018. From the summary of one web search (it named chicago-l.org, Wikipedia, the City of Chicago and Mass Transit); the pages themselves were not opened.

## Joining the next stretch

| | Value |
|---|---|
| Top of rail | 7.15 m over Wells St, level throughout (State/Lake's model uses 6.62) |
| Track centers | 1.8 m each side of the middle (State/Lake: 1.9); gauge 1.505 m between rail centers |
| North end, middle of the tracks | x 1.75, z -72.0 |
| South end, middle of the tracks | x 4.24, z 58.0 |
| Direction | 1.09 degrees off north: x grows 0.0191 m per metre south |

Local metres round QUINCY_STATION_CENTRE (-87.6338, 41.8787), x east, z south. Both ends are cut square to the line.

## Position: a known offset

OpenStreetMap lies about 2 m west and 0.7 m north of the 2022 LiDAR and 2025 aerial here (canopies and neighboring buildings agree). The model keeps OpenStreetMap's frame, as the basemap does.

## Measured, scaled, assumed

- **Measured (LiDAR):** rail 7.15 m, platforms 8.25, narrow canopies 10.9 to 11.3, wide canopies' ridge 12.4, houses' ridge 13.95, west elevator 13.0, covered ways 10.5, flat covers 11.1. The east elevator reads 12.4 but is drawn 13.0, like the west one.
- **Measured (plan):** canopies, elevators and stairs from OpenStreetMap; house roofs and hips from the aerial; platform ends from LiDAR.
- **Scaled from photos:** posts, brackets, railings, girder depths, house walls, stair covers.
- **Assumed:** bents about 14 m apart and columns 6.3 m from the middle; track centers; mezzanine floor at 4.65 m (from step counts); shallow girders over the passage under the tracks; the houses' street sides; the covered ways' windows; elevator cladding; benches, lamp posts, cabinets; wear.
- **Left out:** signs, lettering, trains, interiors, and the stairs inside the platforms down to the passage.

## Replaces on the basemap

OpenStreetMap ways 1176795970, 1176795971 (canopies), 1176757922, 1176757923 (elevators), and relation 20048626 (the station houses, outer ways 1176757908 and 1176757909).

## Sources

- OpenStreetMap, ODbL, read 2026-12-25. Cook County 2022 LiDAR (ISGS) and 2025 aerial (Cook County).
- refs/street-stairs-2018.jpg: Pi.1415926535, CC BY-SA 3.0, 2018-12-20, https://commons.wikimedia.org/wiki/File:Staircases_to_Quincy_station,_December_2018.JPG
- refs/house-and-canopy-2011.jpg: David Wilson, CC BY 2.0, 2011-08-30, https://commons.wikimedia.org/wiki/File:20110830_18_CTA_Loop_L_@_Quincy_%26_Wells_(6888839329).jpg
- Also used, in private/photos/ (sources.json has the pages): p3 Pi.1415926535, CC BY-SA 3.0; p1 and p2 Rex Babiera, CC BY 3.0; p6 Ben Schumin, CC BY-SA 2.0.

Check: passed, 57,196 triangles, 25 materials; three small flicker warnings (0.15 square metres or less).
