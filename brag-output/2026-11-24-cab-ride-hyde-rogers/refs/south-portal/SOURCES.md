# South portal and ramp: sources

| File | URL | Author / publisher | License | Date | What it shows | What the model took from it |
|---|---|---|---|---|---|---|
| portal-geometry.json | (made by tools/portal-geometry.mjs) | the film | — | 2026-12 | the line's x/y/z every 2 m | the centreline baked into assets/south-portal.js (bake-line.mjs) |
| film-before-*.jpg | (film frames) | the film | — | 2026-12 | the old ribbon walls and portal | what's replaced |
| lidar-across.csv | ISGS `Elevation/IL_Cook_DTM_2022` and `IL_Cook_DSM_2022` ImageServer, getSamples | Illinois State Geological Survey | public | spring 2022 | a section along lat 41.8640 from -87.6225 to -87.6170 | grade at the line 178.9-179.3 m NAVD88 (about 2 m below Museum Park's 181); the Metra Electric about 184.6, 80 m east; a 13 m building 45-90 m west |
| commons-oerlikon-portal-2008.jpg (+ commons-oerlikon.json) | https://commons.wikimedia.org/wiki/File:Durchmesserlinie_Altstetten-ZHB-Oerlikon_Tunnelportal_Oerlikon,_2008.jpg | Andreas Hobi (Flickr) | CC BY-SA 2.0 | 2008 | Zürich's Durchmesserlinie (Weinberg tunnel) cut-and-cover portal at Oerlikon, under construction | a deep cut's plain cast walls meeting a portal face with a raised ring round the bore, and fencing along the cut's top |
| near-streets.mjs output | assets/streets-named.js (OpenStreetMap, via tools/build-streets.mjs) | OpenStreetMap contributors | ODbL | — | the named streets near the ramp | no street crosses the ramp; Columbus Dr ends north of the portal; so no bridge |

Not reached (no data from them): Overpass on the droplet (`sudo overspan` was refused, twice); Cook County's ArcGIS
imagery (CookOrtho2025 exportImage timed out, the services list returned HTTP 500); Nearmap (the site answers, but there
is no login on the droplet, so nothing was fetched). Nothing outside MODELING.md's allowed list, plus Steven's
2026-12-08 permission for the Cook County imagery and LiDAR and Nearmap, was used.

Everything else in the design (formliner, struts, walkways, drains, sump and pump house, egress stairs, signals, lamps,
the wire's transition, the name panel's wording) is assumed, from general cut-and-cover practice.
