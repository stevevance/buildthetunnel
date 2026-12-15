# Howard/Clark (model-library/howard-clark/howard-clark.js): sources

The station is proposed (CrossTowner X1, UP North line) and has no plans or renderings; its design is assumed (listed in
the module's header). Only the setting is measured.

| File / source | What it gave | Licence |
|---|---|---|
| OpenStreetMap via Overpass (November 2026): ways 59234120, 59234123, 59234124 (west track), 59233912, 59233938, 59233936 (east track), Howard St, Clark St, Chicago Ave and the side streets; CTA Howard platforms 33805286, 191733576 | Track positions (4.0 m apart, bearing 350.3 degrees), the bridge's length over Howard (42.019335-42.0195), the streets (`ROADS`) | ODbL, (c) OpenStreetMap contributors |
| ISGS IL_Cook_DTM_2022 and IL_Cook_DSM_2022 ImageServers (2022 Cook County LiDAR) | Bed 188.85-188.95 m, Howard St under the bridge 183.79-183.95 m, rails 189.0 m, the fill's cross-section (30 and 60 m south, 40 m north), Howard's profile, the deck's width in the DSM (11.9 m), a 4 m DTM grid round the site (`GRID`) | Public |
| `lidar-along-line.png` | The DTM and DSM along the line's middle, 2 m steps, Birchwood Ave to 400 m north of Howard (the dips: Birchwood 5.1 m, Howard 5.2 m below the bed; a 10.7 m DTM dip 640 m along, at 42.02144, is under the line north of Howard and was not looked into) | Made here from the public LiDAR |
| CrossTowner GTFS (`analysis/crosstowner_xroutes_gtfs/stops.txt`, `howard-clark-1b2e`) | The stop's point, 42.019245, -87.676962 | This repo |
| `cab-ride.js` (`openStation`, `stationName`, `exitSign`) | Platform dimensions and the CrossTowner sign style | This repo |

Not found / not used: no Metra, City of Chicago, Evanston or CTA study of an infill station at Howard turned up; no
openly licensed photo of the Howard St bridge was looked for in the time available (Wikimedia Commons, Daniel Schell's
photos), so the bridge's girders, its underside and its posted clearance are unverified. Mapillary would show the
clearance sign and the bridge's structure (needs Steven's OK).
