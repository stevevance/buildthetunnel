# Berwyn station, CTA Red Line (5300 N, 1200 W)

The rebuilt station as it stands: opened July 20, 2025. Built on `../rpm-kit/rpm-kit.js`. Details list: `refs/DETAILS-2026-12-26.md`.
Not in any film.

`buildRpmBerwyn({ THREE, origin, ground = false, people = true })`. `ground` goes to the kit's `section()`: nothing, a plain strip, or
rpm-under-l's object. Also exported: `RPM_BERWYN_CENTRE`, `RPM_BERWYN_BBOX`, `rpmBerwynSite(origin)`, `rpmBerwynBuildingFootprints(origin)`.

## Sources

CTA's files are in `../rpm-kit/private/` and the site pack in `private/pack/`; both are gitignored. No image is loaded by the model.

| File | Author, date | What the model took from it |
|---|---|---|
| pages/ident-09.jpg, ident-10.jpg (station neighborhood identifier presentation) | CTA | Round column, ceiling and lights, corner canopy, walls, doors, exit gates, panels under the stairs, bikes, bins, sign post |
| pages/cab-06.jpg (RPM Phase One presentation for CAB, May 16, 2025) | CTA | As-built column, radiating lights, black door frames, panels; the platform canopy and sign |
| pages/board-05.jpg, board-06.jpg (Final Presentation Boards) | CTA | Both houses' plans, piers, curbs, crosswalk, the yard's fence |
| OpenStreetMap: ways 1393145072, 1466969815, 1466969816, 1466969817, 1466969824, 1466969825, 1466969830, 1466969833, 1452485330; node 13455398361 | OpenStreetMap contributors, ODbL | Outlines to check the boards, stairs, escalator, elevator, the cabin |
| private/pack/ortho.jpg | Cook County, 2025 | Canopy ends and roof unit (through the kit); the street |

## Notes

- **One round pier**, the west one of the pair at s 46.6 (kit x 30, z -6.4). `section()` skips that pair; the module puts back the normal east
  pier. ident-09 shows that east pier, chamfered, at the left; board-05 draws both, one in the open corner and one in the house's notch.
- **The column's shaft is straight** to the ceiling in both renderings and the photo. The yellow ring at its top in cab-06 sits where ident-10
  has the ceiling's round opening. The flare in ident-09 is above the canopy, and that is where it's built.
- **Where the boards and OSM differ, the boards win:** the wall beside the doors steps out 2.3 m (OSM 1.4) and the slanted wall is 4.8 m long
  (OSM 3.2), as in ident-09; the auxiliary exit reaches east to z 6.9 along its whole length (OSM: 2.3 behind its front).
- The boards show the planned space under the line. Its trail, plazas and yellow shared alley are left out.
- The panels and ceilings carry a faint glow, set on this model's own copy of the kit's materials.

- With `ground: true` the check fails on flicker at y 9.219: the kit platform's bearing walls end 1 mm under its slab. It passes with the default.

## Assumed

The deck's height (the kit's 8.0 m; not measured at Berwyn), canopy ceiling 3.4 m, houses 4.25 and 4.1 m high; 18 rays of light; everything inside the houses;
where the two mosaics hang, their size and colors (David Lozano's artwork was not seen); the auxiliary stairs' slopes, set to meet OSM's ends; the yard fence as built;
the cabin's height; bollards, bins, bikes, screens, floodlights, tactile plates; people. OSM's two short flights (ways 1466969816 and 1466969824) aren't built.

**Corrected 2026-12-26** from Steven Vance's own photos and video stills, July 25, 2025 (five days after the opening): tilted white panels in black trusses over Berwyn Ave, the CTA roundel on the line's west side, and a lit art panel on each house (seeded shapes only). Their sizes are judged by eye. Only the west side was photographed, so there's no roundel on the east.

**Changed after Steven's review, 2026-12-26, checked against Steven's photos of July 25, 2025** (through the kit): bare brown third rails on insulators on both sides of a dark gray walkway between the tracks, a second walkway along the parapet, rail clips; H-shaped platform columns with the station's small sign ("B", the name, the direction) in place of a black band, which was a misreading of that sign. Read on the photos at Lawrence; its wording at the others is assumed.

**Also changed, same review:** the ceiling over Berwyn Ave is now seven big panels set between the girders, each folded along a diagonal with its southwest corner raised and a black truss in the wedge that opens (two of the photos show this; the count, 2.4 m spacing and 0.95 m rise are judged by eye). The auxiliary exit's west side is one straight slanted wall, as OpenStreetMap has it; CTA's concept board draws a thin fin wall past a narrow slot there, which looked wrong and no photo shows. This replaces "the boards win" above for that wall.
