# Serverfarm CH1, 840 S Canal St

Made: 2026-12-28. Last changed: 2026-12-28.

**Above grade:** Canal St in front is 184.2 m, Clinton St behind about 180.8 m (2022 LiDAR, NAVD88). So y = 0 here is 3.4 m above the surrounding ground: on a flat map, or in the film, lift the model by that much and draw the raised street with it.

An eight-level brown brick data center (operator: 443,000 sq ft, 32 MW utility power) on the west side of Canal St between Polk and Taylor Sts, modeled as it stood in the county's 2025 aerial.

`buildServerfarmCh1({ THREE, origin, parking, rim })`, `SERVERFARM_CH1_CENTRE`, `SERVERFARM_CH1_BBOX`, `serverfarmCh1BuildingFootprints(origin)` (the building, its entrance and two generators), `serverfarmCh1Site(origin)`. Ground (y = 0) is Canal St, 184.2 m NAVD88, as for canal-station.

- `parking` (default true): vans, cars and stall lines in the south drive. The Development Map turns it off.
- `rim` (default false): plain walls from the sunken drives up to y = 0, for a map whose ground is flat at Canal St.

## Not settled

- **Architect, first owner and year.** Not found. The Cook County Assessor's commercial valuations conflict: 1980 (2021 file) and 1941 (2024 file). The facade fits 1980, not 1941.
- **Later history.** City permits: canopy replaced and floors converted for a tech center, 2012; generator vault, 2012-13; three generators and steel structures in the north lot, 2016. A web search summary said Server Farm Realty opened it as a data center in June 2013; the source itself was not checked.
- **"Row houses" to the north** in the brief are, by the 2025 aerial and the 2016 permit, most likely this data center's generators. Left out, as asked.
- **"Sunken" planted strips** on Canal St are raised beds in the LiDAR, 0.6 to 1.1 m above the sidewalk. The drives are what is sunken.

## Measured, scaled, assumed

- **Measured**: plan, parapet, roof levels, penthouses, entrance roof, drives, trees (2022 LiDAR); chiller, fan and generator positions (2025 aerial). The LiDAR's height grid is wrong by up to 5 m on the east half, because its bare-earth model slopes up to Canal St under the building; roof heights here come from the surface model's elevations.
- **Scaled**, about +-0.4 m: bays, windows, louvers and joints, from the operator's photo (east, north) and Steven Vance's own 2016 photo (south).
- **From the 2016 photo**: the south wall, brick color, stains on the blank third, the louver band's split there, the tan wall and guard rail at the cooling fans' south end, floodlights. The same details are assumed on the north.
- **Changed since 2016**: the chillers, in the 2025 aerial, are not visible in the photo.
- **Assumed**: the west wall's panels, louvers and doors; dock doors; the chillers' height (from the few in the 2022 LiDAR); platform steel; pipes; small roof units; lobby interior; plant species; benches, bins, bike racks' places; light mast and flagpole heights; vehicles.

## Sources

| Source | License | Used for |
|---|---|---|
| Cook County 2025 orthophoto (private/pack/) | public record | roof, site |
| Cook County 2022 LiDAR, Illinois State Geological Survey (private/pack/) | public | heights, ground levels |
| OpenStreetMap ways 152449872, 1236723082, 1546834076, 1546834077 (December 2026) | ODbL | outlines |
| Steven Vance's own photos, February 18, 2016 (private/steven-photos/) | looked at only | south wall, colors, stains, penthouse |
| CH1-Chicago-Exterior.jpg, serverfarmllc.com (private/op/) | Serverfarm's; looked at only | east and north walls, canopy, masts |
| serverfarmllc.com/chicago-data-center/ | facts only | size, levels |
| City of Chicago building permits; Cook County Assessor commercial valuations | public record | history |

Open sources only: no (the operator's exterior photo).

Steven Vance's 2014 and 2023 photos don't show this building recognizably. A nearby Wikimedia Commons search returned no photo identified as it; the text search stayed unavailable. Four of its results were looked at and not used (private/commons/). No Google Maps, YoChicago, Mapillary, Nearmap or news photos.

## Files

- `refs/DETAILS-2026-12-28.md`: the detail list
