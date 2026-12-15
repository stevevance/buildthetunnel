# Griffin Museum of Science and Industry (griffin-msi): sources

Nothing outside MODELING.md's allowed list was used: no Google, Nearmap or Mapillary, no news or museum images (none
were needed, so `private/` holds only the LiDAR rasters).

## Data

| File | Source | License | What the model took |
|---|---|---|---|
| osm.json | OpenStreetMap, way 24826230 and nearby buildings, via Chicago Cityscape's `cli/overpass.php`, 2026-12-03 | ODbL | Every outline; the footprint ring in the module |
| private/DSM.tif, private/DTM.tif | ISGS Cook County 2022 LiDAR, `Elevation/IL_Cook_DSM_2022` and `IL_Cook_DTM_2022` ImageServer `exportImage`, 1e-5 deg grid | public | Every height (see the module header) |
| lidar-dsm.png | own plot (`lidar_plot.py`): DSM - 178.7 m with the OSM outlines, local metres | - | Layout check |
| sample.py | own sampler: boxes and lines of DSM/DTM in local metres | - | The measured numbers |

## Photos (commons/, about 1600 px; list.tsv has each URL)

All from Wikimedia Commons, Category:Museum of Science and Industry (Chicago) exterior; downloaded 2026-12-03.

| File | Author | License | Date | What it shows / what the model took |
|---|---|---|---|---|
| msi-01, msi-02 | TonyTheTiger | CC BY-SA 4.0 | 2020-08-11 | Aerials from the north: the copper arm roofs with skylight bands, the dome's stepped rings and lantern, the small corner domes, the 6-column north portico and its stair, the pavilions' cross roofs, domes and porticos, the Space Center dome |
| msi-03 | Chicago Aerial Survey (Newberry) | public domain | 1930 | Context only (the 1930 rebuilding) |
| msi-04 to msi-07 | Warren LeMay | CC BY-SA 2.0 | 2024-02-17 | The apsidal bays: four engaged columns, relief panels, the attic |
| msi-08 to msi-16 | Warren LeMay | CC BY-SA 2.0 | 2024-02-17 | East pavilion: tetrastyle pedimented portico, caryatid porch at the end, wall bays with relief panels, attic of patterned panels, green dome |
| msi-17 | Jules Verne Times Two | CC BY-SA 4.0 | 2022-07-27 | A caryatid porch: four figures, entablature, the patterned attic (the wall texture's frieze) |
| msi-18 | John Lodder | CC BY 2.0 | 2017-05-29 | Caryatid porch |
| msi-19, msi-20 | Warren LeMay | CC BY-SA 2.0 | 2024-02-17 | North front, flagpole (not modeled) |
| msi-21 | Monika Bonckute | CC BY-SA 3.0 | - | The dome and green roofs from Lake Shore Drive |
| msi-22 | goatling | CC BY-SA 2.0 | 2004-08-01 | The south front across the Columbia Basin: free-standing colonnades either side of the South Portico |
| msi-23 | Richie Diesterheft | CC BY 2.0 | 2006-06-06 | North front panorama |

Not used: the Historic American Buildings Survey (not searched within the budget), Flickr beyond the Commons copies,
Eric Allix Rogers's photos (not searched), the museum's own images.
