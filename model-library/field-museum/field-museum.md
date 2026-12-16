# The Field Museum (`field-museum`)

The Field Museum of Natural History, 1400 S DuSable Lake Shore Dr, as it stands today: the 1921 Beaux-Arts building
by D. H. Burnham & Co.'s successors (Graham, Burnham & Co., then Graham, Anderson, Probst & White; Pierce Anderson
the designer). Standalone model for Chicago Cityscape's Real-Time Development Map, not in the film.

- Module: `field-museum.js`, exports `buildFieldMuseum({ THREE, origin = FIELD_MUSEUM_CENTRE, terraces = true, rooftop = true })`,
  `FIELD_MUSEUM_CENTRE` [-87.61704, 41.86621], `FIELD_MUSEUM_BBOX` [-87.61838, 41.8653, -87.61541, 41.86715],
  `FIELD_MUSEUM_GROUND_NAVD88` (186.6), `fieldMuseumSite(origin)`, `fieldMuseumBuildingFootprints(origin)`.
- y = 0 is the ground grade round the building, 186.6 m NAVD88.
- Counts: 46,844 triangles (1,122 instances), 12 materials, 3 canvas textures (in a browser; none in Node). Builds in
  about 25 ms in Node.
- Check: `node model-library/field-museum/refs/check.mjs` builds it, writes `field-museum.glb` and `field-museum.json`
  beside the module (the GLB loads back with the same counts), and renders `stills/` with a software rasterizer (the
  OSM footprint is traced in red on the ground).

## Notes

**Refined 2026-12-15 (facade, shadows, wear; on the Mac).** After Steven's two screenshots (`private/steven-2026-12-15-*.png`:
flat gray boxes, a slab portico with sticks, black windows, stripy stairs, a stray light diagonal on the wall left of the
portico). Massing, heights, footprint, exports, options and y = 0 are unchanged.
- Columns: fluted (20 flutes), tapered shafts; Attic bases on square plinths; Ionic capitals with volutes (spiral
  texture), echinus and abacus; all InstancedMesh.
- Entablatures: wings and pavilions get fasciae, a frieze, a dentil course (textured band), a corona with a real
  overhang and baked shadow line, a cyma, the parapet. The portico: three fasciae, frieze, dentils, a 1 m corona, a
  seven-panel attic, the pediment's horizontal and raking cornices, the tympanum 0.6 m back.
- Portico: the back wall in deep shade with pilasters behind the columns, three bronze doors and two windows below,
  five tall windows above, a coffered ceiling of beams; the piers with bases and capitals.
- Windows: every window is a unit with jambs and head (0.45 m reveal, glass 0.39 m back from the frame), a projecting
  sill, glass shaded under the head, bronze mullions and transoms. Small square windows in the wing friezes (assumed).
- Aedicules beside the portico rebuilt as window aedicules (pilasters, apron, cornice, a small pediment, a plain panel
  above). The old door aedicule's lone pediment slope was the stray light diagonal; it's gone.
- Plinth as base course, die and cap; corner piers on the pavilions; stairs with shaded risers and stepped cheek walls.
- Shadows (baked; the Dev Map has no shadow maps): vertex colours for soffits, loggias, the portico, reveals, risers,
  a grime gradient up from each wall's ground line and a soot line and wash under each cornice.
- Wear: the 1024 px marble texture (8 m tile): 0.8 m courses of seeded blocks in slightly different warm whites,
  faint veins, joints, soot and water streaks fading down.
- Not done: streaks under individual sills, inside-corner occlusion above the base, acroteria, the caryatids,
  reliefs and the pediment medallion (artwork, left out by rule).

**Built.** A 214.7 by 95 m block turned 1.1° from true north (the OSM outline's angle). On each long front: a 1.9 m
plinth, 13 giant Ionic columns per wing (1.3 m across, to 15.7 m) standing 1 m in front of a shaded wall with two
rows of windows, the entablature and attic to 22.4 m and a projecting cornice; the ends (west and east) the same between
the corner pavilions. Four corner pavilions (18.4 m square, 23.2 m, two engaged columns and a tall window on each
outer face, low pediments facing north and south to 25.6 m). North and south central pavilions (57 m wide, to w ±60.5)
with a six-column portico between two piers (columns 1.7 m across, from the portico floor at +4.4 m to 18.7 m), a
tall attic to 27.7 m, and the pediment that is the gable end of Stanley Field Hall's roof; doorway aedicules with
small pediments either side. Stanley Field Hall: clerestory walls over the roof, a gable roof running the whole depth
(eaves 27.6 m, ridge 31.1 m), a skylight strip 12 m wide along the ridge. Raised attic blocks on the wings (25.6 and
26.0 m, one in brick on the west wing, as in the 2022 photo), seeded rooftop units, the low east entrance block.
Terraces: the north terrace (+1.7 m) along the whole north front, the forecourts (+1.8 m) north and south, the portico
stairs (15 risers, 10.5 m deep) and the lower stairs (11 risers, 6.6 m) down to grade. No lawns, planters, trees or
parking; the parking lots west and east are not drawn.

**Measured (2022 Cook County LiDAR, OSM).** Footprint from OSM way 24825537. Heights from three sections of the ISGS
DSM and DTM (`refs/lidar-ns-centre.csv`, `lidar-ns-west.csv`, `lidar-ew-axis.csv`): ground 186.3-187.0 m round the
building; north terrace 188.3-188.5; portico floor 191.0; walls' tops 209.0-209.2 (+22.5); hall eaves 214.5 (+27.9) and
ridge 217.6-217.9 (+31.1) running north-south to the portico fronts; raised wing roofs 212.1 and 212.6; east entrance
block 190.7-192.4.

**Assumed (photos).** Column counts, sizes and spacing; the plinth, entablature, cornice and attic heights; the
pavilions' columns and pediments; the portico's six columns and piers; the aedicules; the raised blocks' plans; the
rooftop units; the skylight's width. The perimeter galleries' low pitched skylit roofs (ridges at +23.8 in the DSM)
are drawn flat at +22.5. The narrow light courts (floors at +18.8 in the DSM, a few metres wide beside the hall and
in the west wing) are not drawn: they don't read from above in the photos.

**Checked against the brief.** The brief's architect and date agree with the NRHP listing (1921; Burnham and Pierce
Anderson). The brief calls the building's halls white marble: it is (Georgia marble per common accounts; not checked
here). The brief's light courts are barely visible from above; left out (above).

