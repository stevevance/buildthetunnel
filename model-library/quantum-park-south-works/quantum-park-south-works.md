# Illinois Quantum and Microelectronics Park at South Works (`quantum-park-south-works`)

Made: 2026-12-16. Last changed: 2026-12-31.

On Chicago Cityscape's Real-Time Development Map (`js/models/quantum-park-south-works.js`) and in the closing aerial of the South Chicago cab
ride film (`brag-output/2026-12-24-cab-ride-south-chicago/`). First built on the models droplet before 2026-12-14 and committed 2026-12-16.

**Refined 2026-12-31** (item 41 of `TODO.md`; Steven: "Let's refine that model"), after the architect's photo of the finished shell showed that the
first version had read the site plan wrongly: the hall was too shallow and too tall, its windows and doors were missing, and the cryoplant stood on
the office pavilion's wing. What changed is in `refs/DETAILS-2026-12-31.md`. The site's outline (`quantumParkSouthWorksSite`) is unchanged, so the
film and `south-works-ground` need no change.

**The landscaping, 2026-12-31** (Steven: "We also need to update the model's landscaping to fit in and match the area around it that was refined a
few days ago for the latest cab ride video"): the site was one flat olive meadow with a hard edge. Now its ground is painted from the same cells
and colors as `south-works-ground`, so there's no edge between them; the lakefront path and three dirt tracks that stopped at the site's edge go
on; the trees and bushes are the shapes, sizes and greens of the Drive's and the ground's. Run `node refs/build-cover.mjs` again if
`south-works-ground`'s data or the site's outline changes.

## Notes

The module's header comment:

```
The Illinois Quantum and Microelectronics Park (IQMP) on the former U.S. Steel South Works site, 8080 S. DuSable
Lake Shore Dr: its first phase, PsiQuantum's 80,700 sq ft development building (3733 E. 87th St), as it will look when
finished (due 2027; its shell was complete by June 2026). Architect Lamar Johnson Collaborative (LJC); general
contractor Clayco; developers Related Midwest and CRG. For Chicago Cityscape's Development Map, and the closing aerial of the South
Chicago cab ride film. Drawn: the computing hall (a precast box, two rows of windows and two big doors in its west end), the
one-storey office pavilion along its north side with a wing running north from the north-east corner (glass between Corten
piers, a flared Corten roof edge, a planted roof, three clerestories), the walled cryoplant and tank yard on its west side,
rooftop units, the entry court, drop-off loop, truck apron and access drive to E. 87th St, and the ground: it carries on what
south-works-ground draws round the site, with prairie by the buildings, the park's lawn and path, dirt tracks, bushes and trees.

NOT DRAWN: the rest of the 128-acre master plan (later PsiQuantum halls, IBM, Infleqtion, Diraq and others: not started),
the Advocate hospital (its own model, advocate-south-works-hospital), Steelworkers Park, the Army Corps of Engineers dock
east of the building, the slip and river walls, the construction yard and its trailers, PsiQuantum's sign by the entrance.
No surface parking (nothing for a parking option to hide). No people or cars.

Coordinates: local metres, x east, y up, z south, about QUANTUM_PARK_SOUTH_WORKS_CENTRE; correct for any origin. y = 0 is
the ground round the building, 181.7 m NAVD88 (2022 Cook County LiDAR bare earth; refs/lidar-ew.csv, lidar-ns.csv). The hall
is set out in its own frame, turned 30.1 degrees from east: u along its long side (east-north-east), v across it, toward
the river.

MEASURED
  - Outline: OSM way 1567192087, traced from 2026 imagery: the hall, u -47.4 to 46.0 by v -4.6 to 58.7 (93.4 x 63.3 m), and
    the pavilion's roof edge north of it, whose wing runs due north, 14 m wide.
  - Ground: 181.7 m NAVD88, flat to 0.1 m round the building; a 1 m swale 150 m north is assumed regraded.
  - Ground cover, bushes and the lakefront path: south-works-ground's own 4 m cells and the South Chicago film's bushes, from
    the 2025 Cook County orthophoto (COVER, written by refs/build-cover.mjs). The aerial is from before the building, so away
    from it the land is as it stood then.
  - Roads: OSM ways 1567192092, 1567192091, 1545608574 (the drive to E. 87th St), 1567192093 and 1567192094 (the drop-off
    loop) and 1567192096 (the spur to the truck apron).
MEASURED ON A PHOTO (LJC's drone photo of the shell, undated, about spring 2026: a camera fitted to OSM's outline, good to about 0.3 m;
refs/photo-fit.py)
  - The hall's walls: 10.7 m to the parapet on the west, 8.9 m on the river side, where the last 9 m of roof slopes down.
  - The west end: windows 2.1 m wide every 3.35 m (the precast panels' width), 5.4 to 8.25 m and 1.15 to 4.1 m up; doors
    6.6 x 4.3 m and 6.0 x 6.3 m; the smaller doors. The river side: four pairs of small openings, three doors.
  - The cryoplant's yard: u -90 to -47.4, v -4.6 to 16.6; its north wall 5.6 m high, with pilasters and two openings; the
    footings of its other walls; a separate slab under its east 27 m.
FROM THE DESIGN (LJC's renderings, March 2025, and its campus aerials)
  - The pavilion: about half the hall's height; the flared Corten edge; round-cornered glass openings between Corten piers;
    the run of fins; the planted roof; one clerestory over the entrance and two on the wing, each a roof corner lifted toward
    the north-west with glass under it; the terrace at the wing's end. The hall's north wall in horizontal ribs. The
    entry court's pavers, Corten bollards, benches and beds.
ASSUMED
  - The pavilion: glass 4.1 m, roof edge 5.5 m, clerestories to 8.4 m; where each pier stands along it, and its east side.
  - The hall's north and east walls: 10.7 m, like the west; two doors in the east wall. Frames, doors and colors.
  - The cryoplant: a metal-clad building, 7.4 m, on the separate slab, and tanks on the rest (three of liquid nitrogen, two
    of helium); walls the same height on all sides, with two gates. Only the north wall stood in the photo.
  - Everything on the roofs. Curbs, walks, how far the prairie reaches, its plants, and the trees (seeded; drawn like the
    Drive's young street trees). The drives' gray, close to the neighboring streets'.

Sources: model-library/quantum-park-south-works/quantum-park-south-works.md. Counts are on the group as userData.counts:
44,006 triangles, 21 materials, 1,963 instances, seven canvas textures of at most 512 px. Canvas textures are left out in Node. Options:
`landscape` (ground, roads, walks, plants, trees) and `rooftop` (both on). Check: `node tools/model-views.mjs --model
quantum-park-south-works --check --tier M --devmap`.
```

## Sources

| What | Author or publisher | License | Date | Taken from it |
|---|---|---|---|---|
| Drone photo of the shell, [PsiQuantum Phase 1](https://theljc.com/projects/psiquantum-phase-1), first picture | Lamar Johnson Collaborative | All rights reserved; not committed. Steven approved using it, 2026-12-31 | Undated. Estimate: spring 2026, because the steel photo beside it is named 2.25.26 and the shell was complete by June | The hall's heights, windows, doors and roof; the cryoplant's yard (`refs/photo-fit.py`) |
| Renderings of the pavilion from the meadow and of the entrance, same page | Lamar Johnson Collaborative | All rights reserved; not committed | File names say March 3, 2025 | The pavilion, entry court, ribbed north wall |
| Two campus aerials, same page | Lamar Johnson Collaborative | All rights reserved; not committed | Undated | Which side the pavilion's wing, cryoplant and truck yard are on |
| The same page's text | Lamar Johnson Collaborative | Facts only | Read 2026-12-31 | 80,700 sq ft; single-story; hall, adjacent stand-alone cryoplant, offices, equipment pads |
| Way 1567192087 and the roads named in the header | OpenStreetMap contributors | ODbL | December 2026 | The outline, the drive and the loop |
| Orthophoto, 2025, by way of `south-works-ground`'s cells and the South Chicago film's `southworks-data.js` | Cook County | Public data | 2025 | Ground cover, bushes and the lakefront path inside the site |
| Bare earth, `refs/lidar-ew.csv`, `refs/lidar-ns.csv` | Cook County, spring 2022 | Public data | 2022 | The ground only: it was flown before the building |
| [Steel is rising again in South Chicago](https://iqmp.org/news/steel-is-rising-again-in-south-chicago/) | IQMP | Facts only | April 21, 2026 | Steel going up |
| [Chicago's quantum bet starts taking shape](https://iqmp.org/news/chicagos-quantum-bet-starts-taking-shape-on-the-lakefront/) | IQMP, quoting Crain's | Facts only | June 29, 2026 | The shell is complete, a year of fit-out to come. Its news photo shows the pavilion framed on the north side; not used for any shape |
| [PsiQuantum at Quantum Shore Chicago](https://goingup.city/chicago/psiquantum-quantum-shore/) | Going Up | Facts only | April 30, 2026 | Permits 101063081 and 101075599. Its height, 44 ft, has no source and the photo gives about 35 ft, so it's not used |

Open sources only: no (the architect's renderings and photo).

**The architect's photo.** `MODELING.md` allows a designer's renderings and drawings, but doesn't name a designer's photos of the building, so they
fall under "ask the user first". Steven, 2026-12-31, about this one: "I think it's fine to use their photo. Just make sure it gets documented."
It was measured from and looked at, never used as a texture, and there's no copy of it in this repo. `refs/photo-fit.py` holds only pixel positions read off it.

Elevation: y = 0 is 181.7 m NAVD88, and the ground around it is level, so the model needs no lift.

The images in `refs/` (`sheet-a.jpg`, `sheet-b.jpg`, `sheet-c.jpg`) are renders of the first version, kept as a record.
