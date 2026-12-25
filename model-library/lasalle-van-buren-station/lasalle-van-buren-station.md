# LaSalle/Van Buren station, CTA Loop elevated (121 W Van Buren St)

Built 2026-12-25 for Chicago Cityscape's Development Map: the 1897 station as it stands in 2026, exterior only.

- Opened October 3, 1897 (Wikidata); with Quincy, one of two Loop stations that largely keep their original look (Wikipedia). Both are from the summary of one web search; the pages were not opened. No elevators appear in OpenStreetMap or on the aerial, so none are drawn.

## Joining

| | Value |
|---|---|
| Top of rail | 7.15 m over Van Buren St, level throughout (the same as Quincy) |
| Track centers | 1.8 m each side of the middle; gauge 1.505 m between rail centers (as Quincy) |
| West end, middle of the tracks | x -38.0, z 3.59 |
| East end, middle of the tracks | x 98.0, z 0.94 |
| Direction | 1.1 degrees north of due east: z falls 0.0195 m per metre east |

Local metres round LASALLE_VAN_BUREN_STATION_CENTRE (-87.6318, 41.8769), x east, z south. Both ends are cut square to the line. OpenStreetMap lies about 2 m west and 0.7 m north of the 2022 LiDAR and the aerial; the model keeps OpenStreetMap's frame, as at Quincy.

## Left out: the footbridge

It belongs to the neighboring buildings. It crosses the tracks from about x -67 to -63 (in this frame), between the 400 S LaSalle St building and the Board of Trade; LiDAR puts its top near 23 m, and p6 shows its deck well clear of the trains.

## Measured, scaled, assumed

- **Measured (LiDAR):** rail 7.15 m, platforms 8.25, canopy eaves 10.9 to 11.1 and ridges 11.75, houses' ridges 13.3; platforms x -34 (north) and -32 (south) to 94, the south one narrowing near x 39.
- **Measured (plan):** canopies, street stairs and the Clark St exit stair from OpenStreetMap; house roofs from the aerial and LiDAR.
- **Scaled from photos:** posts and curved brackets, house walls, slatted fences, turnstiles, railings, light poles, shelters, and the through girder between the tracks (from p1 only; its place along the line may be a few metres off).
- **Assumed:** bents, columns and longitudinal girders; mezzanine floor at 4.65 m (from step counts); the houses' street sides; stair covers; the equipment boxes' look; exact spacing of poles and shelters; wear.
- **Left out:** signs, lettering, trains, interiors, and the southwest street stair, which OpenStreetMap places inside the 400 S LaSalle St building.

## Replaces on the basemap

OpenStreetMap ways 1176813212 and 1176813213 (canopies) and relation 20048625 (the station houses). The relation's own outline was not in the data at hand, so its two rings are the house roofs from LiDAR.

## Sources

- OpenStreetMap, ODbL. Cook County 2022 LiDAR (ISGS) and 2025 aerial (Cook County). Read 2026-12-25.
- refs/platforms-2009.jpg (p1, cropped): Daniel Schwen, CC BY-SA 4.0, 2009-04-18, https://commons.wikimedia.org/wiki/File:CTA_LaSalle.jpg
- refs/house-wall-2017.jpg (p5): Eric Fischer, CC BY 2.0, 2017-10-15, https://commons.wikimedia.org/wiki/File:La_Salle_Van_Buren_station_platform_(26176423129).jpg
- Also used, in private/photos/ (sources.json has the pages): p2, p3 and p4 David Wilson, CC BY 2.0; p6 Zakarie Faibis, CC BY-SA 4.0.

Check: passed, 40,344 triangles, 27 materials; six small flicker warnings (0.06 square metres or less).
