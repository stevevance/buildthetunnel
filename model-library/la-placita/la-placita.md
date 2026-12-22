# La Placita, Logan Square

The plaza on Kedzie Avenue's old lanes at Logan Square, Chicago, with the CTA Logan Square station's blue canopy and its two entrances, as they stand in 2026.
Made for Chicago Cityscape's Development Map. Research and photo coverage: `../logan-square-milwaukee/logan-square-milwaukee.md`.

`buildLaPlacita({ THREE, origin, letters, buses })`, `LA_PLACITA_CENTRE`, `LA_PLACITA_BBOX`, `laPlacitaSite(origin)`,
`laPlacitaBuildingFootprints(origin)` (hides OSM ways 163892975, 1508643374, 1110335656, 163892671 and the old bus shelter 1175512983).
y = 0 is the plaza's ground, 181.96 m NAVD88. The LA PLACITA letters are the group `letters`; `letters: false` leaves them out.
The two buses are the group `buses`; `buses: false` leaves them out.

## Heights

Asphalt lies 2 cm over the map's ground, concrete pads and painted lanes 4 cm, white and yellow lines 6 cm. Curbs, medians, the plaza and the island stand at 17 cm, 15 cm above the road.
The plaza ramps down over its last 1.6 m to 3 cm at the shop fronts and the corner terrace, to meet `la-placita-buildings`.
The west entrance keeps the furniture row's level (5 cm), and the road ends at that row's curb.

## Measured

- Canopy 32.7 x 10.3 m, top 4.5 m; west entrance 18.5 x 6.5 m, top 3.9 m: 2022 LiDAR and OpenStreetMap. OSM's outline and the 2025 aerial make the canopy about 33.5 m long; the approved figure is used.
- Paving, beds, planters, vent grate (8.9 x 4.1 m with its frame), red bus lane: Cook County's 2025 aerial, by eye, within about 0.5 m. The southern third was unfinished in it, so its layout is read by eye from 2026 views.
- Canopy posts: four pairs, each two square posts side by side, about 9.2 m apart. Counted on L117 and L4, with their spacing worked out from L117's perspective; about 1 m uncertain.
- South paving: 0.1 m pavers in blocks of three; the repeat is 1.8 m east by 1.8 m north, and 4.2 m north to south. Read from L4.

- Roads, curbs, medians, lane lines, stop bars, crosswalks and the hatched box: read by eye from the 2026 vertical view, within about 1 m. The roads end just past the crosswalks.
- Bus stops: OpenStreetMap 5559 (Milwaukee, by the island's shelter) and 18734 (Kedzie, by the red lane).

## Assumed

- Buses: route 76 stands in the red lane facing north-east, as the bus in L2 does. Route 56 stands at the island's Milwaukee stop facing north-west. Pairing that stop with route 56 is an inference: OpenStreetMap doesn't list the routes, and route 56 also stops across the street, heading south-east (stop 5467).
- Buses: a general 12.2 x 2.6 m CTA-style bus, not one exact type; roof units, doors and window spacing are approximate.
- Asphalt patches, cracks and seams, and the size of the concrete bus pads.

- **The planting is drawn as established but young, as the user asked: full grasses, perennials and shrubs, and trees a few years on (about 4.5 to 6 m). The 2026 photos show it just planted.** Species, and exact tree places, are invented.
- Middle paving: the diamond layout follows L20, L6 and the aerial, but the small steps inside each diamond are a simplification. North paving: no close photo exists; the butterflies' size and spacing are a reading of the aerial, L11 and the City's 2021 plan.
- Heights: seat walls 0.5 m, stage 0.6 m, fences 0.55 m, acorn lamps 4.2 m, street lights 9.3 m, pergola 3 m, letters 1.08 m on 0.11 m bases. Exact places of benches, bike racks, bins and lamps.
- Stairs and escalators: which side is which, their widths, and the depth (2.9 m, where they end in shadow). The canopy's stair goes down from its north end.
- West entrance: back wall, the inside, and one small roof unit. Its roof stains are light.
- Canopy roof stains follow the look of the aerials, not their exact shapes.

- Letters: shapes, colors and proportions follow a close-up of L6. Their thickness, and their backs (drawn like the fronts), are assumed. The planter's plants are kept low so the letters read from the street.

## Left out

Signs and station names (except the buses' destination signs), CTA logos, ads, murals, people, vehicles, the painted barriers, cafe tables and umbrellas, the restaurant's own enclosure at 2601-2607 N Milwaukee, traffic signals, bike-share docks, bike symbols and turn arrows, the raised bike lane on the far side of Kedzie, sidewalks across the streets, parked cars.
The dark cabinet behind the stage is plain.

## Sources

- OpenStreetMap contributors (ODbL): outlines, planters, bikeways.
- Illinois State Geological Survey, 2022 Cook County LiDAR: heights, ground.
- Cook County, CookOrtho2025, vertical (`../logan-square-milwaukee/refs/cook-ortho-2025.jpg`): paving, beds, lanes.
- Eric Fischer, CC BY 2.0 (`../logan-square-milwaukee/refs/station-entrance-2017.jpg`): west entrance's blue and white edge, glass and panels.
- Warren LeMay, CC BY-SA 2.0 (`../logan-square-milwaukee/refs/grace-corner-south-wall.jpg`): west entrance's street end.
- Private, look only, nothing copied into the model: the user's photos L0, L4, L5, L6, L7, L10, L11, L15, L20, L26, L29, L117, L126; Nearmap's vertical view, approved by the user for looking; the City's 2021 plaza slides.

## Notes

- The patterns are canvas textures drawn from rules in code. The south one is two sheets, so each paver gets 8 pixels.
- Everything flat lies 2 cm or more over the surface below it, see "Heights".
- The plaza's walk ends at the shop fronts' outlines, for `la-placita-buildings`.
