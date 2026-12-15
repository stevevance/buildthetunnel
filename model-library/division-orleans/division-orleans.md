# Division/Orleans station and tower: sources

`model-library/division-orleans/division-orleans.js` draws a new CTA Brown Line station on the North Side Main Line at Division St and a 30-story
apartment tower over a new Near North Branch library on the library's lot (310 W Division St). No such project has been
proposed: the design is ours (Steven, 2026-12-10), and every design dimension is assumed. Only the site is measured.

Files in this folder are our own analysis of public data. `private/` is not used: no photographs or renderings were saved.

| File | Source | Author | License | Date | What it shows | What the model took from it |
|---|---|---|---|---|---|---|
| `osm.json` | OpenStreetMap via Overpass (Chicago Cityscape CLI, `cli/overpass.php --json`) | © OpenStreetMap contributors | ODbL | 2026-12-10 | The el's two tracks (ways 1217577704, 1217577711), the library (210680471) and the shed by it (210680616), the neighbors' buildings, Division and Orleans Sts, the sidewalks and crossings, the State Street Subway (228237826) | The el's alignment; which buildings the model replaces; where the doors can face (the lot fronts only Division St); the subway's line under Division St (0.5-2 m south of its centre line) |
| `along.csv`, `along.png` | Cook County 2022 LiDAR, ISGS `IL_Cook_DSM_2022` and `IL_Cook_DTM_2022` (https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/), sampled with the `cook-county-lidar` skill | Our analysis; data ISGS / Cook County | Public data | Flown spring 2022; sampled 2026-12-10 | 260 m along the el's centre line, every 2 m, from the curve north past Division St | Top of the deck 5.5-5.8 m above the ground (5.8 m at Division St), taken as 5.6 m to the top of rail; the ground 180.6-181.1 m NAVD88; no dip in Division St under the el |
| `cross80.csv`, `cross80.png` | The same | The same | The same | The same | A section across the el 80 m north of Division St, 45 m each side | The deck 7 m wide; an 11 m open strip (the alley) west of the deck, then 12.7 m apartments; 5 m east of it, then 12.5-15.9 m buildings: room for 3.7 m side platforms |
| `parcels.json` | Cook County parcels, `datacatalog.cookcountyil.gov` dataset 77tz-riq7 (Socrata, `within_box`) | Cook County | Public data | Fetched 2026-12-10 | The parcels round the site | The library's lot, 17-04-220-050 (48.3 x 44.7 m; it takes in the shed, way 210680616); the CTA's right of way, 17-04-500-070 (21 m wide) and -068 north of it |
| `export-glb.mjs` | Ours, after `model-library/chicago-halsted-station/refs/standalone-export-glb.mjs` | BuildTheTunnel | | 2026-12-10 | The GLB exporter for this model | |
| `footprint-check-naip.png`, `footprint-check.py` | USDA NAIP aerial (public domain), with Cook County parcels and OSM overlaid by `footprint-check.py`; made by the coordinator | Our analysis; imagery USDA FSA | Public domain (NAIP) | 2026-12-10 | Red the parcel, magenta the podium, orange the tower, yellow OSM's library and shed, cyan the CTA right of way, green OSM's Division St centre line | A check, no change: the podium's footprint matches parcel 17-04-220-050 to within about 1 m; OSM's Division St centre line runs down the street's middle in the aerial, so the registration is good. Today the library (about 37 x 36 m) fills the lot's east three quarters and the west 12 m is a paved lot with the shed in its north-west corner; the podium, lot line to lot line, replaces both. North, the lot abuts the condo building on 17-04-220-059; east is the vacant 17-04-220-022 |

## Read, nothing saved

