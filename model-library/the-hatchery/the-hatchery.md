# The Hatchery (135 N. Kedzie Ave., Chicago)

A food business incubator by Wight & Company (architect) for IFF, Allies for Community Business (then Accion) and ICNC; opened December
2018. Built 2026-12-23, tier M. It stands across Kedzie Ave from `hub32-kedzie`, which draws the streets, curbs, sidewalks and the L.

## Notes

- **Plan (measured):** OpenStreetMap way 524259805, checked against the 2022 LiDAR's roof edges, Cook County's 2025 aerial and parcels
  (`refs/lidar-fit.py`, `refs/aerial.py`). They agree within about 0.5 m.
- **Heights (measured, 2022 LiDAR, above ground at NAVD88 182.88 m):** flat roofs 4.8 m (parapet 5.1), raised roof 7.1, roof screen 6.7, link
  behind the patio 4.1, roof units 6.3 to 6.7, east building 5.7 to 7.2 under its bowed roof and 7.5 on its flat half, its wings 4.7, the
  yard's roofs 3.8.
- **The east building** (OSM 209382932, 3109 W. Lake St.) is included because it touches the new wings and was finished in the same project's
  photos. It is probably the 1920s building the project reused; no source found names it outright.
- **Seen in photos:** the Kedzie side, the plaza side, the raised roof, the south walls (from a distance), every roof, the plaza.
- **Assumed:** all walls on Lake St (windows and finishes copied from the plaza side), the walls onto the patio, the east building's doors and
  windows and its east side, the exact places of the south doors, the yard's walls and boxes, plant kinds, patio furniture, bike racks,
  light grime.
- **The sign** is the building's own, as photographed in 2018-19. The offices' "Accion" sign is left out: that group has since been renamed,
  and no newer photo was found.
- **No parking lot** or driveway is drawn; that ground stays plain map.
- **The ground** starts on hub32-kedzie's own sidewalk corners, at the same 0.15 m. The big tree by the sidewalk belongs to that model.
- `refs/map-test.mjs` draws both models on a local copy of the Development Map.

## Sources

| File | URL | Author / publisher | License | Date | Shows | Taken from it |
|---|---|---|---|---|---|---|
| refs/osm.json | openstreetmap.org/way/524259805 | OpenStreetMap contributors | ODbL | read 2026-12-23 | Building outlines | The plan |
| refs/aw.jpg, ae.jpg, all.jpg | gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer | Cook County | public | 2025 | Roofs, plaza, planting | Roof units, skylights, fans, beds, trees, paving |
| refs/lidar-grid.json, lidar-east.json | data.isgs.illinois.edu, IL_Cook_DSM_2022 and IL_Cook_DTM_2022 | Illinois State Geological Survey, Cook County | public | 2022 | Heights, 1 m samples | Every height; roof edges |
| private/787.jpg, 788.jpg | Chicago Cityscape's own library, item 402 | Chicago Cityscape | look-only here | 2018-11-03 | From the air, nearly finished | Massing, columns, tree pits, south doors, east building's dark walls |
| private/899.jpeg, 900.jpeg | same, item 465 | Chicago Cityscape | look-only here | 2019-01-05 | From Kedzie Ave | Colors by day, the sign |
| private/a2.jpg, a4.jpg, a5.jpg, w1c.jpg | wightco.com/work/hatchery | James Steinkamp Photography, for Wight & Company | look-only (private) | about 2019 | From Kedzie at dusk; the plaza by day | Facades, overhead door, corrugated panels, fence, lobby, sign |

Facts only: the City's press release of 2018-12-06, Building Design + Construction, Next City and wightco.com. Wikimedia Commons (search and a
250 m radius) and Flickr's openly licensed photos had no usable photo of the building. No Google imagery and no Nearmap.
