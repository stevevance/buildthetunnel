# Advocate Trinity Hospital at South Works (`advocate-south-works-hospital`)

Made: 2026-12-16. Last changed: 2026-12-31.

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
west; rooftop units. The site (option `landscape`), line by line from the plans: the ring road, the main drive from DuSable
Lake Shore Dr. opposite S. Farragut Dr. with its planted median, the access at 81st St, the drop-off court, the emergency
and ambulance drives and the dock yard, with curbs, lane lines, arrows, stop bars and crosswalks; the walks, the lawn path,
the pond paths and their two seating pads, the plaza at Brandon Ave, the dining terrace; the west lawn, the woods, the
detention pond with a planted edge, the planting beds, the shrubs and every tree the landscape plan draws; the garden west
of the ring road (the community garden, by its raised beds; the plan doesn't label it); the bike racks; two blank entrance
signs. The parking lots (option `parking`): islands, stall lines, accessible stalls and aisles.

NOT DRAWN: DuSable Lake Shore Dr., Brandon Ave and the street changes there (the map draws the streets); site lights (the plan
shows none); the red and orange dots on the west lawn, the hatched band along its north edge and the containers and
equipment in the dock yard (the plan doesn't say what they are); the Illinois Quantum and Microelectronics Park (its own
module, quantum-park-south-works); lettering, people and cars.

Coordinates: local metres, x east, y up, z south, about ADVOCATE_SOUTH_WORKS_HOSPITAL_CENTRE; correct for any origin.
y = 0 is the ground, 182.6 m NAVD88; the site is flat. Everything is built in the building's frame: u east from the west
wing's west wall, w south from the lobby's north wall. The plan is square to state plane north, so the frame is turned
0.55 degrees counter-clockwise from true north: x = BX + u cos + w sin, z = BZ - u sin + w cos.

MEASURED
  - Ground: 2022 Cook County LiDAR bare earth 182.38-182.84 m NAVD88 along a 288 m line across the site
    (model-library/advocate-south-works-hospital/refs/lidar-diag.csv; before construction, flat fill). y = 0 = 182.6 m.
  - Position: the colour site plan was fitted to a current aerial photo and to OSM's streets and paths, over the
    whole sheet (the bus loop, Farragut Dr., both Lake Shore Dr. crossings, Brandon Ave and its cross streets): 0.2062 m a
    pixel across and 0.1993 m down (the slide was stretched 3.5%), turned 0.55 degrees. The streets agree within about 1 m.
    The black-and-white civil plan, laid over it, has the same scale both ways (0.468 m a pixel; its own scale bar gives
    0.469). This put the building 6.7 m west and 20.5 m north of the first version, which had been fitted to OSM way
    1527332343, whose west and north-west edges aren't the property line.
  - The sidewalks along DuSable Lake Shore Dr. and Brandon Ave: OSM's lines, so they meet the map's.
FROM THE DESIGN (Plan Commission presentation, March 2026: the civil "Site Plan" and the "Site Landscape Plan" sheets)
  - Every road edge, curb, island, walk, bed, stall row, crosswalk and tree: traced in refs/site-plan.py and below, good to
    about 0.5 m.
  - Parking: the sheet's table has Lot A 124 + 15 accessible, B 161 + 12, D 19 + 4, E 4 + 1 and 3 ambulances, F 23 + 2: 368 in
    all. The stalls here are the ones its lines draw: the same everywhere but Lot A, where the lines make 130 + 15 (374 in all).
  - Footprint, from the level 1 floor plan: west wing u 0-35.7, w 9.7-50.4; lobby and diagnostic block u 35.7-105.8,
    w 0-64; receiving wing u 25.5-42, w 50-85.9. The site plan agrees within 0.5 m. The bed tower from the level 3 plan: u 0-87,
    w 9-33.4 (the lighter roof east of it is the podium's).
  - Five storeys, 97 ft (29.6 m) at the most (Chicago YIMBY, Urbanize): the penthouse top. The full-building permit
    (101082647, issued 7 December 2026) also says five storeys plus an elevator penthouse; it gives no height or floor area.
  - Materials and pattern from the renderings and the massing views: grey panel podium with tall glazed bays and
    dark fins, a dark recessed band under the light metal bar, the framed north ribbon with vertical fins, a long
    thin entry canopy, the emergency canopy on the north-east corner, the ambulance canopy (u to 117.4, w 50-63.5, as on the
    site plan), the dock on the west.
ASSUMED
  - Storeys: podium 2 x 5.5 m to an 11.0 m roof, parapet 11.8 m; the bar's recessed band 10.5-12.6 m (set back
    1.2 m), its three floors to a 25.0 m roof, parapet 25.8 m; penthouse u 30-58, w 14-28, to 29.5 m.
  - Canopies: main u 40-100, 7 m deep, 5.6-6.2 m; emergency 4.8-5.4 m, to u 114 and w 14; ambulance 5.0-5.7 m; dock 4.8-5.3 m.
    Columns 0.4 m square, kept out of the drives.
  - Bay and window sizes, rooftop units; curbs 15 cm; the colours of the paving, of the lane lines (yellow between
    opposing lanes) and the accessible stalls' plain blue squares; the arrows' exact shapes.
  - Trees drawn a little smaller than the plan's 3.9 m circles (3.1-3.8 m), 8.5-11.5 m tall; the woods filled at the plan's
    spacing; the sizes of shrubs, raised beds, bike racks and signs.

Sources: model-library/advocate-south-works-hospital/advocate-south-works-hospital.md. Counts are on the group as userData.counts (and in
model-library/advocate-south-works-hospital/stills/advocate-south-works-hospital.json). Options: `landscape`,
`parking` (off: lawn where Lots A, B and F are, without their stalls, islands and trees; Lots D and E stay, since the
emergency and ambulance drives run through them), `canopies`, `rooftop` (all on); the footprints function honours `canopies`.
No canvas textures (plain matte colours), so the GLB matches the map.
```

## The site plan (2026-12-23)

The first version stood on a bare slab with guessed rows of trees, 21 m too far south-south-east. The site was redrawn from
the hospital's own plans, and the building moved to where they put it. `refs/site-plan.py` holds the traced outlines (roads,
curbs, lots, walks, beds) and cuts them into the pieces in the module's `SITE` block, so to change the site edit it and run
`python3 refs/site-plan.py advocate-south-works-hospital.js`. Stalls, markings and trees are lists in the module itself.

## The permits (2026-12-31)

Checked against the City's building permits data on 2026-12-31. All are at 8000 S Lake Shore Dr; "cost" is the applicant's estimate for
that permit alone, so none of them is the project's $300 million.

| Permit | Issued | What | Cost | Contractor | Status |
|---|---|---|---|---|---|
| B101082819 | 2026-06-26 | Wreck and remove concrete foundations in 8 places | $3,500,000 | Brandenburg Industrial Service | Active, progress inspections |
| B200510346 | 2026-09-15 | Temporary 800 A electrical services for the construction | $150,000 | not looked up | Complete |
| 101079464 | 2026-10-07 | Phase 1: steel piles only | $1,923,323 | Power Construction | Active, inspections |
| 101082647 | 2026-12-07 | Phase 2 of 2: the full building, 5 storeys plus an elevator penthouse, Type 1A, I-2 with group B, sprinklered | $130,550,418 | Power Construction | Phased permitting, inspections |

- **They agree with the model** on the storeys (5) and a penthouse above them, so its shape is unchanged. They give no height, footprint or floor area,
  so the 97 ft top and the footprint still rest on the March 2026 presentation, and no later drawing was found.
- **Architect:** both new-construction permits name Robert T. Eicken of La Grange, an individual; the permit data doesn't give a firm. The presentation and
  the press name CannonDesign. Whether Eicken works there wasn't checked, so the header keeps CannonDesign.
- **Structural engineer** on the piles permit: Brad V. Strandquist, Seattle.
- **Drawn as finished**, not under construction (Steven, 2026-12-20).
- Fixed the same day: places where two surfaces shared a plane and could flicker (the north ribbon's ends, the south
  mullions' tops, and the lawns' edges behind some curbs). No visible change in shape.

## Sources

- City of Chicago, Building Permits (public data), https://data.cityofchicago.org/Buildings/Building-Permits/ydr8-5enu: the four permits above, read
  2026-12-31. On Chicago Cityscape: https://www.chicagocityscape.com/permit/101082647

- "Site Plan" (civil, black and white, with the parking table), "Site Landscape Plan (Preferred Plan)" and the site
  traffic plan: Advocate New Trinity Hospital, Chicago Plan Commission presentation, March 2026 (CannonDesign),
  https://www.chicago.gov/content/dam/city/depts/zlup/Planning_and_Policy/Agendas/cpc_materials/03_2026/Advocate_New_Trinity_Hospital_CPC_PD_ppt.pdf
  The largest copies found: the traffic plan at Chicago YIMBY (3126 x 2085 pixels),
  https://chicagoyimby.com/2026/03/plan-commission-approves-new-advocate-trinity-hospital-in-quantum-park.html, and the
  civil plan at Urbanize Chicago (1771 x 1027), https://chicago.urbanize.city/post/advocate-health-care-details-new-trinity-hospital-plan.
  Look-only: kept out of the repository.
- OpenStreetMap (ODbL) for the streets and sidewalks the plan was fitted to; the Esri World Imagery aerial, look-only.

The building's sources are in the header above. No outside image is committed. Anything not openly licensed stays in the gitignored `private/`.

Open sources only: no (the designer's drawings and renderings, and the Esri aerial).