**Linter (2026-12-15, on the Mac).** `node tools/scene-lint.mjs --query "devmap-models=../model-library/field-museum/field-museum" --station field-museum`
(the loader imports `./assets/<slug>.js`, so the `../model-library/...` slug reaches this folder without touching
`assets/`). The first run found 13 coplanar overlaps from the refinement (dentil bands' faces, the portico's upper
windows overlapping the doors, capitals against the coffer beams, a tread lying on the forecourt, the pediment cornice
on the hall roof's eave plane, rooftop units on the raised blocks' bottoms, the terrace's edge on the bands' backs);
all fixed. The final run: 0 issues in 41 s.

**Stills (2026-12-15).** `stills/refine-north-front.png`, `refine-portico-close.png`, `refine-aerial-sw.png` (round 1),
`refine-portico-detail.png`, `refine-wing-colonnade.png` and a farther `refine-aerial-sw.png` (round 2), from
`tools/model-views.mjs`. The older numbered stills are kept; `refs/check.mjs`'s software stills were not kept over them.

## Sources

Nothing outside MODELING.md's allowed list was used (no Google, Nearmap or Mapillary).

| File | URL | Author / publisher | License | Date | Shows | Taken |
|---|---|---|---|---|---|---|
| `refs/osm-query.ql` (query; result in the module as `OSM_MUSEUM`) | https://www.openstreetmap.org/way/24825537 | OpenStreetMap contributors | ODbL | fetched 2026-12-16 | The museum's outline (way 24825537, building=museum, building:levels 3) | The footprint, the 1.1° turn, the wall, pavilion, portico and east-block lines |
| `refs/lidar-ns-centre.csv`, `refs/lidar-ns-west.csv`, `refs/lidar-ew-axis.csv` | https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_DSM_2022/ImageServer and `.../IL_Cook_DTM_2022/ImageServer` | Illinois State Geological Survey, Cook County 2022 LiDAR | public | spring 2022 | Surface and bare-earth sections N-S on the hall's axis and through the west wing, E-W on the long axis | Every height listed under Measured |
| `refs/commons-field-museum-n-2022.jpg` | https://commons.wikimedia.org/wiki/File:Field_Museum_N.jpg | Wikimedia Commons user (see file page) | CC BY-SA 4.0 | 2022-07-02 | Drone view of the north front, roofs and stairs | Column counts, portico (six columns between piers), pediment = hall gable, skylight strip, pavilions, aedicules, stairs and forecourt, brick penthouse |
| `refs/commons-soldier-field-and-field-museum-2014.jpg` | https://commons.wikimedia.org/wiki/File:Soldier_Field_and_the_Field_Museum,_Chicago,_Illinois_(14208210352).jpg | Probably Ken Lund (Flickr; same upload series and date as his other Chicago photos; author not read from the file page) | CC BY-SA 2.0 | 2014-05-17 | Aerial from the southwest: the west and south fronts, the hall roof | West and south fronts like the north, the hall roof's length |
| `refs/commons-field-museum-back-entrance-2020.jpg` | https://commons.wikimedia.org/wiki/File:Field_Museum_Back_Entrance_Oct_2020.jpg | Wikimedia Commons user (see file page) | CC BY-SA 4.0 | 2020-10-31 | The east entrance (its sign reads East Entrance; the 2026-12-16 note called it the south entrance) | The east entrance (2026-12-15 refinement): column, window and frieze rhythm, the marble's tone |
| `refs/commons-field-museum-facade-diesterheft-2007.jpg` | https://commons.wikimedia.org/wiki/File:Field_Museum_of_Natural_History_Facade_with_Maps_Special_Exhibit_(2130124666).jpg | Richie Diesterheft (Flickr, via Commons) | CC BY 2.0 | 2007-11-04 | The north portico and central pavilion close up from the northwest | Fascia, frieze, dentil and corona profile; the panelled attic; the pediment's cornices; Ionic capitals; the piers; the window aedicule; the stair cheek wall; the marble's coursing and weathering |
| `refs/commons-fmnh-2008.jpg` | https://commons.wikimedia.org/wiki/File:FMNH_2008.jpg | Coryannyyz (Commons) | CC BY-SA 4.0 | 2008-07-18 | The north front from the lawn | The front's proportions and tone from Steven's viewpoint |
| `private/steven-2026-12-15-north-front.png`, `private/steven-2026-12-15-portico-close.png` | — | Steven Vance (screenshots of the earlier model on the Dev Map) | private | 2026-12-15 | The model's defects | What to fix |
| — | https://en.wikipedia.org/wiki/Field_Museum_of_Natural_History | Wikipedia | CC BY-SA 4.0 | read 2026-12-16 | Infobox: built 1921, architects Daniel Burnham and Pierce Anderson, NRHP 75000647 | Architect and date check |
