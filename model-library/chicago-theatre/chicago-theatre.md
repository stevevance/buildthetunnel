# Chicago Theatre

The Chicago Theatre, 175 N State St (Rapp & Rapp for Balaban & Katz, 1921), for Chicago Cityscape's Development Map
(beside `state-lake-station`). Not in the film. Module: `chicago-theatre.js`.

| Export | Value |
|---|---|
| `CHICAGO_THEATRE_CENTRE` | [-87.6273, 41.88541] (middle of the OSM way's bbox) |
| `CHICAGO_THEATRE_BBOX` | [-87.627801, 41.885182, -87.626889, 41.885648] (the way plus the marquee and sign) |
| `buildChicagoTheatre({ THREE, origin, signs = true })` | a `THREE.Group`; `signs: false` leaves out the marquee and blade sign |
| `chicagoTheatreSite(origin)` | one ring of [x, z]: the footprint plus the marquee's sidewalk overhang |
| `chicagoTheatreBuildingFootprints(origin)` | [flat ring] of OSM way 124873919, for `replaces` |

Ground: y = 0 is 181.1 m NAVD88 (LiDAR DTM 181.0-181.2 m). 5,202 triangles, 13 materials, 521 instances (the lamps),
4 canvas textures (largest 1024 px).

## Notes

- Footprint is OSM way 124873919 only. The Page Brothers Building (way 124873930, the State/Lake corner) isn't
  modelled; the theatre's walls that face it are drawn but sit inside the basemap's Page Brothers box.
- Masses, from a 2 m LiDAR DSM grid (`refs/lidar-grid.csv`): the terra cotta front 27.5 m (5.7 m deep), the block behind
  it 33 m, the auditorium's curved roof (ridge 31 m along z = 0, eaves 23.1 m on Lake St and 23.8 m on the alley), the
  stage house at the east end flat at 29.3 m, with a raised block at 35.5 m.
- The blade sign is at the facade's **north** edge (z +9.0 to +10.1), not centred: the 0.5 m LiDAR grid
  (`refs/lidar_fine.py`) and the photos agree. Its frame tops out at 32 m; the marquee reaches 6.6 m over the
  sidewalk at 4.8 m, the whole width of the front.
- The arch, rose window, pilasters, entablature and attic windows are painted on one 640 x 1000 canvas, with a
  terra cotta arch frame, keystone, pilasters and cornices as relief (at most 0.7 m proud). Arch size and position
  are read from photos (assumed).
- **v2 (2026-12-17), the blade sign from closer photos** (`refs/sign-*.jpg`): no longer a box. Its outline
  (`signOutline()`) is a body x -40.3 to -35.6 with a rounded lower end (5.6-8.0 m) tucked behind the marquee crest,
  and a wider crown plaque with round ends (x -40.75 to -35.15, 27.6-30.0 m), extruded 1.1 m, on three steel
  brackets to the facade. Its faces are painted with a double gold border, and the letters as white channel letters in
  a bold geometric sans (Futura, falling back to Century Gothic, Avenir Next, Trebuchet, Arial), each with a dark red
  return and lamp dots along its strokes. The crown plaque is left blank (the real one carries a sponsor's name).
- **Lamps** (the chasing lights, drawn static and lit, as Steven asked): 521 small octahedra in one InstancedMesh with an
  unlit `MeshBasicMaterial` (#fff3c4), every 0.3 m round both broad faces of the sign between the gold lines, along the
  top and bottom of the marquee's State St board and along the crest's top. No animation.
- Painted text is the building's name only: "CHICAGO" on the sign, on the crest and on the marquee's end boards, "THE
  CHICAGO THEATRE" on its State St board. No sponsor name (the real crown carries one) and no show listings.
- All materials matte (roughness 0.5-0.95, metalness at most 0.2). The marquee soffit has a slight emissive glow.
- Not done: the alley-side fire escapes, rooftop units, the storefront's real door layout, the brick's window openings
  on the alley and Lake St (the walls are plain), and scene-lint (not run).

## Sources

| File | Source | Author / publisher | License | Date | Shows | Used for |
|---|---|---|---|---|---|---|
| `refs/osm.json`, `refs/osm.ql` | OpenStreetMap, ways 124873919 and 124873930 and neighbours (Overpass via `cli/overpass.php`) | OSM contributors | ODbL | fetched 2026-12-17 | footprints | footprint, CENTRE, BBOX, `replaces` ring |
| `refs/lidar-grid.csv`, `refs/lidar_grid.py`, `refs/lidar_fine.py`, `refs/lidar-*.csv` | ISGS `Elevation/IL_Cook_DSM_2022` and `IL_Cook_DTM_2022` ImageServers (2022 Cook County LiDAR) | Illinois State Geological Survey | public | spring 2022 | roof and ground heights | every height; marquee and sign extent |
| `refs/commons-1.jpg` | https://commons.wikimedia.org/wiki/File:Balaban_and_Katz_Chicago_Theatre.jpg | Jeff Jondahl | CC BY-SA 3.0 | 2012-09-03 | State St front from the south-west, sign, marquee | sign position, crown and steel frame, crest, arch and window layout |
| `refs/commons-3.jpg` | https://commons.wikimedia.org/wiki/File:Chicago_Theater_-_day.jpg | Wally Gobetz | CC BY 2.0 | 2006-06-15 | front and alley side from the south-west | terra cotta returning on the alley side, buff brick behind, side-bay windows and ovals |
| `refs/commons-4.jpg` | https://commons.wikimedia.org/wiki/File:Chicago_theater.jpg | LHOON | CC BY-SA 2.0 | not given | State St looking north to the State/Lake el | context, sign and marquee proportions |

| `refs/sign-2.jpg` | https://commons.wikimedia.org/wiki/File:Sign_for_the_Chicago_Theatre.jpg | Pacita (WikiNYC) | CC BY-SA 4.0 | 2026-09-30 | the sign lit, from the south-west | outline (round lower end, crown plaque), lamp rows on the border |
| `refs/sign-5.jpg` | https://commons.wikimedia.org/wiki/File:Chicago_Theatre_Sign.JPG | Kayura Mendonza | CC BY-SA 3.0 | not given | the sign at night, face on | letterforms, the double border, lamps in the letters |
| `refs/sign-3.jpg` | https://commons.wikimedia.org/wiki/File:Chicago_Theatre_sign_Close_up.jpg | Victorgrigas | CC BY-SA 3.0 | not given | the marquee crest close up | channel letters with red returns and lamps; lamps on the crest |
| `refs/sign-22.jpg` | https://commons.wikimedia.org/wiki/File:West_elevation_of_theatre_showing_sign_and_adjacent_Page_Brothers_Building,_looking_to_east_northeast_-_Chicago_Theater,_175_North_State_Street,_Chicago,_Cook_County,_IL_HABS_ILL,16-CHIG,165-4.tif | Historic American Buildings Survey (HABS IL-1195-4) | public domain | not given | the west elevation, the sign in profile | proportions, crown, brackets and the frame above |

`refs/commons.json` and `refs/sign-search.json` hold the Commons API metadata (licenses, authors). Nothing outside MODELING.md's allowed list was
used; no Google, Nearmap or Mapillary.
