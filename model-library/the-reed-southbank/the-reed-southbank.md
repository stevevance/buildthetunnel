# The Reed at Southbank

Made: 2026-12-29. Last changed: 2027-01-01 (the tower's east side).

234 W Polk St, Chicago: a 41-story residential tower on the South Branch, by Perkins&Will for Lendlease (2023).

**This is Chicago Cityscape's model**, copied here 2027-01-01 from its website repo (`js/models/the-reed-southbank.js`, branch `claude/the-reed-east-balconies`, pull request 2514), because this folder was never pushed when the model was first made. It replaces `the-reed`, a second model built here by mistake on 2027-01-01 (in git history up to 1bbe687). The original notes weren't pushed either: this file is written from the module's header and the website's texts.

## Elevation and placing

`y = 0` is 180.35 m NAVD88, the sidewalk on Wells St at Polk St. The entrance court is 1.65 m lower. **On the Development Map, lift it 1.65 m**, which puts the court on the map's flat ground. `site: false` leaves out the ground around the building.

## What it rests on

- **Measured:** the podium's outline (OpenStreetMap), deck and ground levels (LiDAR), roof, pool, lawns, court and platforms (aerial).
- **Published:** 41 stories, 137.4 m to the top.
- **From Steven Vance's photos:** floor heights, the panels and balconies on the north and south, the podium's bands.
- **From the City-approved drawings of May 2021:** the tower's east side, with its two stacks of balconies on floors 23-41.
- **Assumed:** the podium's east side, the south's lowest seven floors, the north's west end on floors 17-29, what's behind the lobby glass, service doors, furniture, planting.

## Sources

| Source | Author / publisher | License | Used for |
|---|---|---|---|
| Own photos from the river, the park and above (not in this repo) | Steven Vance | Private | The fronts |
| [Planned Development 1298, site plan approval for 234 W Polk St](https://gisapps.chicago.gov/gisimages/zoning_pds/PD1298.pdf), 2021-05-25 | Perkins&Will for Lendlease; City of Chicago | Public record; drawings belong to the designer | The tower's east side |
| 2022 LiDAR | Illinois State Geological Survey, Cook County | Public data | Levels |
| 2025 orthophoto | Cook County GIS | Public data | Roof, deck, grounds |
| [OpenStreetMap way 1011916999](https://www.openstreetmap.org/way/1011916999) | OpenStreetMap contributors | ODbL | The podium's outline |
| CTBUH news; The Skyscraper Center | CTBUH | Facts only | Stories and height |

Open sources only: no (the east side comes from the designer's drawings).
