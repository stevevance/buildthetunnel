# Lawrence station, CTA Red Line (rebuilt, opened July 20, 2025)

`rpm-lawrence.js` draws the station from its section's south limit to its north limit (215 m), on `model-library/rpm-kit`.
53,588 triangles, 32 materials. Options: `ground` (passed to the kit's section, default false), `people` (default true).

## Sources

CTA's files are in `model-library/rpm-kit/private/`, the site pack in `private/pack/` (both gitignored). Nothing here is openly licensed except OSM.

| File | Author, date | What the model took from it |
|---|---|---|
| pages/ident-05.jpg, ident-06.jpg (LBMM station neighborhood identifier presentation) | CTA | Both fronts, light ceiling, screens, floodlights, bins, bikes, gates, louvers |
| pages/cab-04.jpg (RPM Phase One presentation for CAB) | CTA, May 16, 2025 | Escalator beyond the elevator; platform sign and canopy (the kit's) |
| pages/board-01.jpg (Final Presentation Boards) | CTA | Main house outline, piers |
| pdf/RPM_stations_open_release_FINAL_7.22.25.pdf, cta/RPM_Opening_1.jpg | CTA, July 22, 2025 | The artworks' names, places and general colors |
| private/pack/ortho.jpg | Cook County, 2025 | Curbs, canopy ends, elevator roof, roof unit |
| rpm-kit/DIMENSIONS.md | OpenStreetMap contributors, ODbL | Entrance, elevator, stairs |

Artworks: "The Theater of Life" (smalti mosaic, corridor wall) and "The Ties That Bind" (art glass, elevator surround), Tom Torluemke. The model
has only seeded shapes in similar colors; no image of them was copied or loaded.

## Notes

- **The tall bay.** It scales to about 8.1 m wide and 5.9 m high, above the kit's assumed 5.0 m soffit. It rises in the gap between the girders,
  whose webs are 7.5 m apart at that height, so it is drawn 7.32 m wide, about 10% narrower than scaled, clear by about 7 cm a side.
- **The red-outlined white rectangles** on CTA's renderings mark places for a possible later "neighborhood identifier" artwork. Nothing is drawn there.
- **No crosswalk is drawn** under the line: board-01 and ident-06 suggest one in different places, and the aerial can't show the street there.
- The main house isn't in OSM. `rpmLawrenceBuildingFootprints` returns board-01's outline and the assumed one of the south exit.
- Kit limits worked around in the module: the storefront's solid bays stop at the transom (taupe panels added); the kit's exit signs say "Exit only",
  so "Stop! No entry" boards cover the two over the rotogates, and the small ones on the emergency doors keep the kit's text.

## Assumed

- The kit's heights at Lawrence (deck 8.0, soffit 5.0, platform 9.5).
- South exit: its 17.6 m width, depth, rear part, metal sides and roofs, and how its stairs join. OSM tags those stairs "down", which doesn't settle it.
- Main house: 4.2 m height, plain white sides, doors, vents, roof, and the join of its narrow stair tail (drawn as the escalator's own enclosure).
- Escalator position, stair and escalator widths, lobby layout, where in the corridor the mosaic hangs, the elevator surround's panel sizes.
- Fin spacing and length, floodlight and screen positions, center line, paver bands, bins, bikes, bollards, people, benches and windbreaks.
- No wear is drawn beyond the kit's slight panel variation: the station is about a year and a half old.

**Corrected 2026-12-26** from Steven Vance's own photos and video stills, July 25, 2025 (five days after the opening): the ceiling's light bars change color (one moment is drawn); lines of light along the tops of both fronts; pale lit panes over the side doors; lit art panels on the wings (seeded shapes only); black "Stop! No entry / Enter across street" signs on the south exit; a dashed center line, and a crosswalk west of the line. The photos confirm both fronts' layout, but not how far back the south exit goes or its back.

**Changed after Steven's review, 2026-12-26, checked against Steven's photos of July 25, 2025** (through the kit): bare brown third rails on insulators on both sides of a dark gray walkway between the tracks, a second walkway along the parapet, rail clips; H-shaped platform columns with the station's small sign ("L", the name, the direction) in place of a black band, which was a misreading of that sign. Read on the photos at Lawrence; its wording at the others is assumed.
