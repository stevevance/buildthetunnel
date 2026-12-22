# Lucy Gonzalez Parsons Apartments

2614 N Emmett St, Logan Square, Chicago. An existing building. Built 2026-12-21: `lucy-gonzalez-parsons-apartments.js`, 49,100 triangles, 31 materials.

## Facts

- Architect: Landon Bone Baker Architects (LBBA). Developer: Bickerdike Redevelopment Corporation. Contractor: Linn-Mathes. Landscape: McKay Landscape Architects. Precast: Wells.
- Completed 2022 (LBBA). 100 affordable apartments, about 4,500 sq ft of retail on Kedzie. Earlier name: Emmett Street Apartments. PD 1457, adopted 2019-11-20.
- Exterior: precast concrete panels, coated or stained; the two lowest floors of the northwest part have a vertical ribbed (formliner) face.

## Measurements (`refs/measurements.json`, made by `refs/measure.py`)

Origin -87.708249, 41.930456; x east, y north, meters. Footprint: OSM way 929412848, 1,963 sq m. Ground 181.98 m NAVD88.
The 2022 LiDAR shows every roof at its finished height, and the steps agree with PD 1457's drawings.

| Part | LiDAR roof above ground | PD drawing |
|---|---|---|
| Main roof, 7 stories | 23.2 m | 22.9 m (75 ft), parapet 24.4 m |
| Step, 6 stories | 19.6 m | 35 ft 2 in (10.7 m) long |
| Step, 4 stories | 13.5 m | 36 ft 10 in (11.2 m) long |
| Northwest end, 2 stories | 7.5 m | 24 ft 5 in (7.4 m) long |
| South wing on Kedzie, 4 stories | 13.3 m | 47 ft 2 in (14.4 m) wide |
| Stair penthouse, southeast | about 26 m | 26.2 m (86 ft) |

Floor levels on the drawings: 0, 13, 23, 33, 43, 53, 63 ft. Kedzie front, south to north: gray wing 14.4 m, dark gray bay about 7.7 m,
white corner about 10 m (last two scaled from the drawing; the total matches OSM's 32.1 m).

## Don't draw

The mural building to the south, the Milwaukee Ave storefronts, the McDonald's, the CTA station and bus terminal across Kedzie, and the brick apartments to the northwest.

## Where sources disagree

- The 2019 renderings show projecting box windows on the white Kedzie corner, orange accents, horizontal siding at the shop, a perforated screen
  on the low roofs and a mid-gray corner bay. The 2023 and 2026 photos show flush windows, golden yellow and blue accents, plain precast,
  no screen, and a dark gray bay beside a lighter gray wing. The photos win.
- PD 1457's elevations fill the wing and the bay with the same dark tone; as built the wing is lighter.

## Assumed

- Northwest part: exact window positions and the order of the colored panels (kinds, widths and colors are from the photos); 7 town houses a side at 7.25 m, door positions, the windows on the step faces and the end wall.
- Middle section: folds 0.5 m deep, 5 on Emmett and 6 on the alley side; which windows have yellow. Its alley ground floor.
- Emmett wall next to Kedzie: window spacing, sill colors, shopfront widths. Wing's back and side: ground-floor openings.
- Parapet heights (0.5 to 0.65 m above the roof) and the white corner standing 0.3 m forward of the bay and wing.
- Main canopy: 8.2 m long, 0.8 m thick with its cap, underside at 3.4 m. Left blank on purpose; the real one carries the building's name.
- Roofs: number and exact spots of the condensers, vents and ducts, the long units' sizes, green roof outlines (placed by eye from the aerials), stains.
- Wing roof deck: its size, wood boards, tables and seats.
- Ground: every plant and tree (kind, size, spot), benches, bike racks, Kedzie bed sizes, the entrance planter, the court's bed, paving patterns, the curb lines (8.4 m from the Emmett wall, 7.6 m from Kedzie). Garden edges follow PD 1457's plan by eye.
- Grime under panel joints and at the foot of the ribbed base.

## Notes

- Two size warnings in the check are expected: it measures the grounds too (103 x 95 m); the building alone is 86.1 x 80.7 m. Top: 26.1 m, 26.3 m with trim and rooftop parts.
- Left out: the alley parking, all neighbors, the building's name, house numbers, shop names and window film.
- Ground elevation 181.98 m NAVD88, in the GLB's sidecar.
- `refs/measure.py` made the measurements; the module has the plan coordinates copied from `refs/measurements.json`.

## Sources

Open, in `refs/`. Warren LeMay, Flickr, CC BY-SA 2.0, taken 2023-08-22, 1024 px (the largest size found):

| File | URL | Shows |
|---|---|---|
| lemay-south-kedzie-1.jpg | https://www.flickr.com/photos/warrenlemay/54510799321/ | Wing, dark bay, white corner, wavy wall; colors |
| lemay-south-kedzie-2.jpg | https://www.flickr.com/photos/warrenlemay/54509931162/ | Same, upright |
| lemay-south-kedzie-3.jpg | https://www.flickr.com/photos/warrenlemay/54509931207/ | Same, wider |
| lemay-west-alley-1.jpg | https://www.flickr.com/photos/warrenlemay/54509931817/ | Alley side: steps, window accents, ribbed base, yellow canopies |
| lemay-west-alley-2.jpg | https://www.flickr.com/photos/warrenlemay/54510799976/ | Same, upright |

Data: OpenStreetMap contributors (ODbL); Illinois State Geological Survey, Cook County 2022 LiDAR (`IL_Cook_DTM_2022`, `IL_Cook_DSM_2022`).

Private, in `private/` (reference only; nothing copied from them):

| File | Owner and date | Shows |
|---|---|---|
| cook-county-nearmap-vertical-2026-10-03.png | Cook County, Nearmap viewer, vertical, 2026-10-03, private. Approved by the user for this model | Roofs, planting, plazas |
| nearmap-angled-north, -south, -east, -west.png | Nearmap, 2026-03-09. Approved by the user for this model, 2026-12-21 | All four sides (named for the way the camera looks) |
| rendering-2019-1000, -1002, -1003, -1005.jpg | The architect, via Block Club, 2019. Approved by the user for this model, 2026-12-21 | The proposal: shopfronts, benches |
| PD1457.pdf, pd1457-elevations.png, pd1457-landscape-plan.png | City of Chicago, https://gisapps.chicago.gov/gisimages/zoning_pds/PD1457.pdf, 2019-11-20 | Elevations, roof plan, landscape plan |
| bickerdike-project-sheet-2019-04.pdf | Bickerdike, April 2019 | The proposal |

Read for facts only: https://www.lbba.com/projects/13/lucy-gonzalez-parsons-apartments,
https://wells.build/projects/lucy-gonzalez-parsons-apartments/, https://il-asla.org/award/lucy-gonzalez-parsons-apartments/

## Added 2026-12-21: the user's own photos

`private/photos/` (gitignored; some show people): 13 of the user's photos, named by date and time. May 20, 2022, the opening day: the Emmett St
main entrance and its large yellow canopy, the gray base with its small yellow door canopies, the town house doors, the garden beds and the
Kedzie shopfronts. April 30, 2024: the Kedzie corner and wing. April 2025 and April 2026: the Kedzie front from the plaza. These settle the
Emmett side, which every aerial has in shadow. The user approved the 12-item detail list the same day: the building with its sidewalk,
gardens and small court, without the alley parking.
