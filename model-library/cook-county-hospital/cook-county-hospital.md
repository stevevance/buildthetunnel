# Former Cook County Hospital (Hyatt Place and Hyatt House)

A model of the 1914 Administration Building, 1835 W Harrison St, as it stands. Built 2026-12-22 as `cook-county-hospital.js`; see "The model" at the end. Numbers are in `refs/measurements.json` (metres; x east, z south, y = 0 at 180.8 m NAVD88).

## Facts

- **Architect:** Paul Gerhardt, for Cook County. John Griffiths & Sons, listed beside him by the National Park Service, was probably the builder (not checked).
- **Dates:** built 1912-1914, opened late 1914 (National Register nomination). WJE's page says finished in 1916. The last two rear pavilions opened in 1917, which may explain it.
- **Behind it:** four six-story patient pavilions (A and D 1914-15, B and C 1917) and a Receiving Building (1927). The County agreed to demolish them in November 2005; they were gone by 2008 (ASCE). A parking lot followed in 2011.
- **Closed** in December 2002. National Register 2006. The Commission on Chicago Landmarks made its final recommendation on 2018-11-01; the Council's vote wasn't checked.
- **Renovation, 2018-2020:** SOM lead designer, WJE exterior consultant, Walsh builder.
  - Kept: the building, its brick, the monumental wood windows (restored).
  - Replaced: about 4,500 terra cotta pieces (counts by source: 4,116 to 4,500+), about 10,000 sq ft of brick, the other windows (aluminum, matched).
  - Added: recreated eighth-floor skylights, a thin steel and glass canopy, new back walls where pavilions A and D stood, two lower back roofs rebuilt.
- **Hotels opened** July 28, 2020: Hyatt Place 103 rooms, Hyatt House 107. Also County offices and a food hall.

## Position and outline

- OpenStreetMap splits the one building into **three** outlines plus the canopy. The two hotel ways cover only the middle and east; the west third is way **1504318156** (Cook County Health). The model must hide 1504318157, 209825217, 1504318156 and 1504318158.
- 169 m long (published: 550 ft, 168 m), 21-26 m deep, turned 1.35 degrees from east-west, like Harrison's centerline.
- OSM and LiDAR walls agree within about 1 m. The LiDAR front is mostly 0.4 m behind OSM's.
- East wall 10.6 m from Wood St's centerline; central front wall 17.8 m from Harrison's. No reason to move it.
- Ground 180.5-181.25 m NAVD88: flat enough for a level base.

## The front

Five parts, 39 bays: 6 + 5 + 17 + 5 + 6. The second and fourth step forward 0.85 m; the ends sit 1.1 m back.

| Level | Metres above ground | What's there |
|---|---|---|
| Base, floors 1-2 | 0-8.5 | Grooved brick, granite foot, arches |
| Band | 8.5-9.5 | Greek key over the entrance, plain elsewhere |
| Floor 3 | 9.5-13.6 | Terra cotta, balustrades |
| Floors 4-6 | 14-27.4 | 18 Ionic columns over orange terra cotta; 4.5 m per floor |
| Floor 7 | 27.4-31 | White terra cotta, 6 round windows |
| Floor 8 | 32-37.7 | 6 dormers, 7 sloped skylights; end parapets 36.3; tower boxes 41.2 |

- Columns: about 1.7 m wide, 13.3 m tall; pairs 3.0 m apart, every 10.7 m.
- Two drone photos (h25, h28) were solved separately. Floors 4-6 agree within 0.2 m, others within 0.5 m. Dormer tops solved at 37.7 m; LiDAR reads 37.5-37.9. Column positions in h25 lean on h28's, so those aren't independent. Horizontal misfit is up to 11 px of 2,000 (h28).

## Sides, back, roof, street

- East side: three bays, same floors and bands (h14). West side: a mirror of it (nomination); no close photo.
- Back (h7, h12, September 2019, unfinished): tan brick center block with a row of filled arches and stacked porches; two deep courts bridged at the top floor; new panel walls at both ends (x -74 to -35 and 34 to 76), 31.5 m tall, in white, gray, brown and charcoal over a white two-story base.
- Roof (h30, h31, LiDAR): white membrane, two sloped metal roofs, tan brick boxes, one long bent beige duct, a twin-fan cooling tower.
- Street: pale paved forecourt in front of the entrance, lawns, beds, young trees, a bay in the curb, two side walks to the pavilion arches, hotel signs, street lamps.

## Hierarchy

| How | What |
|---|---|
| Geometry | Column shafts and capitals, recess, wall steps, bands and cornices, window reveals, arches, dormers, skylights, round windows, balconies, canopy, roof boxes, duct, tower |
| Painted, our own drawing | Flutes, grooved brick, terra cotta joints, Greek key, orange grilles, window bars, back panels |
| Simple relief blocks | Cartouches, reed drops, brackets, balusters |
| Leave out | Faces, cherubs, bull and lion heads, egg-and-dart, rosettes, the snake and urn |

## Proposed details, for approval

1. 18 Ionic columns with scroll capitals, white terra cotta (h25, h22).
2. Orange terra cotta wall set back behind them, with grouped windows and grilles (h25, h22).
3. Entrance pavilion: three door-and-arch bays, balconies with lamps, four round windows in heavy frames, Greek key band (h22, h18).
4. Thin dark steel and glass canopy (h22, h18).
5. Six more tall two-story arches: two on each side of the entrance, one in each pavilion (h28, h31).
6. White bands, floor 3 balustrades and the plain band where the lost cornice was (h25).
7. Floor 7's small windows, six round windows and hanging ornaments (h25).
8. Floor 8's six brick dormers and seven sloped skylights (h25, h31).
9. Pavilion tops: arched round windows, blank recess, sloped metal roof between brick boxes (h35, h31).
10. Plainer end sections: four grouped windows, sunburst grilles, grooved brick (h35, h15).
11. Back: brick center, porches, courts, patterned panel walls (h7, h12).
12. Roof equipment and the forecourt, lawns and trees (h31, h30).

