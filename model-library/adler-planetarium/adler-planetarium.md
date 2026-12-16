# Adler Planetarium (`adler-planetarium`)

1300 S DuSable Lake Shore Dr. The 1930 Art Deco planetarium by Ernest A. Grunsfeld Jr. (twelve-sided rainbow granite
drum, bronze zodiac plaques, copper dome) and the 1999 Sky Pavilion by Lohan Associates (glass half ring on the lake
side), on its granite terrace with berms, the west stair and the plaza; Doane Observatory drawn plainly. For Chicago
Cityscape's Real-Time Development Map; standalone, not in the film.

Exports: `buildAdlerPlanetarium({ THREE, origin, plaza = true, observatory = true })`, `ADLER_PLANETARIUM_CENTRE`
[-87.6068, 41.86636], `ADLER_PLANETARIUM_BBOX` [-87.60815, 41.8658, -87.60575, 41.86692], `adlerPlanetariumSite(origin)`,
`adlerPlanetariumBuildingFootprints(origin, { observatory })`.

## Notes

- y = 0 is the lawn grade round the terrace, 183.6 m NAVD88. Terrace 4.1 m, plaza 0.4 m, drum roof 10.6 m, dome top
  26.6 m (210.2 m NAVD88), all from the 2022 LiDAR (refs/lidar-ew.csv, refs/lidar-ns.csv, refs/lidar_summary.py).
- Refined 2026-12-15 (on the Mac): the dome's profile refitted to both LiDAR sections (a sphere of 12.2 m centred on
  the springing line at y 14.4; the old 11.5 m hemisphere on a 15.1 m tier was 1-2.7 m low at r 10-12), so the upper
  stage now stops at 13.45 m under a band, and the dome rises from a stepped base (granite step, copper ring). The
  dome has 24 standing-seam ribs (geometry, 7 cm proud), a crown cap over the oculus, and one 1024 x 512 canvas for
  the whole dome: 34 courses of grey-green panels, seeded darker runoff streaks, lighter bloom, a shadow at its foot.
- The drum: real recessed bays (0.45 m deep; the west entrance bay 0.9 m deep, full height, three bronze surrounds
  with doors, transoms and windows), bronze-framed dark windows in the bays, corner piers 0.3 m proud with the bronze
  zodiac plaques on them (plain panels, six on the open corners), a frieze and cornice with undersides, a stepped-back
  coping, and a membrane roof inside it. Granite repainted greyer pink, mottled.
- Shade and wear are baked into vertex colours (no shadow maps on the Development Map): foot-of-wall contact
  shadows, the undersides of the bands, recess backs, jambs and soffits, inside corners by the piers, the terrace
  round the drum and beside the gable glass, the pavilion roof beside the drum; seeded water streaks under the
  coping, browner splash staining at the foot, the copper's green-grey runoff on the upper stage, worn paving and
  stair. In Node (GLB) the vertex colours stay; the canvases don't.
- Sky Pavilion: form unchanged; matte dark glass (roughness 0.55), lighter on the raked glass than the upright wall,
  lighter grey-green mullions plus transoms round the ring (foot, mid-height, knee, mid-rake).
- Assumed from photos: the band, coping and pier sizes, bay sizes and depths, window and plaque sizes, the dome's
  panel size and rib count, the cap; the Sky Pavilion's profile (upright wall to 5.8 m, raked glass to r 44, flat
  roof); stair width (30 m) and its landing; the plaza's extent; the observatory's drum and dome.
- Not modelled: the parapet's lettering (text), the pier fluting, the pavilion's raised glass gables over the roof
  (the DSM peaks 2.6 m above the roof at x 39-41), the terraced bleacher steps on the north lawn, the sundial
  sculpture (artwork), lamp posts, trees.
- No parking is drawn, so the `parking` option isn't needed.
- Footprints: OSM ways 24825591 (whole building), 766703208 (1930 drum), 91526195 (Doane Observatory, with `observatory`).
  The OSM `building:part` dome (686342956) lies inside 24825591. Nearby OSM buildings (toilets, kiosks at 1200 S Linn
  White Dr, small sheds) are not replaced.
