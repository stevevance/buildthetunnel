# NewCity: reference images

The images behind `model-library/new-city/new-city.js`: NewCity, 1457 N Halsted St / 1500 N Clybourn Ave, Lincoln Park (OKW Architects,
opened 2014-15): the Residences at NewCity tower and its podium, the north building, the main block (Mariano's and the
cinema) and the garage. Footprints are OpenStreetMap's (ways listed in the module's header); heights are the 2022 LiDAR.

No openly licensed photograph of NewCity turned up on Wikimedia Commons (a search for "NewCity Chicago Halsted" found
none), so every photograph is the architect's, in `private/` (gitignored). YoChicago, Google Maps, Mapillary and Nearmap
were not used.

## Public domain and my own plots (in this folder)

### naip-usgs-naipplus-new-city.png
- **Source:** USGS NAIP Plus image service, exportImage over -87.6495, 41.9068 to -87.6455, 41.9097 (EPSG:3435, 900 px),
  https://imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPPlus/ImageServer
- **Author / license:** USDA Farm Service Agency NAIP, via USGS; public domain. **Date:** the service's current Cook County
  mosaic (2019 or later), fetched 2026-11-27.
- **What it shows:** the block from above: the north building's green roof crossed by paths, the plaza with its fountain,
  the main block's white roof, the tower's white roof and the pool on the podium, the garage's grey top deck.
- **What the model took:** the roof finishes (green roof and paths, membrane, deck, pool), the plaza's opening between the
  buildings; since 2026-12-24 also the roof walks and pads, rooftop units, the step between the cinema's box and the low front,
  the penthouse, the fountain, the drive and the planted beds.

### lidar-2022-height-above-ground.png, lidar-2022-main-block-10-30m.png
- **Source:** my plots of the ISGS 2022 Cook County LiDAR, DSM minus DTM on a 4 m grid (IL_Cook_DSM_2022 and
  IL_Cook_DTM_2022 image services, https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/), with OSM's outlines.
- **What the model took:** every height (tower 66 m, penthouse 72 m, main block 24 m, garage deck 21.6 m, podium 16.6 and
  15.6 m, north building 12.4 m), and the tower's narrowing ends; since 2026-12-24 also
  the 12 m low front and the 25-27 m stair housings on and beside the garage.

## Not openly licensed (in private/)

All from OKW Architects' project page, https://okwarchitects.com/newcity, photography credited to Defined Space
(2015-16); copyright the photographer / OKW; fetched 2026-11-27 at 1500 px.

| File | What it shows | What the model took |
|---|---|---|
| okw-DS1527_5675.jpg | the tower from the plaza (north-east), its podium and the garage's edge | blue glass, white slab edges, the rounded all-glass prow, balcony stacks on the long face, the podium's silver ribbed panels and top-floor ribbon window, shopfronts; the 15 glass floors, where each balcony stack and the loggia bay stand, the plaza's paving, poles and bollards |
| okw-DS1527_7434.jpg | the tower's Halsted St entrance | the podium's grey panels; balconies (white slab, glass rail); the set-back bay and the plain panel over the lobby, louvres, the open corner bay's column |
| okw-DS1527_5632.jpg | the plaza at dusk: the cinema block and fountain | the cinema's box of light and mid-grey panels, the glass curtain wall on the plaza side, the ribbon of second-floor glass; the curved front's brick piers, the atrium's corner, the stair tower's windows, the fountain and flower beds |
| okw-NewCityMay31_11_rev2.jpg | aerial from the north toward downtown | the green roof, the tower's proportions, the main block's white roof; the Halsted St front bay by bay, the entrance bay, the green roofs, the yellow stair housing, the beds |
| okw-DS1527_4057.jpg, okw-DS1527_4852.jpg, okw-DS1527_7009.jpg | interiors (apartment, amenity room, lobby) | nothing |

## Notes: the 2026-12-24 rework

Rebuilt everything but the footprints, the site ring and the main heights, to match the photos.

- **Tower:** separate balcony stacks (four full and two short on the east, five on the west), the east side's recessed loggia
  bay with round columns, an open corner bay on the west, white slab edges and cornice, a rounded prow over a set-back
  amenity floor on columns, a longer penthouse with a plant well.
- **Podium:** random grey panels, darker on Halsted St; shopfronts, louvres, a partial ribbon window; the lobby's
  projecting panel; planted edges, terrace and pool deck.
- **North building:** the roof's real walks, pads and units; the curved entrance bay; brick at the plaza end.
- **Main block:** the low curved front, the cinema's box set back behind it, the atrium, the chillers' roof, the stair tower,
  rooftop units, the round corner tower.
- **Garage:** real spandrels and piers, parapet, light poles, two housings, the two courts kept.
- **Plaza (new):** paving, oval drive, boulder fountain, beds, trees, poles, bollards, benches, umbrellas, a slatted canopy.
- The street on the south is Schiller St (OpenStreetMap); the old notes called it Blackhawk St, which meets the drive.

**Measured:** footprints, courts and pool (OpenStreetMap); main heights (LiDAR). Roof layouts, the box's edges, fountain and beds
are traced from the aerial, good to about 1-2 m. The low front and stair housings are read off the LiDAR plot's
colors, to about 1 m. The garden at Schiller and Ogden and the garage's two Schiller St doors follow OpenStreetMap.

**Assumed:** the window rhythm on Clybourn Ave and Schiller St (no photo shows either face on); the atrium's (19.4 m) and round corner
tower's (16.8 m) heights; the west balconies' exact places; the podium's Schiller St side; panel lengths and greys; plant
kinds, terrace furniture, and the exact places of poles, bollards, benches and umbrellas. The yellow housing on the garage is as in
the architect's aerial and may have been repainted. The pale walls give off a little of their own color, because the map's
shade turned the silver panels dark grey.

About 59,000 triangles, 37 materials, 41 meshes. Not drawn: signs, names, logos, cars, people.
