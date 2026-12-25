# Cosmopolitan Lofts, 1133 S. Wabash Ave.

An eight-story brick loft building in the South Loop, now 49 condos, with the one-story garage on its north side. Both stand on one condominium parcel (PIN 17-15-309-032 and -033).

## Where sources disagree or are silent

| Fact | Sources |
|---|---|
| Date | 1908 (the building's marketing site, Compass); 1891 (Apartments.com, LoopNet); 1890-1891 (Cook County Assessor); 1902 (Redfin). Not settled |
| Homes | 49 (listings); 22, 52 (others). Condos have been combined since (2011 and 2017 permits) |
| Original name, architect | Not found |
| Original use | Not found. Listings say "formerly a filming studio", with no detail |
| Conversion | One listing says rehabilitated in 2000. No permit found |
| Garage | OpenStreetMap way 150720474 is tagged 8 levels; photos and aerials show one story |

## Measured

- Both outlines: OpenStreetMap.
- Rooftop, garage roof, decks and balcony stacks in plan: aerials, corrected by eye for the building's lean, about 1 m either way.

## Scaled from photos

- Heights: 31.6 m to the parapet and 34.4 m to the penthouse roof, by solving the camera of the 2024 photo; the garage from the 2025 photo. About 1 m either way. No published height was found, and the State's LiDAR server timed out.
- The eye height in the 2024 solution came out about 3 m too high, so heights were shifted to put the sidewalk at 0. The 2025 photo gives the same second-floor sill (about 5.8 m) and floor spacing (3.6 to 3.8 m).
- Wabash bays, panels, balconies, south windows, garage front.

## Assumed

- The whole east (alley) wall, and the garage's east wall.
- The north wall's narrow windows, and which floors its balconies reach.
- South windows hidden by the building at Roosevelt: only those seen are drawn.
- The third doorway, door details, and how far the painted ground floor steps out (0.6 m).
- Heights and looks of rooftop units, the northeast rooms and the roof deck; furniture and planters; the garage roof's slope; light wear.
- The slight arches over some upper south windows are drawn flat.

## Sources

| File | Source | Author, license, date | Used for |
|---|---|---|---|
| refs/lemay-wabash-2024.jpg | flickr.com/photos/warrenlemay/54509195135 | Warren LeMay, CC BY-SA 2.0, January 10, 2024 | Front, south wall, penthouse, heights |
| refs/lemay-trailways-2024.jpg | flickr.com/photos/warrenlemay/54509195120 | Warren LeMay, CC BY-SA 2.0, January 10, 2024 | South wall's east windows |
| refs/creager-garage-2025.jpg | flickr.com/photo.gne?id=54756985670 | Keith Creager, CC BY 4.0, August 23, 2025 | Garage, north balconies, front panels, colors |
| refs/wilson-wabash-2003.jpg | commons.wikimedia.org/wiki/File:Chicago_20031231_47_Wabash_Ave._@_Roosevelt_Rd._(6816992141).jpg | David Wilson, CC BY 2.0, December 31, 2003 | Looked at only; too oblique to measure |
| private/o-CookOrtho2009, 2013, 2022, 2025.jpg | gis.cookcountyil.gov orthophotos | Cook County | Roofs, decks |
| private/pack-lidar/ | OpenStreetMap (ODbL), 2025 aerial | | Outlines |
| Reading only | 1133southwabash.com, listing sites, City building permits, Cook County Assessor | | Dates, homes |

Not used: photos without an open license that turned up in a Flickr search (two all rights reserved, two by YoChicago). Two were seen as thumbnails or full size before their licenses were checked. The copies were deleted, and nothing was measured from them.

## Check

`node tools/model-views.mjs --model cosmopolitan-lofts --check --tier M --devmap --glb --expect 52,42,34.5`. Replaces OpenStreetMap ways 150720476 and 150720474.
