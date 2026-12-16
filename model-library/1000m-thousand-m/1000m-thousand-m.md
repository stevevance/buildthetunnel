# 1000M, 1000 S Michigan Ave

The 73-storey residential tower by Helmut Jahn / JAHN (structure: Magnusson Klemencic Associates; opened June 2024),
for Chicago Cityscape's Real-Time Development Map. Built 2026-12-15 because the map showed it as a plain dark box
(Steven: "1000m needs to be better designed to show the cantilever over the building to its south").

Module: `1000m-thousand-m.js`. Exports `buildThousandM({ THREE, origin = THOUSAND_M_CENTRE, rooftop = true })`,
`THOUSAND_M_CENTRE` [-87.62483, 41.86990], `THOUSAND_M_BBOX` [-87.62529, 41.86970, -87.62438, 41.87012],
`thousandMSite(origin)`, `thousandMBuildingFootprints(origin)`. 525 triangles, 7 materials, about 4 ms to build.

## Notes

- **Base**: levels 1-10 (lobby 7.0 m, then 3.35 m storeys, to 37.15 m) as a rectangle over the east half of the lot
  (x 6.3-36.2, z -20.3 to 14.7), the lightest glass. STRUCTURE says levels 1-10 are straight and rectangular.
- **Podium** west to the alley: OSM's 10-level part (north-west, to 36.5 m) and 8-level part (south-west, to 30.45 m),
  in grey glass. Their heights are OSM level counts times assumed storey heights; the 2022 LiDAR caught the site at
  about 13 m (construction), so it can't measure them.
- **The cantilever**: from level 11 (37.15 m) to level 20 (65.41 m) the south face leans out on sloping columns, 5.49 m
  (18 ft) south of the lot line by level 20, over the Graphic Arts (Lightner) Building. Under it, the level-11 "fire
  lid" (5.79 m / 19 ft out, 0.55 m thick, underside 36.45 m) roofs the gap above the older building: 5.45 m clear of
  the 31.0 m roof the streetwall model draws for it. The sloped levels are a slightly lighter glass than the shaft.
- **Shaft**: levels 11-73 at 3.14 m (roof slab 234.97 m), curved east and west faces (parabolic, 3.5 m sagitta) and
  flat north and south ends with 2.0 x 1.0 m chamfered corners. Over the top 50 storeys (from 74.83 m) both ends lean
  out 1.8 m more (STRUCTURE: the columns "walk outward" and the floor plate grows 900 sq ft; the Commons photo shows
  the top wider than the middle). Plan 29.5 m east-west; north-south 34.8 m at level 11, 40.3 m at level 20, 43.9 m at
  the top.