- Chicago-L.org's station index (http://www.chicago-l.org/stations/index.html) lists "Division" among the North Side Main
  Line's stations (between Schiller and Oak), which suggests the Northwestern Elevated had a station at Division St. Its
  own page (http://www.chicago-l.org/stations/division-nsml.html) returned 404; no dates or description were found.
- Wikipedia, "Brown Line (CTA)" (https://en.wikipedia.org/wiki/Brown_Line_(CTA)): the 2004-09 Capacity Expansion rebuilt
  stations for eight-car trains (from six); no platform length is given. The model's 126 m is 8 cars of 14.6 m (48 ft)
  plus a stop margin, assumed.
- Platform length, checked by the coordinator (2026-12-10): CTA's rapid transit cars (2600, 3200, 5000 and 7000 series)
  are all 48 ft (14.63 m) long, so an 8-car train is 117.0 m; the 126 m platforms fit it with about 9 m to spare. v2's end
  barriers stand 0.1 m inside each slab end, leaving 125.8 m of usable platform (at least 120 m was the requirement).
- v2 (2026-12-10) added no new sources: the end caps, the moved stairs and elevators and the roof deck are our design,
  after the same CTA precedents.
- `model-library/damen-green-line/damen-green-line.md` and `model-library/chicago-halsted-station/chicago-halsted-station.md`, for CTA precedents (signs, guardrail
  mesh, glass elevator shafts, the tactile edge).

## Not found or not checked

- Whether CTA, the City or CHA (the Cabrini-Green / Near North Redevelopment Initiative plans) ever proposed an infill
  station at Division: no search was run (the fetch agent had no search tool); nothing found in what was read.
- The 1900 structure's column spacing (not resolvable in the 1-ft DSM along the deck); drawn 15 m.
- The Red Line subway's box width and depth under Division St; only its centre line (OSM) was used.
- No photograph of the site or the el here was used. Not used: Google Maps in any form, YoChicago, Nearmap, Mapillary.

## v3 (2026-12-10): the el from Chicago to Sedgwick

| File | Source | License | What the model took |
|---|---|---|---|
| osm-el-v3.json, osm-el-v3-north.json | OpenStreetMap via Overpass: "North Side Main Line" ways 1333501901, 1217577707, 1217577706, 1217577704, 59221035, 1217577709, 33704092, 1217577691, 1217577711, 1217577713; platforms 190663109, 190663111 (Chicago), 190640266, 190640272 (Sedgwick); station nodes 5349571275, 7758428037 | ODbL | both tracks' alignment (tracks-v3.mjs, tracks-v3.json), platform extents |
| streets-v3.geojson | OpenStreetMap named streets in the bbox | ODbL | the 17 streets the el crosses (positions) |
| centre-v3.geojson, along-v3.csv, along-v3.png | Cook County 2022 LiDAR (ISGS DSM/DTM) every 10 m on the centre line, cook-county-lidar skill | public | the el's height (TOR_KNOTS), ground 180.4-181.7 m NAVD88 |

No photos were used for v3 (Chicago and Sedgwick stations drawn from general knowledge, ASSUMED). Nothing outside the allowed sources.

## Research, 2026-12-10 (coordinator): the station's site

| File | Source | Author | License | Date | What it shows | What the model took from it |
|---|---|---|---|---|---|---|
| `pd136-cta-easement-map.png` | City Clerk eLMS, SO2019-5519 (Planned Development No. 136, as amended), p. 17 "CTA Easement Areas (Site Plan)"; https://chicityclerkelms.chicago.gov | Onni Atrium Apartments LP / City of Chicago | Public City document | Introduced 2019-07-24, passed 2019-09-18 (plan dated 2018-12-20) | A 30 x 100 ft "Future Transit Station" area at Atrium Village's north-west corner (south side of Division, east of the el), and the 14 ft clear zone along the el's east edge | Nothing yet: a to-do (TODO.md, Division/Orleans). Statement 18 of the PD grants the CTA a permanent Station Easement there, citing the Central Area Action Plan (2009) |

Also checked (no station money found): the City's TIF Request Review dataset (39jp-wa43, June 2025 to November 2026), the Near North TIF's 2025 annual report (no station project or CTA agreement; $102.1M "restricted for future redevelopment project costs"), NITA's 2027-2031 capital program, and the captions of the Zoning, Transportation, Pedestrian and Traffic Safety, Finance and Budget committees' meetings from October 2025. Ald. Walter "Red" Burnett III told Streetsblog (2026-09-14) he "secured TIF funding" in November 2025 for stations at Division/Orleans and Madison/Paulina; no public record confirms it yet.
