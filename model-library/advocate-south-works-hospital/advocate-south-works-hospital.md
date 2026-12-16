# Advocate Trinity Hospital at South Works (`advocate-south-works-hospital`)

Built on the models droplet before 2026-12-14 and committed 2026-12-16, when it went onto Chicago Cityscape's
Real-Time Development Map (`js/models/advocate-south-works-hospital.js`). Standalone: not in the film.

## Notes

The module's header comment, as written by the run that built it (what it draws, what is measured and what is assumed,
and the sources):

```
The new Advocate Trinity Hospital, 8000 S. DuSable Lake Shore Dr., on the north end of the former U.S. Steel South
Works site (Advocate Health Care; architect CannonDesign; Power Construction and Ujamaa, builders). A $300 million,
five-storey, 183,000 sq ft replacement for Trinity Hospital (2320 E. 93rd St.), on a 23-acre parcel between S.
Brandon Ave (west) and DuSable Lake Shore Dr. (north-east); ground broken 2 June 2026, due summer 2029. Modelled as
finished. Made for Chicago Cityscape's Real-Time Development Map; standalone, not in the film.

Drawn: the two-storey podium (diagnostic and treatment block, lobby, the west wing with dining, kitchen and plant,
and the one-storey receiving wing by the loading dock) in grey stone-like panel with two-storey glazed bays and dark
fins; the three-storey inpatient bar on top, set back over a dark recessed band, in light metal panel, its north
face one framed ribbon of glass with irregular vertical fins, its south face patient-room ribbons, punched windows
at its ends; the mechanical penthouse (to the 97 ft maximum); the main-entry canopy on the north, the emergency
walk-in canopy wrapping the north-east corner, the ambulance canopy on the east and the loading-dock canopy on the
west; rooftop units. Landscaping from the site plan (option `landscape`): the west lawn with its woods and walking
path, the detention pond and its lawn east of the building, the dining patio, the drop-off and ambulance aprons and
trees along the frontage, the drives and the pond.

NOT DRAWN: the 368 parking spaces (all surface lots on the site plan; there is no garage), the drives, the
Illinois Quantum and Microelectronics Park buildings (their own module, quantum-park-south-works, 1.5 km south; no
overlap), the community garden (not placed on any drawing found), signs, people and cars.

Coordinates: local metres, x east, y up, z south, about ADVOCATE_SOUTH_WORKS_HOSPITAL_CENTRE; correct for any origin.
y = 0 is the ground, 182.6 m NAVD88. The building is square to true north (the floor plans' north arrow points
straight up) and built in a building frame: u east from the west wing's west wall, w south from the lobby's north
wall; x = u + BX, z = w + BZ.

MEASURED
  - Ground: 2022 Cook County LiDAR bare earth 182.38-182.84 m NAVD88 along a 288 m line across the site
    (model-library/advocate-south-works-hospital/refs/lidar-diag.csv; before construction, flat fill). y = 0 = 182.6 m.
  - The parcel (the site ring and the bbox): OSM way 1527332343 (landuse=construction, "New Advocate Trinity
    Hospital"). The site plan was georeferenced to it: its west edge, the main access opposite S. Farragut Dr.
    (OSM 340815604) and the panhandle's south-east corner all fall within about 3 m.
FROM THE DESIGN (CannonDesign, Plan Commission set, March 2026, as published by Chicago YIMBY; refs/.../SOURCES.md)
  - Position: the site plan ("Site map"), scaled to 0.59 m a pixel from OSM: the west wing's west wall 200 m east
    of the parcel's west edge, the lobby's north wall 99 m north of its south edge.
  - Footprint, from the level 1 floor plan (scaled so it is 106 m long, as on the site plan): west wing u 0-35.7,
    w 9.7-50.4; lobby and diagnostic block u 35.7-105.8, w 0-64; receiving wing u 25.5-42, w 50-85.9 (the
    dock yard west of it, u 13-25.5). These give 6,400 m2 a floor below and about 17,300 m2 in all, i.e. the
    published 183,000 sq ft.
  - The bed tower from the level 3 plan: u 0-87, w 9-33.4 (the lighter roof east of it is the podium's).
  - Five storeys, 97 ft (29.6 m) at the most (Chicago YIMBY, Urbanize): the penthouse top.
  - Materials and pattern from the renderings and the massing views: grey panel podium with tall glazed bays and
    dark fins, a dark recessed band under the light metal bar, the framed north ribbon with vertical fins, a long
    thin entry canopy, the emergency canopy on the north-east corner (floor plan, "Emergency walk-in entry"), the
    ambulance canopy on the east (level 1 plan), the dock on the west (level 1 plan, "Loading dock").
  - Landscaping: the site plan's west lawn and woods, path, pond, tree rows.
ASSUMED
  - Storeys: podium 2 x 5.5 m to an 11.0 m roof, parapet 11.8 m; the bar's recessed band 10.5-12.6 m (set back
    1.2 m), its three floors to a 25.0 m roof, parapet 25.8 m; penthouse u 30-58, w 14-28, to 29.5 m.
  - Canopies: main u 40-100, 7 m deep, 5.6-6.2 m; emergency 4.8-5.4 m, to u 114 and w 14; ambulance u to 121,
    w 49-65, 5.0-5.7 m; dock 4.8-5.3 m. Columns 0.4 m square.
  - Bay and window sizes (glass panels 10 cm proud, fins 0.3-0.6 m deep), rooftop units, tree sizes and places
    (all from a seed), lawn 6 cm and paving 12-15 cm above the ground.

Sources: model-library/advocate-south-works-hospital/advocate-south-works-hospital.md. Counts are on the group as userData.counts (and in
model-library/advocate-south-works-hospital/stills/advocate-south-works-hospital.json). Options: `landscape`, `canopies`,
`rooftop` (all on); the footprints function honours `canopies`. No canvas textures (plain matte colours), so the
GLB matches the map.
```

## Sources

As listed in the header above. The images in `refs/` are this model's own renders (contact sheets of its stills);
no outside image is committed. Anything not openly licensed stays in the gitignored `private/`.

Not verified when committed: this file was written from the header, not by the run that built the model.
