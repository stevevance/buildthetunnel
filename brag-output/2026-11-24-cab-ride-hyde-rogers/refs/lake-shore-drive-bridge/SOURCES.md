# Lake Shore Drive bridge (Outer Drive / Link / FDR Memorial Bridge): sources

| File | Source | Author / publisher | License | Date | Shows | Taken from it |
|---|---|---|---|---|---|---|
| photo1.jpg | https://commons.wikimedia.org/wiki/File:GENERAL_VIEW_OF_BRIDGE,_LOOKING_WEST,_BRIDGE_CLOSED_-_Chicago_River_Bascule_Bridge,_Outer_Drive,_Spanning_Chicago_River_at_Outer_(Lakeshore)_Drive,_Chicago,_Cook_County,_IL_HAER_ILL,_16-CHIG,_131-4.tif (LoC https://www.loc.gov/pictures/item/il0619/) | Historic American Engineering Record, HAER IL-54 photo 4 | Public domain | 1980s | The bridge closed, from the lake, looking west | Pier masses rising to the upper deck, towers on the outer corners, truss between the decks |
| photo2.jpg | HAER IL-54 photo 1 (same record, 131-1) | HAER | Public domain | 1980s | The same view | As above |
| photo3.jpg | https://commons.wikimedia.org/wiki/File:Lake_Shore_Drive_crossing_the_Chicago_River.jpg | PerfectSoundWhatever | CC0 | 2022-04-15 | Side elevation from the river | Warren truss with verticals, red-brown paint, curved girder soffit, yellow fender blocks, stone pier faces |
| photo4.jpg | https://commons.wikimedia.org/wiki/File:Outer_Drive_Bridge_and_Chicago_Harbor_Lock_(2009).jpg | Nicholas Hartmann | CC BY-SA 4.0 | 2009-07-25 | Aerial from the west, harbor lock beyond | Plan arrangement, tower crowns, lamp posts |
| photo5.jpg | https://commons.wikimedia.org/wiki/File:Chicago_in_2022_Lake_Point_Tower_Condominium_and_the_Outer_Drive_Bridge_(52051543575).jpg | Chris Rycroft | CC BY 2.0 | 2022-03-20 | A pier and its two towers from the river | Tower shaft, window slots, stepped crown, pedestal |
| photo6.jpg | https://commons.wikimedia.org/wiki/File:Outer_Drive_Bridge_Chicago_-_opened_for_sailboats_2011.jpg | Marcin Wichary | CC BY 2.0 | 2011-04-30 | Leaves raised | Leaf framing, tower windows |
| lidar-dsm-dtm-grid.png | ISGS IL_Cook_DSM_2022 and IL_Cook_DTM_2022 image services, sampled on a 2 m grid (lidar-grid.py) | Illinois State Geological Survey / Cook County | Public data | Spring 2022 | DSM and DTM minus 179.4 m, OSM bridge houses and pier outlined | Deck, trail, tower roof, river and grade heights; deck edges |

OSM (ODbL), via `cli/overpass.php`: bascule ways 377866949-377866952, bridge outline 546969237, north pier 751520467,
bridge houses 1554602673, 1554602674, 542088682, 751520451, Lakefront Trail / Navy Pier Flyover ways 1277609799,
1277609800, 756335277.

Nothing outside MODELING.md's allowed list was used. No Google, Nearmap or Mapillary. HAER IL-54 at the Library of
Congress appears to have photographs only (no measured drawings were found for this bridge).

## v2 (2026-12-03): approaches, exit ramp, lower drive, Navy Pier Flyover

| File | Source | Author / publisher | License | Date | Shows | Taken from it |
|---|---|---|---|---|---|---|
| photo7.jpg | https://commons.wikimedia.org/wiki/File:Navy_Pier_Flyover_-_Chicago,_IL_-_July_2023.jpg | AlphaBeta135 | CC BY 4.0 | 2023-07-03 | The flyover deck beside and under Lake Shore Drive's upper deck | Light steel railings with mesh panels, light concrete deck, yellow centre line; the drive's beige concrete fascia and parapet over dark girders |
| photo8.jpg | https://commons.wikimedia.org/wiki/File:Navy_Pier_Flyover_entrance_near_Illinois_St_-_Chicago,_IL_-_July_2023.jpg | AlphaBeta135 | CC BY 4.0 | 2023-07-03 | The flyover near Illinois St | Railing posts and panels, concrete barrier |
| lidar-approaches-plot.png | ISGS IL_Cook_DSM_2022 / IL_Cook_DTM_2022, 3 m grid over REF x -40..104, z -330..349 (lidar-grid-approaches.py; data in private/lidar_grid_approaches.json) | ISGS / Cook County | Public data | Spring 2022 | DSM minus max(DTM, 0), with OSM centrelines, 400 Lake Shore's site, DuSable Park and BRIDGE_N | Deck heights along every run, deck edges, where bare earth rises (north stop), open water at BRIDGE_N |

OSM (ODbL), via `cli/overpass.php` (private/osm-approaches.json): upper LSD 59583591, 59583611, 1013539938,
377866954, 59583596, 995427059, 377866953; exit ramp 24800188 (and 24800186 at grade); Randolph/Wacker ramps 24952484,
24952506; Lower LSD 133743736, 827643224, 1021843336, 133743732; Navy Pier Flyover 756335277, branch 267163766,
connector 267163986; flyover outlines (man_made=bridge) 927021733, 927021734, 751729630. No building ways on these
structures. Nothing outside MODELING.md's allowed list was used (no Google, Nearmap or Mapillary).