- **Crown**: a darker glass band from 234.97 to 240.2 m (788 ft), a flat roof, a BMU arm, a small mechanical box and a
  slim mast to 245.4 m (805 ft, ENR's figure taken as the top of the rooftop gear).
- Walls that face the Graphic Arts Building are pulled 0.2 m north of OSM's shared line, so none is coplanar with its
  north wall; the podium parts overlap each other and the base by 0.3 m instead of sharing walls.
- **Footprint** (`thousandMBuildingFootprints`, `thousandMSite`): OSM way 1013794039's ground outline, without its
  5 m strip over the Graphic Arts Building (OSM's part 1433561730, level 12 and up), so the Graphic Arts Building keeps
  its own footprint and stays the Michigan Ave model's.
- **Steven's description vs the sources**: his photo reading ("rounded narrow ends") fits the curved east and west
  faces seen at an angle; STRUCTURE says the north and south ends are flat with diagonal planes, and the model
  follows STRUCTURE.
- **Taken out of the streetwall**: `model-library/michigan-avenue/michigan-avenue.js` no longer has the `thousand-m`
  entry (a header note says so). With it gone, the Graphic Arts and Standard Oil buildings' walls that faced it are no
  longer trimmed by the one-owner rule; they're hidden inside or behind 1000M.
- Stills: `stills/1-se-aerial.png`, `2-east-11th-bridge.png`, `3-cantilever-se.png`, `4-east-section.png` (with the
  streetwall's Congress-Roosevelt run, through `refs/views-with-neighbours.js`). Lint: 0 issues.
- Not verified: storey heights, the podium's heights and look, the lid's thickness and width, the crown and mast sizes,
  how far the top-storey lean really goes, the 805 vs 788 ft question. No Plan Commission drawings were found: eLMS
  holds only a 2017 public-way grant and a 2018 sign permit for 1000 S Michigan.

## Sources

| File | URL | Author / publisher | License | Date | What it shows | What the model took |
|---|---|---|---|---|---|---|
| `refs/osm.json`, `refs/osm-parts.py` | OSM ways 1013794039, 1433561727-1433561730, 150720482 (Overpass via Cityscape's `cli/overpass.php`) | OpenStreetMap contributors | ODbL | 2026-12-15 | 1000M's outline and four building:part ways (levels, min_level 12 for the strip over the Graphic Arts Building, height 240), the Graphic Arts Building | Lot, podium rings, base and tower extents, the cantilever strip's position, the ground footprint |
| `refs/lidar-grid.py`, `refs/lidar-grid.csv` | ISGS `Elevation/IL_Cook_DSM_2022` and `IL_Cook_DTM_2022` ImageServers | Illinois State Geological Survey / Cook County | public | flown spring 2022, sampled 2026-12-15 | 3 m grid of surface minus sidewalk | y = 0 (180.80 m NAVD88), Graphic Arts roof 31 m (rooftop structures 34-36 m), Standard Oil 85-91 m and its south wall; 1000M itself only at about 13 m (under construction) |
| (text only) | https://www.structuremag.org/article/walking-on-air/ | STRUCTURE magazine (MKA) | article, facts only | 2024 | Structural description | 73 storeys, 788 ft; levels 1-10 rectangular; 18 ft sloped south extension, levels 11-20; 19 ft fire lid at level 11; vertical from level 20; curved east and west faces, flat north and south faces with diagonal planes; columns walk outward over the top 50 storeys; +900 sq ft |
| (text only) | https://www.enr.com/articles/55772-1000m-last-building-designed-by-jahn-rises | ENR | article, facts only | 2023 | Revised design | 805 ft (used for the mast top); 74 storeys (not used) |
| (search results only) | https://urbanland.uli.org/property-types/multifamily/1000ms-distinct-cantilever-transforms-chicagos-michigan-avenue-maximizes-towers-views-and-unit-count | Urban Land (ULI) | article, facts only | 2024 | Cantilever purpose | The overhang is over the eight-storey Lightner Building at 1006 S Michigan (OSM's Graphic Arts Building), on its air rights |
| `refs/commons-xiquinhosilva-2024-04-13.jpg` | https://commons.wikimedia.org/wiki/File:Chicago_Near_South_Side_and_South_Loop_(cropped).jpg | xiquinhosilva | CC BY 2.0 | 2024-04-13 | 1000M from the east: blue glass, light floor lines, lighter base storeys, an angled facet at the south base, a glass crown band, BMU arm and antenna on the roof, the shaft wider at the top | Glass colours and floor lines, the lighter base, the crown band, the rooftop BMU and mast, the top's lean |
| `refs/commons-mcwilliams-2024-09-27.jpg` | https://commons.wikimedia.org/wiki/File:Chicago-20240927-088_(54285543717).jpg | Nairn McWilliams | CC BY-SA 2.0 | 2024-09-27 | South Loop skyline from the Museum Campus | Context only; 1000M couldn't be picked out with confidence |
| `private/steven-2026-12-16-devmap-box.png` | (Steven's screenshot) | Steven Vance | private | 2026-12-15 | The map's old box | What to replace |

Nothing outside MODELING.md's allowed list was used (no Google Maps, Nearmap or Mapillary). No news photos or
renderings were downloaded.
