# Chicago/Halsted station: the elevators (2026-12-08)

Steven: "update the design of the chicago/halsted station to add elevators in a good way. find other stations in the
country that are designed like this, for inspiration. I think seattle could be good."

The station's two side platforms run on under the Halsted St viaduct, each with a stair up to its sidewalk (openStation
in assets/cab-ride.js). The precedent is Sound Transit's stations under or between road bridges, reached from the bridge:

| Station | What it shows | Taken for the model |
|---|---|---|
| Judkins Park (2 Line, I-90 median, opened 2026), west entrance at Rainier Ave | a glazed elevator tower standing under the overpass beside the stairs and escalators, up to an entrance at the bridge's level | the layout: the shaft in line with the stair, under the bridge, coming up beside the stair's top |
| Mercer Island (2 Line, I-90 median) | glazed entrance pavilions on the lids over the freeway, glass elevator shafts | the glass shaft with steel corner posts and rails, the small glass headhouse with a deep roof |
| Shoreline South/148th | side platforms with glass shelters and steel posts | the steel frame's color and weight |
| North Temple Bridge (Salt Lake City, TRAX/FrontRunner) | an elevator and escalator from the platforms up to a road bridge | the elevator's place beside the stair |

Photos (Wikimedia Commons; licences and authors in commons/commons.json): commons/*.jpg.

Built (all assumed): one elevator per platform, on the platform's back lane just past the stair's landing, 2.3 m along the
line and the stair's width across; glazed between steel corner posts with a rail every 1.4 m; the car waiting at the
platform with stainless doors toward the track; through the deck to a 2.8 m glass headhouse on the sidewalk with a teal
fascia, doors on the street side, and green "Elevator / to Chicago/Halsted trains" signs on the street and on the platform.

v2 (same day; Steven: "those elevator headhouses are not gonna work there", they stood in Halsted's bike lane): each
elevator is now a glazed tower on the platform's back lane at the foot of its stair, with a glass-walled bridge at street
level beside the stair, over the platform walkway, to the stair's landing (widened); the viaduct's parapet opening is
widened to match. Nothing stands on the viaduct.

## The mezzanine and station house (2026-12-08, in the film; replaces the elevator towers)

Steven: "there should be a mezzanine built projecting from halsted over the platform. both elevators are tied to that,
where there's a station house and indoor waiting room. the stairs remain where they are and come up through holes in the
mezzanine deck"; then "align the station house with halsted", "make it the nicest station house metra has ever seen",
planters on the mezzanine, and "make it look like the mass timber roof of ede-wageningen in Netherlands" (abstract art,
CrossTowner teal). openStation's stair.mezz in assets/cab-ride.js; ?nomezz brings back the towers. Review sheets v1-v4 on
the Desktop (model-previews-2026-11-26/chicago-halsted-station/mezzanine-review/).

- The mezzanine: a deck at street level built out from the Halsted viaduct over both platforms and tracks, meeting the
  viaduct along its skew; steel edge girders, columns only on the platforms' back lanes; railed openings for the stairs.
- The house: square to Halsted, its street end 1.5 m short of both stair openings, 12.5 m deep along the line; brick base,
  glass between steel fins; inside, wood benches, planters, two arrival boards, a customer service kiosk, fare machines,
  and an abstract art wall on the core between the elevators (placeholder art).
- The roof, after Ede-Wageningen (photos in ede-wageningen/, Wikimedia Commons, CC BY-SA 4.0 and CC BY 4.0): flat, 5.4 m
  over the mezzanine, over the house and on as a canopy to Halsted; a glulam lattice 0.85 m deep in three directions at
  60 degrees, square to Halsted, closed by an edge beam; a sloping light grey standing-seam edge with a teal line; dark
  steel girders and columns.
- The elevators: one per platform, glazed shafts on the back lanes up into the house, about 10 m from the stairs' feet.
- Planters: granite boxes of shrubs along the stair openings, flanking the doors, and by the stairs' landings.
All sizes and finishes assumed.

Standalone module (2026-12-10): `standalone-probe.mjs` reads the film's alignment into `standalone-probe.json` (the film's
own data, from the CrossTowner GTFS and OSM). Halsted's edge and heights are copied from `assets/chicago-halsted-viaducts.js`
(OSM, 2022 Cook County LiDAR). The OSM building check used Overpass (© OpenStreetMap contributors, ODbL). No new images.

## The island platform (2026-12-23)

Steven asked (2026-12-10) for an island platform instead of the two side platforms. The model and the film now have one island,
7.5 m wide, between tracks 5.45 m each side of the line; one stair and one elevator in the middle of it, up to the same mezzanine and
house; the mezzanine's columns outside the tracks; the art wall west of the elevator; planters along the mezzanine's edges.
The `parapet` option is gone (there is no back wall). 20,548 triangles, 35 materials; with the train 46,640 and 56. All assumed.
Moved with Halsted's new edge (2026-12-24): the real viaduct is 13 to 15 m out from the street's line here, not 8 m, so the
mezzanine, house, stair and elevator stand about 6 m farther east (`EDGE_E`, the same as the viaducts model's). The film
followed on 2026-12-25; the stills and the GLB still have the old place. The name on the canopy's front edge was hidden behind
the metal there after the move; it stands clear of it again (2026-12-25).

What's above describes the two-platform design. The gallery's stills and GLB (v2) show the island (2026-12-23).

## Moved with the Low Line (December 25, 2026)

- The line follows the layout Steven approved that day (the film's `assets/low-line-route.js`): the island platform moved by up to about 3 m, sideways, and stays under the viaduct.
- One freight track, about 10 m to the right of the line. The mezzanine's columns on that side stand beyond it, with a beam over it: none between our east track and the freight track.
- The GLB here and the one in the gallery are still the old ones.

## The freight track drawn (January 1, 2027)

- The model only left room for the freight track; now it draws it: one track on its own ballast, no wires, on the film's route
  (`FREIGHT`, from `assets/low-line-route.js`), a little past both ends of the platform.
- The ground on both sides is `rail-verge.js`: gravel, weeds, grass and brush instead of a bare base, after Cook County's 2022 and
  2025 aerial photos of the railroad's land (looked at, not traced; each plant is made up). `verge: false` leaves it out.
- 41,331 triangles, 40 materials; with the train 67,423 and 61.
- Chicago Cityscape's copy is the same. Its track model (`js/models/crosstowner-track-halsted.js`, not in this library) carries
  the freight track on south to the north portal. The stills and the GLB here are still the old ones.
