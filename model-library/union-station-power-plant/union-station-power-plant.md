# Union Station Power House (Union Station Power Plant): sources

Model: `assets/union-station-power-plant.js`. Nothing outside MODELING.md's allowed list was used (no Google Maps, YoChicago, Mapillary or Nearmap).

## Photos (Wikimedia Commons, saved at 1600 px on the long side)

| File | Commons page | Author | License | Date | Shows | The model took |
|---|---|---|---|---|---|---|
| `commons-wilson-2004-from-roosevelt-bridge.jpg` | https://commons.wikimedia.org/wiki/File:Chicago_20041004_19_northwest_from_Roosevelt_Rd._bridge_(8596978648).jpg | David Wilson | CC BY 2.0 | 2004-10-04 | The south and east walls and both stacks, from the Roosevelt Rd bridge | The south wall's six strips in three pairs; the east wall's nine in three threes; the stone block over each strip; the lighter base; the set-back attic ("301 TAYLOR"); colours |
| `commons-locosteve-2011-steam-plant.jpg` | https://commons.wikimedia.org/wiki/File:Steam_Plant_at_Conleys_Patch_Chicago_(5994548818).jpg | Loco Steve | CC BY 2.0 | 2011-07-26 | The west and north walls from the yard | The west wall's nine strips; the black banded stacks; the north wall's two black flues; the thin rust-coloured stack; the base's windows |
| `commons-mobilus-2013-rail-images.jpg` | https://commons.wikimedia.org/wiki/File:Chicago_Rail_Images_(8745810199).jpg | Mobilus In Mobili | CC BY 2.0 | 2013-05-08 | Aerial looking south down the river: the plant north of the Roosevelt Rd bridge, on the west bank | The setting only |
| `commons-bovino-2010-chicago-115.jpg` | https://commons.wikimedia.org/wiki/File:Chcicago_(115)_(5613208926).jpg | Antonio Bovino | CC BY 2.0 | 2010-05-02 | The plant from far across the yards | The outline only |

## Measurements

- **2022 Cook County LiDAR** (ISGS `IL_Cook_DSM_2022` and `IL_Cook_DTM_2022` image services), sampled by `lidar-grid.py` (output: `lidar-grid.json`): a 2.5 m grid over the site and a 0.75 m grid round each stack. Roof 31.0 m above the ground (179.0 m NAVD88), parapets 33-34 m, raised middle 33.0 m, east stack 56.6 m, west stack 53.5 m (highest sample), river 3 m below the dock.
- **OpenStreetMap** (c) OpenStreetMap contributors, ODbL: the building, way 155559109 ("Union Station Power Plant", 7 levels); the stacks, ways 1483938271 and 1483938272; the river wall, way 1325476088.

## Facts and status

- Preservation Chicago, "THREATENED: Amtrak Advances Plan to Replace Chicago Union Station Power House with a Maintenance Shed" (2021-01-31), https://www.preservationchicago.org/threatened-amtrak-advances-plan-to-replace-chicago-union-station-power-house-with-a-maintenance-shed/ : Art Deco, 1931, Graham, Anderson, Probst and White; threatened with demolition, not demolished.
- A web search on 2026-12-04 found nothing saying it has been demolished, and nothing newer than that about the building itself. Its standing in December 2026 is not confirmed by a dated source.

## Tried and not used

- Cook County's `CookOrtho2025` image export failed twice (HTTP 500.37), so no orthophoto was used for the roof.
- No HABS/HAER record was looked for (time).
