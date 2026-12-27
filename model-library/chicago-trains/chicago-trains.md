# Chicago trains (Metra and Amtrak): research notes

**Status, 2026-12-23: on the to-do list, not built.** Research stopped early at the user's request. There is no module, approved detail
list or build plan yet. Aim: replace the plain box trains in `model-library/roosevelt-yards/` with recognizable, instanced vehicles.

## What runs there

**Metra BNSF Line** (Wikipedia, "BNSF Line" and "Metra")
- Locomotives: F40PH-3 (sloped-back flat nose) and F40PHM-3 (nos. 185-204, 206-214; the nose runs up into the windshield). MP36PHs left the line in 2012.
- SD70MACHs work mainly the Milwaukee District lines (American Rails, June 2026, from a search summary); no source found puts them on BNSF in regular service. Leave them out.
- Gallery cars: Budd (740-820 and 7100-7121 are the Burlington cars), Pullman bike cars, Morrison Knudsen/Amerail, Nippon Sharyo.
- The locomotive is at the outbound end: Wikipedia's Riverside caption says trains are "pushed" by it. In our yard data the locomotive end is the south end in all 27 Metra runs, so cab cars should face north.

**Amtrak**
- Seen at the yard or its diesel shop in the photos: ALC-42, P42DC, SC-44 (passing nearby), P32-8, Superliner, Venture; in December 2018 also baggage, Amfleet and Horizon cars.
- Fleet, all of Amtrak (Wikipedia, "List of Amtrak rolling stock", late 2026): P42DC 133, ALC-42 84, Midwest SC-44 33, Superliner I/II 228/175, Midwest Venture 88 of 97, Amfleet I/II 447/136, Viewliner I/II 45/122, Horizon 4.
- Horizon cars were withdrawn on 2025-03-26 and the few repaired ones run on the *Downeaster*: leave them out.
- An Airo trainset stood in the yard on 2026-12-11; whether they come regularly isn't known.

## Dimensions

| Type | Length | Width | Height | Truck centers | Source |
|---|---|---|---|---|---|
| Gallery car (Nippon Sharyo, 2002) | 25.908 m | 2.992 m | 4.836 m | not found (18.1 m assumed) | Nippon Sharyo product page |
| F40PH | 17.12 m | 3.23 m | 4.76 m | about 10.06 m, derived (below) | Wikipedia; thedieselshop.us |
| Superliner | 25.91 m | 3.10 m | 4.93 m | 18.14 m | Wikipedia; trucks from forum posts |
| Venture | 25.908 m | 3.201 m | 4.268 m | not found | Wikipedia |
| Amfleet II | 26.01 m | 3.20 m | 3.86 m | 18.14 m | Wikipedia; trucks from `amtrak-cardinal.js` |
| Viewliner II | 26.01 m | 3.20 m | 4.27 m | 18.14 m | as above |
| ALC-42, SC-44 | 21.79 m | 3.05 m | 4.39 m | 12.44 m | Wikipedia; trucks from `amtrak-cardinal.js` |
| P42DC | 21.03 m | 3.05 m | 4.37 m | 13.17 m | Wikipedia |

F40PH trucks: thedieselshop.us was read as giving 42 ft between truck centers and a 9 ft truck wheelbase. That can't fit a 56 ft
locomotive, so 42 ft is taken as the total wheelbase: 42 - 9 = 33 ft. Check it.

## What makes each recognizable

- **Gallery car:** fluted stainless sides, two rows of windows, one center door, a small blue Metra panel, a pale rounded roof with small dark round vents (2025 orthophoto). No long blue line, which our box cars have.
- **Cab car:** the same body, with red and white diagonal stripes across the end and a dark-framed end door.
- **F40PH-3:** plain bright blue sides, red and white chevrons on the nose, a red-brown band with number boards over the windshield, a dark roof with raised equipment and a line of round fans. **There is no orange stripe; our box locomotive's is wrong.**
- **F40PHM-3 no. 203:** black upper body, a red stripe stepping down to the nose, blue lower sides, chevrons low on the nose.
- **Superliner:** tall; smooth pale gray roof; large upper windows over a thin red, white and blue stripe; few lower windows; door at mid-car.
- **Venture:** ribbed silver roof with a flat equipment section at the end; white side, dark windows, a deep red band along the bottom, a navy end panel with a dotted fade.
- **Amfleet:** low, tube-shaped, fluted. **Viewliner:** taller, flat-sided, a second row of small windows.
- **ALC-42:** black windshield mask, red hood curving over the cab, midnight blue nose; busy dark roof equipment.
- **P42DC:** long wedge nose. Phase VII (no. 167): red cab top, midnight front, white sweep, blue rear, thin red sill line. Older livery (nos. 57, 157): silver with a blue top.
- **SC-44 Midwest:** the ALC-42's shape; dark blue nose, silver-gray sides with a dotted fade and an X-braced opening.