- Counts: 22,647 triangles, 12 materials, 3 canvases in a browser. The GLB is 2.3 MB (non-indexed, with vertex
  colours; it was 0.16 MB). Stills of the refinement: stills/refine-01..04 (aerial from the SW, the west front from
  the plaza, the dome, the drum's SW corner). `node model-library/adler-planetarium/refs/views.mjs --glb-only` re-exports
  the GLB and sidecar without overwriting stills 01-04.
- Scene lint (`tools/scene-lint.mjs --query devmap-models=adler-planetarium --station adler-planetarium`) ran clean but
  checked 0 triangles: the film doesn't load dev-map models, so it can't find this one.
- Brief check: 1930, Grunsfeld, Lohan Associates 1999 agree with the Commons/Wikipedia descriptions; no height was given.

## Sources

| File | URL | Author / publisher | License | Date | Shows | Model took |
|---|---|---|---|---|---|---|
| refs/osm.ql (query; JSON not kept, the rings are in the module) | https://www.openstreetmap.org/way/24825591, /way/766703208, /way/686342956, /way/91526195 | OpenStreetMap contributors | ODbL | fetched 2026-12-16 | outlines | footprints, drum corners and orientation, pavilion radius, observatory |
| refs/lidar-ew.csv, refs/lidar-ns.csv | ISGS `Elevation/IL_Cook_DSM_2022` and `IL_Cook_DTM_2022` ImageServer | Illinois State Geological Survey / Cook County | public | 2022 | sections through the dome | every height |
| refs/photos/wm-1.jpg | https://commons.wikimedia.org/wiki/File:022308_-_Chicago_-_Monroe_Harbor-11_(2289473715).jpg | southie3 | CC BY 2.0 | 2008-02-23 | distant view across the harbour | massing |
| refs/photos/wm-2.jpg | https://commons.wikimedia.org/wiki/File:1998-D031009_(4204317091).jpg | Joe+Jeanette Archie | CC BY 2.0 | 1998 | view toward the peninsula | context only |
| refs/photos/wm-3.jpg | https://commons.wikimedia.org/wiki/File:20071029_Adler_Planetarium.JPG | TonyTheTiger | CC BY-SA 3.0 | 2007-10-30 | from the north across the water | Sky Pavilion glass, gable ends, berms |
| refs/photos/wm-4.jpg | https://commons.wikimedia.org/wiki/File:20071029_Sundial_at_the_Adler.JPG | TonyTheTiger | CC BY-SA 3.0 | 2007-10-30 | west front, plaza | drum tiers, plaza, stair placement |
| refs/photos/wm-5.jpg | https://commons.wikimedia.org/wiki/File:A_Century_Of_Progress--International_Exposition,_Chicago,_1933_(NBY_416341).jpg | unknown (Newberry Library) | public domain | 1933 | fair postcard | nothing |
| refs/photos/wm-6.jpg | https://commons.wikimedia.org/wiki/File:Adler_0359.jpg | Ronincmc | CC BY-SA 4.0 | 2008-11-25 | drum close up | bronze frames, plaque position, granite colour, dome ribs |
| refs/photos/wm-7.jpg | https://commons.wikimedia.org/wiki/File:Adler_0362.jpg | Ronincmc | CC BY-SA 4.0 | 2008-11-25 | grounds | lawns |
| refs/photos/wm-8.jpg | https://commons.wikimedia.org/wiki/File:Adler_0366.jpg | Ronincmc | CC BY-SA 4.0 | 2008-11-25 | west front from the plaza | proportions of drum, tier and dome |
| refs/photos/wm-9.jpg | https://commons.wikimedia.org/wiki/File:Adler_0373.jpg | Ronincmc | CC BY-SA 4.0 | 2008-11-25 | entrance face, looking up | deep window reveals, bronze frames and muntins, corner plaque on a pier, stepped parapet, granite colour, dome courses |
| refs/photos/wm-10.jpg | https://commons.wikimedia.org/wiki/File:Adler_0491.jpg | Ronincmc | CC BY-SA 4.0 | 2008-11-25 | the lakefront steps and the drum's curve at dusk | granite tone and wear |

Metadata for the photos: refs/commons.json (refs/commons.py). Nothing outside MODELING.md's allowed sources was used
(no Google, Nearmap or Mapillary). Six other Ronincmc photos fetched on 2026-12-15 showed only the interior and were
deleted unused.

Scripts: refs/osm.ql, refs/lidar_sections.sh (the two lidar_profile.py runs), refs/lidar_summary.py, refs/commons.py,
refs/views.mjs (GLB, sidecar, stills; `--glb-only` for the GLB and sidecar), refs/render.mjs and refs/sheet.py (copied from ohare-hilton), refs/osm_local.py
(unused: needs refs/osm.json).