## Assumed

- Recess depth (1.5 m), cornice projections, column depth.
- The finished back: panel pattern and colors at the west end, porch infill, window positions, doors, the 13.4 m court roofs' surface.
- West side as a mirror of the east.
- Sunlit orange (photos show it mostly shaded), tree sizes, small roof vents, light grime.

## Sources

| File | Source, license | Used for |
|---|---|---|
| `private/photos/h7`-`h54.jpg` | The user's photos, 2019-2021; private, reference only | Facade, roof, back |
| `refs/lidar-heights.png` | ISGS Cook County DSM/DTM 2022, sampled by `refs/survey.py` | Heights, ground, walls |
| `refs/osm.json` | OpenStreetMap contributors, ODbL | Outlines |
| (queried) | Chicago street centerlines, `m_chicago_roads` | Position |
| `refs/commons-north-front-2008-dahl.jpg` | [Jeff Dahl, 2008, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Cook_County_Hospital.jpg) | Saved, not studied; before the renovation |
| (read) | [National Register nomination](https://archive.org/download/NationalRegisterNominationsForChicago/CookCo.HospitalNrNom_text.pdf) | Bays, ornament, history |
| (read) | [ASCE](https://www.asce.org/publications-and-news/civil-engineering-source/civil-engineering-magazine/issues/magazine-issue/article/2021/11/how-to-add-hospitality-to-an-old-chicago-hospital), [WJE](https://www.wje.com/assets/pdfs/projects/Old_Cook_County_Hospital.pdf), [ENR](https://www.enr.com/articles/53800-best-renovation-restoration-old-cook-county-hospital) | Renovation |
| (search excerpts only) | [Cook County](https://www.cookcountyil.gov/news/hyatt-house-and-hyatt-place-chicago-medicaluniversity-district-officially-open-public-historic), [Hyatt](https://newsroom.hyatt.com/news-releases?item=123980), [landmark report](https://www.chicago.gov/content/dam/city/depts/zlup/Historic_Preservation/Publications/Cook_County_Hospital_Administration_Bldg.pdf) | Opening, landmark step |

No Google Maps, listing photos, or news photos were used. The build also looked at Nearmap aerials of March 2026 (approved for this building only, kept in `private/`, nothing copied). County and USGS aerials failed to load; the landmark report was blocked.

`refs/levels.py` holds the camera solves; `refs/survey.py` the LiDAR and outlines.

## Decisions (the user, 2026-12-22)

- Details approved, as a **lighter version**: about half the suggested size, so aim for 50,000 triangles (tier M, cap 60,000), with simpler columns and more painted detail.
- The whole building: hide OSM ways 1504318157, 209825217, 1504318156 and 1504318158.
- Nearmap angled views approved for this building only, private and look-only. The user has more photos of it, mostly of the north side.
- No Hyatt signs.

## The model (2026-12-22)

58,634 triangles, 32 materials, 592 instances; GLB 5.5 MB. `--check --tier M --devmap --glb` passes with no flicker or size warnings.

| Detail | Real geometry | Painted (our own drawing) |
|---|---|---|
| 1. Columns | 18 instanced shafts, feet, capitals | Flutes, drum joints, the scrolls' spiral |
| 2. Orange wall | Set back 1.7 m; windows cut in; uprights and sills | Block joints, grilles |
| 3. Entrance | Doors, arches, balconies, balusters, lamps, four framed oval windows, shields | Greek key, door and window bars |
| 4. Canopy | Steel frame, glass sheet | |
| 5. Six arches | Openings, mouldings, panels, shields | Window bars |
| 6. Bands and balustrades | All, wrapped round the corners | |
| 7. Floor 7 | Windows, six round windows, hanging ornaments | |
| 8. Floor 8 | Six dormers, seven sloped skylights with metal roofs | Skylight bars, seams |
| 9. Pavilion tops | Arched round windows, blank recess, boxes, sloped roof | Seams |
| 10. End sections | Windows, white uprights | Sunburst grilles, grooved brick |
| 11. Back | Porches, arches, courts, bridges, recessed windows | Panel boards |
| 12. Roof and ground | Duct, cooling tower, units, lawns, beds, trees | Roof stains, paving joints |

Heights and positions on the back were scaled off the March 2026 aerials with the wings' outline as the ruler: the courts' back wall is at v = 2.4 and the bridges cross at floor 8 only. Good to about 1 m.

Assumed, besides the list above:
- The recess is 1.7 m deep, not 1.5, so the columns stand clear of the wall.
- East and west sides: one window, three grouped, one window on each floor. The west copies the east.
- The panels' order of colors, and which way each window steps. Both new walls share one pattern.
- The two shop windows, the loading doors and flat canopies at the back; the windows inside the porches.
- Small roof vents, the planters by the doors, shrubs, tree places and sizes, back strips of lawn.
- The front's materials are drawn lighter than in sunlit photos, because the front faces north and is always in shade on the map.

Left out: faces, cherubs, animals, lettering, the hotel signs, street lamps, the parking lot.
