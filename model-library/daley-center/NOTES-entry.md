- **Daley Center: the Chicago Picasso added** (2026-12-14, models droplet, Dev Map; `assets/daley-center.js`, option
  `picasso`, default true). Public domain in the U.S. (Letter Edged in Black Press, 1970), so drawn from 12 Commons
  photos: the face, the neck and bell, the spine, two crescent wings splayed 31 degrees, and the saddle-shaped shoulders, all
  as 10 cm extrusions of their outlines in the tower's `corten` material; 26 instanced rods across the wings' openings;
  a granite base 13.5 by 10.5 m, 0.45 m above the plaza. Position from OSM way 124865476, moved 0.75 m east to where
  the 2022 LiDAR sees the base and steel; height the published 15.2 m (the DSM's best return is 11.8 m on thin plates).
  +1,960 triangles (10,744 in all), no new materials; footprints, site and other exports unchanged. No Chrome on the
  droplet: built and exported in Node (`refs/daley-center/node-build.mjs`, paving untextured in that GLB), stills from
  a PIL renderer (`render.py`), and **scene-lint didn't run** (it stalled without Chrome), so lint it on the Mac. OSM puts
  the Eternal Flame at local [48.6, 43.9], not the model's assumed [-2, 52]; left as it was.
- **Daley Center: Picasso and plaza revised** (2026-12-13, Mac, Steven's review of the droplet stills). From 18 more
  Commons photos (`refs/daley-center/more/`): the shoulders plate is also the slide, its low edge on the granite base
  3.3 m in front of the spine, rising north at 38 degrees, its top edge two tall rounded lobes 4.95 m high, with
  straight edges flaring to the base's corners (`PIC_SLIDE`, `PIC.shoulders`); the wings lean forward, their tops near
  the spine meeting above the face, their feet at the back on the lobes, splayed 36 degrees (was 31); the face redrawn
  (a flat-topped brow with pointed ends, a straight nose 1.2 m wide, a rounded tip), and the eye (an almond ridge with
  two pupils) and the nostrils are raised attachments, not holes. Granite now looks like granite: a speckled texture,
  UVs in metres on every block (`Batch.box`). Benches: rough slabs on two blocks with the gap under. The pedway stairs'
  well is drawn facing in only (`Batch.quad`), so nothing below the plaza can show outside the opening. 11,932
  triangles, 21 materials (GLB export in Chrome, paving textured). Stills and GLB in `previews/daley-center/v2/`.
