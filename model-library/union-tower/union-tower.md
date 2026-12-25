# Union Tower, 550 W Van Buren St

A 17-story office building at Van Buren and Clinton, West Loop, Chicago, modeled as it stands in 2025. For Chicago Cityscape's Development Map; not in a film. Module: `union-tower.js` (`buildUnionTower`).

## Facts

- **Name:** Union Tower. The owner, Onni Group, also markets it as 550 West Van Buren.
- **Architect:** OWP&P Architects (Emporis and leasing listings, read in search results).
- **Date:** 1999 in Emporis (built 1998 to 1999) and most listings; LoopNet and CompStak say 2001.
- **Floors:** 17 stories, 332,699 sq ft, 20,667 sq ft a floor (owner's site). Emporis counts 18, with the mechanical story.
- **Height:** 76.7 m (Emporis).
- **Changes:** the lobby was renovated (CompStak lists a 2021 renovation). Searches found no recladding or conversion. The City's permit data didn't answer, so permits weren't checked.

## Position

- OpenStreetMap way 150864798 and the 2025 aerial differ by about 1 m, the aerial lying east and south. The model sits midway.
- y = 0 is the street. No ground elevation was measured.

## Measured, scaled, assumed

- **Measured on the aerial (about 0.5 m):** roof outline, column places, well, cooling tower, penthouse, roof units, seams, stains, north strip, walks, tree grates.
- **Fitted (`private/camera-fit.py`):** a camera solved for the 2007 Willis Tower photo from the columns' feet, off by about 1 pixel: 3.88 m a floor, window heads from 8.1 to 66.3 m.
- **Scaled from photos:** roof edge (74.9 m), window height, panes, joints, the open story, the strip's height.
- **Published:** 76.7 m, taken as the penthouse's roof.
- **Assumed:** the arcade's depth (4.6 m), lobby glass and both entrances, the alley wall with its garage and dock doors, exact places of the mechanical story's walls, heights of roof units, tree sizes, light grime.
- **LiDAR:** the State's server timed out twice, and no nearby model has a pack covering this block.

## Sources

| What | Where | License, date | Used for |
|---|---|---|---|
| `refs/willis-view-2007.jpg` | Wikimedia Commons, "Parking Chicago View From the Willis Tower.JPG" | CC BY-SA 3.0, 2007-11-29 | Floors, bays, arcade, north strip |
| `refs/clinton-2017.jpg` | Wikimedia Commons, "Two-way protected bikeway (38690575071).jpg" | CC BY 2.0, 2017-10-18 | Panels, joints, panes, color |
| `refs/canal-view.jpg` | Wikimedia Commons, "Buildings near Union Station - panoramio.jpg" | CC BY 3.0, date not checked | Open top story |
| `private/ortho-2025.jpg` | Cook County, CookOrtho2025 | 2025 | Plan, roof, walks |
| Two renderings of 566 W Van Buren that show this building | Antunovich Associates (private, in `566-w-van-buren/`) | 2026-04 | South and west sides, sunlit color |
| Way 150864798 | OpenStreetMap contributors | ODbL, 2026-12 | Outline |
| Floors and areas | https://550westvanburen.com/building | 2026-12 | Facts only |

The owner's site has photos of the building; they need permission, so they weren't used. No Google imagery, Nearmap or news photos were used.
