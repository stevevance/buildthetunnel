# The Reed at Southbank

Made: 2027-01-01. Last changed: 2027-01-01.

234 W Polk St, Chicago: a 41-story residential tower on the east bank of the South Branch, designed by Perkins&Will for Lendlease and finished in 2023. It has 440 homes: rentals on floors 9-22 and condominiums on 23-41, over a lobby, a garage and an eighth-floor pool deck. The model shows the building as the City approved it in 2021, with the roof, decks and grounds as the 2025 aerial shows them.

## Dimensions

| Part | Height above the lobby floor | Size |
|---|---|---|
| Podium | +9.5 to +21.4 m | 61.9 x 40.2 m |
| Tower, floors 9-41 | +26.3 to +127.1 m (417 ft) | 61.9 x 21.5 m, 0.5 m past the podium on the river side |
| Metal screen round the roof plant | +132.3 m (434 ft) | 45.9 x 16 m |
| Top of the lift overrun | +136.0 m (446 ft 2 in) | 7.7 x 7.8 m |

The 2021 approval gives 446 ft 2 in. Reports of the topping out gave 136.2 m (447 ft). Other published figures are 440 ft and 451 ft; the drawing's height is used.

## Elevation

`y = 0` is the drop-off court at the foot of Polk St, 178.65 m NAVD88. Polk St falls toward the river here, so **true height on a flat map at 180.8 m is a lift of -2.15 m**, which would put the grounds under the map. Lift 0 stands it on the flat ground, 2.15 m too high.

| Place | NAVD88 (m) | y (m) |
|---|---|---|
| Drop-off court | 178.6-178.8 | 0 to +0.15 |
| Lobby floor and main entrance (+8 ft Chicago City Datum on the drawings) | 178.9 | +0.25 |
| Lawn east of the building | 180.2 | +1.3 to +1.65 |
| Polk St at Wells St (not in the model) | 180.2 | +1.5 |
| River bank planting at the steel edge | 177.5-177.8 | -0.85 to -1.25 |
| River (not drawn) | 175.6 | -3.05 |

## Notes

- **Every facade comes from the City-approved elevations** (Perkins&Will, 25 May 2021): north, south and east panel strips, balconies and mullions were read from the scans by pixel (`refs/ext.py`, `refs/strips.py`); the river side's mullions too.
- **Floors counted:** 33 tower floors in groups of 8, 6, 7, 7 and 5, which makes 9 to 41. Floor 22 is taller (3.8 m against 2.93).
- **Check on the heights:** the 2022 LiDAR caught the tower at 77.4 m; the drawings put a floor at 77.6 m.
- **Place:** the LiDAR's podium and tower edges, which agree with the drawings' sizes. OpenStreetMap's outline is about 1.7 m too far west and 1.5 m too far north, so it isn't used.
- **From the rendering:** glass, metal and concrete colors, the pale balcony edges and the rails.
- **Assumed:** the frit's color, depth of the recessed balconies (1.5 m), glass shades, garage interior, recess over the canopy, door details, planting, benches, bollards, rooftop ducts, guardrails on the river plaza. No open photo of the finished building was found, so changes made after the 2021 approval would not show, except on the roof, decks and grounds.
- **No signs:** no source shows one.
- **Left out:** The Cooper and its walk, Southbank Park, the planted path south of the court, River City, the river, and Polk St's roadway east of the court.

## Sources

| File | Source | Author / publisher | License | Date | Shows; used for |
|---|---|---|---|---|---|
| `private/PD1298.pdf`, pages 19-31 | [Planned Development 1298, site plan approval for 234 W Polk St](https://gisapps.chicago.gov/gisimages/zoning_pds/PD1298.pdf) | Perkins&Will for Lendlease; City of Chicago | Public record; drawings belong to the designer | 2021-05-25 | Four elevations, ground and garage plans, site plan: heights, plan, all facades |
| `private/perkinswill-title-rendering.jpg` | Title sheet of the same approval, page 21 | Perkins&Will | Designer's rendering | 2020-11-11 | View from the river: colors, glass corners, rails |
| `private/pack/ortho.jpg`, `refs/aerial-2025-*.jpg` | Cook County 2025 orthophoto | Cook County GIS | Public data | 2025 | Roof, pool deck, terraces, court, river edge |
| `private/pack/ndsm.npy` | [IL_Cook DSM and DTM 2022](https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_DTM_2022/ImageServer) | Illinois State Geological Survey, Cook County | Public data | Flown spring 2022, during construction | The building's place, podium height, ground heights; not the tower's top |
| (read only) | [OpenStreetMap way 1011916999](https://www.openstreetmap.org/way/1011916999) | OpenStreetMap contributors | ODbL | Read 2027-01-01 | Name and floors; its outline was compared, not used |
| (facts only, from search results) | [CTBUH news on the topping out](https://www.ctbuh.org/news/41-story-residential-tower-tops-off-in-chicago) | CTBUH | Facts only | Searched 2027-01-01 | 136.2 m, floors of rentals and condominiums |

Open sources only: no (the facades come from the designer's drawings and rendering in the City's approval).
