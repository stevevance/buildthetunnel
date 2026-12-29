# Ryan Hall (Patrick G. and Shirley W. Ryan Hall)

2190 Campus Drive, Evanston. Northwestern University's building for nanofabrication and molecular self-assembly; home of INQUIRE, its quantum
institute. Module: `ryan-hall.js` (`buildRyanHall`, `ryanHallSite`, `RYAN_HALL_CENTRE`, `RYAN_HALL_BBOX`). Detail list: `refs/DETAILS-2026-12-26.md`.

## Notes

- y = 0 is the entrance plaza, 179.85 m NAVD88. The pack's `ndsm.npy` reads up to 6 m too tall on the west and penthouse roofs, because the
  bare-earth model dips under the building. Heights here come from the LiDAR's surface model, sampled at 26 points.
- North side: the 2008 photo's camera was solved from the outline and roof heights, and the windows projected onto the walls.
- East side: Cook County's 2016 orthophoto leans enough to show it: four wide glazed bays with three storeys of glass, a projecting ground
  floor and a pale strip along each window's head. The 2017 one agrees.
- `plaza: false` leaves out the paving, lawn, planting, benches and granite walls.
- Silverman Hall, joined on the south, isn't modeled: only a blank party wall at z = 34.

**Assumed:** upright mullions, spandrel rows and ground-floor windows on the long sides; the pale strips read as sunshades; the glazed east
door at the top of the steps, and the handrails; the slit on the west side's exact width; the west areaway's covers (light and dark
patches in the 2010 orthophoto); reveal depths; the bridge's underside and mullions; small vents and the units in the open wells;
planting species and sizes; three of the six trees; light grime; the wall color (matched by eye to the 2008 photo, taken in shade; made warmer and lighter 2026-12-29).

## Sources

Made: 2026-12-26. Last changed: 2026-12-29.

| File | Source | License | Date | Shows; what the model took |
|---|---|---|---|---|
| `refs/ryan-hall-north-2008.jpg` | Madcoverboy, Wikimedia Commons, [File:Ryan Hall Northwestern.jpg](https://commons.wikimedia.org/wiki/File:Ryan_Hall_Northwestern.jpg) | CC BY-SA 3.0 | 2008-05-10 | North end: windows, bands, entrance, name, colors, plaza |
| `refs/campus-aerial-2011.jpg`, crop `refs/ryan-hall-aerial-crop-2011.jpg` | vxla, Wikimedia Commons, [File:Northwestern University (5458317089).jpg](https://commons.wikimedia.org/wiki/File:Northwestern_University_(5458317089).jpg) | CC BY 2.0 | 2011-02-18 | West side's bays, tower, penthouse, bridge |
| `private/pack/osm.json`, `buildings.json` | OpenStreetMap, way 42703498 | ODbL | 2026-12 | Outline |
| `private/pack/ndsm.npy`; point samples | ISGS, Cook County LiDAR, `IL_Cook_DSM_2022` and `IL_Cook_DTM_2022` (data.isgs.illinois.edu/arcgis/rest/services/Elevation) | Public | 2022 | Roof heights, ground |
| `private/pack/ortho.jpg` | Cook County, `CookOrtho2025` | Public service | 2025 | Penthouse and roof units |
| `private/county/CookOrthoPan1998.jpg`, `CookOrthoPan2003.jpg`, `CookOrtho2009.jpg` to `CookOrtho2025.jpg` (one per year) | Cook County, `https://gis.cookcountyil.gov/imagery/rest/services/<file name>/ImageServer`, 0.5 ft pixels, EPSG:3435, 300 x 300 ft, returned extent checked | Public service | The year in each name | 2009: plaza, benches, granite walls. 2010: west areaway. 2015: walks. 2016: east wall and steps. 2017: east wall. 1998: before the building. Others: roof only |

The county's CookViewer page opens without a login, but no oblique views were found in its page source; its script bundle wasn't searched.
Nothing outside the allowed sources was used: no Google Maps, Nearmap or Mapillary.
