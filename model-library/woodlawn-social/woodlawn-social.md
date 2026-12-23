# Woodlawn Social

A proposed six-story building with 64 affordable apartments over two shops at 1021-1043 E. 63rd St and 6300-6312 S. Greenwood Ave, Woodlawn, Chicago, by Preservation of Affordable Housing (POAH), architect HED. Built December 23, 2026, for Chicago Cityscape's Development Map; not in a film. Module: `woodlawn-social.js` (`buildWoodlawnSocial`).

## Which design

The sheets A-00 to A-04 in zoning matter O2026-0030586 (introduced December 8, 2026, in committee), revised November 20, 2026: site and landscape plan, level 1, levels 2 to 6, four elevations. No building permit or newer rendering was found. The 2023 design (Koning Eizenberg and HED: five stories, 60 apartments, 10 townhomes) gave only the character of the materials: brick, wood-look yellow panels, a warm soffit.

The East and West Elevation labels are right: each one's doors, shop and bends match the floor plans on that side. The East Elevation leaves out the taller gray parts behind it, which the other three show.

## Position

- The site is laid out from Cook County's 2025 parcels (PINs 20-23-106-038, -039 and the east part of -001), turned with their north line. The parcel at Ellis Ave isn't included.
- The County's lines are 229.7 ft long on 63rd St; the plan prints 233'-9". The model keeps the printed width and starts 2 ft east of the County's west line. The plan's street curbs, tree pits and Greenwood Ave sidewalk then fit the 2025 aerial within about 3 ft.
- `refs/plan-vs-aerial-2025.jpg`: yellow, parcels; light blue, site; pink, upper floors; orange, curbs and sidewalk.
- OpenStreetMap has no building on the site; its alley line falls in the model's alley.
- y = 0 is Level 1, taken as 179.5 m NAVD88 (2022 LiDAR bare earth on the 63rd St sidewalk, 179.5 to 179.6 m).

## Printed, scaled, assumed

- **Printed:** site size and jog, setbacks, plaza limits, 10 by 25 ft loading space, at least 21 parking spaces, brick and panel legend.
- **Scaled, about 0.4 ft either way:** both floor outlines, windows, yellow panels, doors, brick joints, glass wall, paths, fences, trees, islands, stalls, curbs.
- **Height:** as drawn, 70.9 ft to the white parapets and 74 ft to the gray ones, floors 11 ft apart. The "80'-0" MAX." label is the zoning limit; its line is only 68.4 ft up by the sheets' scale, which the widths confirm.
- **Parking:** the plan's 21 stalls minimum. The strip beside the west island (12 ft past one stall) has a site line drawn over it and could hold one more; it's hatched here.
- **Shop doors:** the north elevation shows two pairs on the west shop, the floor plan one. The model follows the elevation.
- **Assumed:** window order on the two gray walls facing the plaza (one is drawn nearly edge-on, the other not at all); roof units, except the one in the west elevation; plaza bed shapes, plant species, benches, bike racks' layout, fence style, shades behind the glass, exact colors.
- **Left out:** signs, street lights, solar panels (only in the 2023 renderings), easement lines.

Options: `parking` (on): stalls, loading area, private drive and alley. Off, that ground is bare.

Window bars and storefront frames are painted, not modeled, so they don't shimmer from a distance.

## Sources

| What | Where | Date | Used for |
|---|---|---|---|
| Narrative and sheets A-00 to A-04, HED | Chicago City Clerk, O2026-0030586 (private, look only) | revised 2026-11-20 | Everything |
| Committee on Design deck, Koning Eizenberg and HED | https://www.chicago.gov/content/dam/city/depts/dcd/cod/woodlawn_social.pdf (private, look only) | 2023-06-14 | Material character |
| Parcels | Cook County | 2025 | Position |
| `refs/plan-vs-aerial-2025.jpg` (`refs/ortho.py`) | Cook County, CookOrtho2025 | 2025 | Position check |
| `refs/osm.json` | OpenStreetMap contributors, ODbL | 2026-12 | Position check |
| 2022 LiDAR bare earth | Illinois State Geological Survey | 2022 | Grade |

Nothing comes from Google imagery, Nearmap or news photographers' photos.