## Colors

Read from the photos by grouping pixels, so shade and haze are in them; compare in daylight before using.

| Look | Hex | From |
|---|---|---|
| Metra blue | #1475A3 lit, #055587 shaded | no. 117 |
| Chevron red / white | #D91107 / #F3E8CD | no. 117 |
| Gallery car roof | #D0D6D4 to #E2E7E7 | 2025 orthophoto (roosevelt-yards) |
| Fluted stainless | #8E8F8E | no. 117's train |
| Superliner roof (overcast) | #A3A7B3 | amtrak-cars-14th-2018 |
| Venture roof | #B8BFC0 | amtrak-venture-yard-2022 |
| Phase VII midnight / blue (dull light) | #0E0F15 / #032544 | no. 167 |
| Phase VII red | #E63447 | ALC-42, 2026 |
| P42 older silver / blue | #A6A699 / #416485 | cardinal photo |

`CARDINAL_PALETTE` in `amtrak-cardinal.js` has cleaner Phase VII values. The Venture red and navy weren't read reliably.

## The yard today, and ideas not yet reviewed

- 254 vehicles: 147 gallery cars, 19 Metra locomotives, 15 Superliners, 30 single-level cars, 43 Amtrak locomotives.
- The trains use 49,104 of the yard's 116,830 triangles. Under the 150,000 cap that leaves 82,274 for all trains, about 320 per vehicle. An average of 500 would bring the yard to about 195,000, over the cap.
- 43 Amtrak locomotives is probably too many: the code fills every stretch under 58 m with locomotives, though many LiDAR stretches of 26-39 m and 50-53 m fit one or two 25.9 m cars.
- Metra's 20 strings of cars suggest 20 cab cars and 127 coaches (one cab car per string is assumed).
- Painting windows, fluting and stripes on one shared texture, rather than stacking thin boxes, would save triangles and avoid coplanar layers that flicker. The coordinator reports `amtrak-cardinal` fails the flicker check; the cause wasn't looked into here.

## Open questions

1. Triangles: stay under 150,000 (about 320 per vehicle), or let the yard go over?
2. Which car types stand in which Amtrak runs? The photos show types, not counts; any mix is assumed.
3. F40PH-3 to F40PHM-3 ratio on BNSF, and how many still wear older liveries.
4. Missing truck centers (gallery, Venture) and the F40PH's check.
5. Include one Airo trainset or a P32-8, or leave both out?
6. Clearer daylight photos of an SC-44 and a Phase VII Superliner.
7. Not read: Metra's December 2025 rolling stock update and Rapido's F40PHM page (both refused the request, HTTP 403).

## Sources

Photos, all from Wikimedia Commons, saved at up to 1920 px:

| File | URL | Author | License | Date | Shows |
|---|---|---|---|---|---|
| `refs/metra-riverside-2025.jpg` | https://commons.wikimedia.org/wiki/File:In_and_Out_(Metra_trains_at_Riverside_station_August_2025).jpg | G Pei | Public domain | 2025-08-13 | F40PH-3 nos. 122 and 117 on the BNSF Line: current blue livery, chevron nose, Budd car behind |
| `refs/metra-cabcar-union-2026.jpg` | https://commons.wikimedia.org/wiki/File:Metra_Gallery_Cab_on_BNSF_at_Union_Station_(July_2026).jpg | RailTypes | CC BY 4.0 | 2026-07-29 | Cab car end on the BNSF Line: diagonal stripes, roof edge, end door |
| `refs/metra-coach-yard-16th-2018.jpg` | https://commons.wikimedia.org/wiki/File:20180301_03_BNSF_coach_yard_near_16th_St_(43806885460).jpg | David Wilson from Oak Park, Illinois, USA | CC BY 2.0 | 2018-03-01 | Gallery cars and a cab car in the yard itself, from the viaduct |
| `refs/metra-bnsf-amtrak-16th-2018.jpg` | https://commons.wikimedia.org/wiki/File:20180301_03_BNSF_%26_Amtrak_near_16th_St_(31752294858).jpg | David Wilson from Oak Park, Illinois, USA | CC BY 2.0 | 2018-03-01 | Both yards from the south, long rows of gallery car roofs |
| `refs/metra-orland-park-2025.jpg` | https://commons.wikimedia.org/wiki/File:The_Train_to_Orland_Park.jpg | GR_Pei | Public domain | 2025-09-10 | F40PHM-3 no. 203 from above, passing the yard: sloped nose, roof equipment (sunset light) |
| `refs/metra-202-f40phm-2010.jpg` | https://commons.wikimedia.org/wiki/File:METX_202_%27Village_of_Orland_Park%27.jpg | vxla | CC BY 2.0 | 2010-04-28 | Newer gallery car side: window rows, center door, Metra panel; F40PHM (old livery) |
| `refs/metra-515-sd70mach-2025.jpg` | https://commons.wikimedia.org/wiki/File:METX_515,_May_St,_Chicago,_IL_(54257630520).jpg | Guo Rui Pei from Chicago, United States | Public domain | 2025-01-02 | SD70MACH, for reference only: not a BNSF Line type |
| `refs/amtrak-locos-18th-2026.jpg` | https://commons.wikimedia.org/wiki/File:Amtrak_locomotives_at_18th_Street_locomotive_shop_in_Chicago,_March_2026.jpg | Rui | Public domain | 2026-03-12 | ALC-42s, no. 751 and P42 no. 57 at the yard's diesel shop |
| `refs/amtrak-cars-14th-2018.jpg` | https://commons.wikimedia.org/wiki/File:Passenger_cars_in_14th_Street_Coach_Yard,_October_2018.jpg | Charles Fulton | CC BY 2.0 | 2018-10-19 | Superliner roofs and sides from above, in the yard |
| `refs/amtrak-equipment-14th-2018.jpg` | https://commons.wikimedia.org/wiki/File:Amtrak_equipment_at_14th_Street_Coach_Yard,_December_2018.JPG | Pi.1415926535 | CC BY-SA 3.0 | 2018-12 | Baggage car, Amfleet, Horizon and Superliner shapes side by side |
| `refs/amtrak-cardinal-chicago-2025.jpg` | https://commons.wikimedia.org/wiki/File:Massive_Amtrak_Cardinal_in_Chicago_September_2025.jpg | G Pei | Public domain | 2025-08-26 | P42 and P32-8 no. 517 in the older silver and blue livery, Superliners behind |
| `refs/amtrak-venture-yard-2022.jpg` | https://commons.wikimedia.org/wiki/File:Siemens_Venture_Union_Station.jpg | Sea Cow | CC BY-SA 4.0 | 2022-06-17 | Amtrak Midwest Venture cars and Superliners in the yard, from above |
| `refs/amtrak-lincoln-canal-2025.jpg` | https://commons.wikimedia.org/wiki/File:Lincoln_Service_train_near_Canal_Street,_Chicago,_February_2025.jpg | Tracks_Rails from Chicago, United States | Public domain | 2025-02-27 | SC-44 no. 4602 with Venture cars (dark light: not for colors) |
| `refs/amtrak-airo-14th-2026.jpg` | https://commons.wikimedia.org/wiki/File:Airo_set_at_14th_Street_Coach_Yard,_December_2026.jpg | Rui | Public domain | 2026-12-11 | An Airo trainset and an ALC-42 at the yard at night |
| `refs/amtrak-167-chicago-2025.jpg` | https://commons.wikimedia.org/wiki/File:AMTK_167,_Chicago,_Illinois.jpg | G Pei | Public domain | 2025-07-02 | P42 no. 167 in Phase VII, square side view |
| `refs/amtrak-14th-2011.jpg` | https://commons.wikimedia.org/wiki/File:Amtrak_14th_Street_Coach_Yard_Chicago_(5994037677).jpg | Loco Steve from Orpington, UK | CC BY 2.0 | 2011-07-26 | Ribbed single-level roofs and smooth Superliner roofs from above |

Facts: Wikipedia ("BNSF Line", "Metra", "Gallery Car", "EMD F40PH", "Superliner (railcar)", "Siemens Venture", "Siemens Charger", "GE Genesis",
"Horizon (railcar)", "Amfleet", "Viewliner", "List of Amtrak rolling stock"); https://www.n-sharyo.co.jp/business/tetsudo_e/pages/zusametra-pc2002.htm;
https://www.thedieselshop.us/Data%20EMD%20F40PH-2.HTML; https://www.american-rails.com/metraamerica250.html (search summary only);
https://www.amtraktrains.com/threads/amtrak-car-dimension-question-single-level-specs.73621/ (forum, search summary only).
Also Cook County's 2025 orthophoto, already in `model-library/roosevelt-yards/refs/`. No Google Maps, YoChicago, Mapillary, Nearmap, news photos or 3D models were used.
