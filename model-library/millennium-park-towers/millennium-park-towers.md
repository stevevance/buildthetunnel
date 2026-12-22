# Three towers beside Millennium Park: research, 2026-12-22

Research only; nothing is built. Numbers with their status are in `refs/measurements.json`. Photo licenses, authors and links are in
`refs/photo-credits.json`. Everything in `private/` stays out of the repo.

## Facts

| | The Legacy | The Heritage | 150 N Michigan |
|---|---|---|---|
| Slug in TODO.md | `legacy-millennium-park` | `heritage-millennium-park` | `smurfit-stone-building` |
| Centre | -87.62566, 41.88133 | -87.62576, 41.88400 | -87.62497, 41.88483 |
| OSM way | 147478372, 7 parts | 147397547, 3 parts | 210671717, 3 parts |
| Architect | Solomon Cordwell Buenz | Solomon Cordwell Buenz | Sheldon Schlegman, A. Epstein and Sons |
| Finished | 2009 (some say 2010) | 2005 | 1983 or 1984 |
| Stories | 72 (CTBUH 73) | 57 plus 2 mechanical | 39 (CTBUH 41) |
| Top | 249.3 m | 192.0 m | 177.4 m |
| Sidewalk, NAVD88 | 181.15 m | 181.12 m | 181.24 m Randolph, 181.50 m Michigan |

## Corrections to TODO.md row 11

- The Heritage and 150 N Michigan do not share a block. Randolph St runs between them.
- The coordinates there are off: the Legacy's by about 70 m (they land by Monroe St), the Heritage's by about 50 m, 150 N's by about 40 m.
- 150 N isn't a plain parallelogram: it is two halves, slipped past each other, with a notch at the southeast and a slot at the northwest.
- 150 N has 39 or 41 stories depending on the source.

## LiDAR

- The 2022 surface lost most of all three towers above their podiums (glass). Use it for podiums, terraces and the ground.
- The 2018 surface (`IL_Cook_DSM_2018`) caught the Heritage's roofs cleanly and both sloped planes of 150 N. On the Legacy it is
  scattered (highest return 246.9 m), so the Legacy's upper levels come from its planned development drawings.
- `refs/lidar-grid.py` samples, `refs/fit-roofs.py` fits the planes and prints the levels.

## Neighbors

`michigan-avenue` draws neither these towers nor 150 N's neighbors: its first stretch stops at the Cultural Center, south of Randolph.
Nearest things it draws: the University Club, about 4 m across the alley from the Legacy's east tip, and the Cultural Center, about 15 m
from the Heritage. The Sharp Building (way 147478374, 37 S Wabash) and 15 S Wabash (way 147478106) touch the Legacy, and the Garland
Building (way 147397544) touches the Heritage. None is modeled; they stay gray. The Legacy and Sharp outlines overlap by about
0.7 m in OSM, so trim the party wall to stop flicker. The Legacy tower's east tip hangs about 1.9 m past its podium over the alley.

## Sources

| Source | Used for |
|---|---|
| OpenStreetMap (ODbL), `refs/osm-footprints.json` | Outlines and parts |
| ISGS 2018 and 2022 Cook County LiDAR | Heights, roof planes, ground |
| `m_chicago_roads` | Position check |
| PD 969, https://gisapps.chicago.gov/gisimages/zoning_pds/PD969.pdf (SCB drawings, `private/`) | Legacy levels, plans, Wabash facades |
| PD 787, https://gisapps.chicago.gov/gisimages/zoning_pds/PD787.pdf (`private/`) | Heritage levels, plans, base elevations |
| https://scb.com/project/the-legacy-at-millennium-park/ (credit SCB, `private/`) | Legacy look; restored facades |
| Walsh Group's Heritage project page | 59 floors, facades restored to their 1920 look |
| CTBUH, Wikipedia, chicagodesignslinger.blogspot.com (search summaries and pages) | Dates, architects, stories, heights |
| Wikimedia Commons | The 12 photos in `refs/` (two also cropped) |

Not used: Google Maps, listing photos, Nearmap, the Photos library, news photos. Mapillary was not used either: the research brief
listed it, but `refs/MAPILLARY.md` and MODELING.md say it needs the user's OK for each task.

## Gaps

- No open color photo of the Legacy's three Wabash facades, or of the Heritage's three southern ones. The drawings give shape, not color.
- Which date and name goes with each Heritage facade (sources say 1872 to 1916).
- The PD drawings predate construction. The Heritage came out 2-3 m taller than drawn.
- 150 N's floor height is 150 m divided by 39, not counted.
- Roof equipment on all three.
