# 5300 S Calumet Ave (Abrams Intergenerational Village)

A 6-story building of 71 affordable homes for seniors, grandparents raising children and young adults in Washington Park, Chicago, modeled as it will look when finished. For Chicago Cityscape's Development Map; not in a film. Module: `5300-s-calumet.js` (`buildCalumet5300`).

## Which design

- Building permit 101069022 (issued 2026-01-27): 6 stories, 71 homes, 24 outdoor parking spaces, rooftop terrace. The developer's page says construction began 2026-12-21.
- The model follows the charcoal design with a yellow-framed bay on Calumet, by Moody Nolan. Chicago YIMBY called it the current one in July 2025 and used it with the permit (January 2026) and funding (July 2026) news. Floors and homes match the permit.
- **Not certain:** the same view was already on the developer's site in May 2022, and a yellow-cornered design was called the latest in October 2024. No permit drawing was found that settles it.
- The site plan published with it has 26 parking spaces, two more than the permit. No parking is drawn.

## Position

- Laid out from the north-east corner of Cook County parcel 20-10-312-018 along the lot's Calumet line, with the plan's setbacks (3 ft from Calumet, 7 ft 7 in from 53rd).
- Lot width: 151 ft in the County's parcels, 150.5 on the plan. Lot depth: 207 ft against 204.2, so the model's south end is about 3 ft farther from the parcels' south line than the plan says.
- `refs/ortho-2025.jpg`: on the 2025 County aerial the lot line runs along the inside edge of both sidewalks, and the lot is vacant. OpenStreetMap has no building there.
- y = 0 is the walk, 183.1 m NAVD88 (2022 LiDAR bare earth, 182.9 to 183.2 m at three points).

## Measured, scaled, assumed

- **Written on the site plans:** 122 ft 7 in on 53rd, wings 58 ft deep, setbacks. The 166.6 ft Calumet front is the plan's lot depth less its setbacks.
- **Scaled from the renderings** (`refs/fit.py`, within about 3 pixels): second floor 14.1 ft, then 10.9 ft a floor, parapet 71.5 ft (21.8 m); every window column, the bay, band, notch, plaza and storefronts.
- **Renderings and plan differ:** the renderings' Calumet front is 155 ft long, so its columns are spread over 166.6 ft. Their corner plaza is about 43 ft along Calumet; the site plan's is 30. The model follows the renderings there.
- **Rear:** from a rendering of a sister version, the only one that shows it, yellow strips included.
- **Assumed:** the wing's west end (no source shows it), rooftop units, stair and lift housings (78 ft top, the height published in 2024), relief depths, playground and patio furniture, planters, tree sizes. The rooftop terrace is drawn only as the notch on floors 5 and 6; no source shows another.

## Sources

Renderings and drawings belong to Moody Nolan and are kept in `private/` only.

| What | Where | Date | Used for |
|---|---|---|---|
| Corner and Calumet renderings | trcwabash.org/aiv; Chicago YIMBY; Urbanize Chicago | 2022 to 2025 | Both street fronts |
| Rear rendering | Urbanize Chicago | November 2024 | Rear and south sides |
| Color site plan | Chicago YIMBY | July 2025 | Setbacks, walks, trees, drive, playground |
| Site plan A1.0 | Urbanize Chicago | 2024-08-30 | Written dimensions |
| Permit, parcels, 2025 aerial | City of Chicago; Cook County | 2025, 2026 | Permit match, position |
| LiDAR ground (DTM) | Illinois State Geological Survey | 2022 | Ground height |

The City's public notice for the land sale refused the download, so it wasn't used.
