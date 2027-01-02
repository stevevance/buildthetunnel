# Imani Village Senior Residences, 9621 S. Cottage Grove Ave. (`imani-village-senior`)

Made: 2027-01-02. Last changed: 2027-01-02.

For Chicago Cityscape's Real-Time Development Map (`js/models/imani-village-senior.js` there). Standalone: not in the film.

Open sources only: no (the building's own renderings, all rights reserved, were used as a reference; they are not in this repo)

`groundElevationNAVD88_m`: 180.9 (2022 ground model, before construction; the finished first floor was not found)

## Notes

- **Not checked against the finished building.** No usable photos were found. The City's drawings (2021) and the renderings (2024) differ in
  the panels: the model follows the renderings, which are newer.
- **Stair houses.** The renderings show one at the north end. The April 2025 aerial and the 2024 roof plan do not, so it is left out; the one
  at the south end and the lift house are in all three or in the aerial and roof plan.
- **Solar panels** follow the 2024 roof plan. They were not up yet in the April 2025 aerial.
- **The chimney** on the shared building in the 2021 elevations is not in the 2025 aerial, so it is left out.
- **Left out:** the parking lot and the addition permitted 2026-12-15, the future second building, fences, all signs.
- **Assumed:** the second floor's east side behind the shared building, the courtyard's furnishings, the shared building's west side,
  planting.

The module's header comment:

```
Imani Village Senior Residences, 9621 S. Cottage Grove Ave., Chicago: 70 homes for older adults in a five-story building, joined by a
glass passage to a one-story building of shared rooms round a courtyard. Johnson & Lee, architects, for Trinity United Church of
Christ's Imani Village; opened in November 2025. Made for Chicago Cityscape's Real-Time Development Map; standalone, not in the film.

Drawn: the silver metal walls with every window and every yellow and black panel, the framed windows and glass slots of the ends, the
glass bay over the passage, the shared building's glass front, courtyard, green roof and trellis, the solar panels and roof machinery,
the brick wall at the corner; and (option `landscape`) the lawns, walks and trees out to Cottage Grove Avenue's curb.

NOT DRAWN: the parking lot, its planned addition, the second building planned behind this one, fences, every sign (the brick wall's
metal name panel included), the street.

Coordinates: local metres about IMANI_VILLAGE_SENIOR_CENTRE, y up, correct for any origin; u (east) and w (south) are turned 1.06
degrees with the building. y = 0 is the first floor, drawn level with the ground, about 180.9 m NAVD88.

FROM THE CITY'S PLANNED DEVELOPMENT 1533 (drawings by Johnson & Lee, 2021 to 2026): floors 3.05 m apart, parapet 17.2 m, lift and stair
  houses 20.1 m, shared building 5.4 m; the plans; the ground-floor windows; the ends; the roof plan of 2024, with its solar panels.
FROM THE AERIAL (Cook County, April 2025, still a building site): outlines, courtyard, passage, roof units, where the stair house is.
FROM THE BUILDING'S OWN RENDERINGS (December 2024, all rights reserved, for reference only): the pattern of windows and panels, colours,
  the shared building's glass front, the brick wall.
ASSUMED: nobody has checked it against the finished building. Also the second floor's east side behind the shared building, the
  courtyard's furnishings, the shared building's west side, and the planting.

Tier M: 7,984 triangles, 20 materials. Options: `landscape` (on).
```

## Sources

| File | What was taken | Author | License | Date |
|------|----------------|--------|---------|------|
| not saved: [Planned Development 1533](https://gisapps.chicago.gov/gisimages/zoning_pds/PD1533.pdf) | heights, plans, ends, ground floor, roof plan, site plan | City of Chicago; drawings by Johnson & Lee | public record | 2022-2026 |
| `private/` (not committed): renderings from [the building's website](https://imanivillageseniors.com/) | windows, panels, colors, glass front, brick wall | Imani Village Senior Residences | all rights reserved; reference only | December 2024 |
| not saved: [CookOrtho2025](https://gis.cookcountyil.gov/imagery/rest/services) | outlines, courtyard, passage, roof units, sidewalk | Cook County GIS | county public imagery | April 2025 |
| not saved: [relation 22230984](https://www.openstreetmap.org/relation/22230984) | outline | OpenStreetMap contributors | ODbL | January 2027 |
| not saved: 2022 Cook County ground model | ground level | Illinois State Geological Survey | public data | spring 2022 |

## Views

`node tools/model-views.mjs --model imani-village-senior --check --tier M --devmap` (in the film's folder), plus
`nw=-38,2.5,-54@0,7,-8@52`, `ne=48,5,-46@14,5,-5@55`, `air=-55,40,-60@8,2,2@42` and `se=62,22,60@15,4,8@48`.
