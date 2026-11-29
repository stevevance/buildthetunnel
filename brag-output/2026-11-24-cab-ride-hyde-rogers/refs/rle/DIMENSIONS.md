# RLE station dimensions from CTA's plan-and-profile drawings

Read 2026-11-28 from the three PDFs in `SOURCES.md`. Machine-readable copy: `dimensions.json` (metres, with the feet kept, and the profile every 100 ft around each station). Crops: `private/crops/`.

**Abbreviations:** FEIS1 = `CTA_RLE_FEIS_20220805_AppF_PlansAndProfiles_1of2.pdf`; FEIS2 = `..._2of2.pdf`; SEA = `RP_20220128_SupplementalEA-AttachmentA.pdf`. "p" is the PDF page, "CT-10xx" the sheet number. TOR = top of rail.

## What the drawings do and don't show

- **FEIS1 (2022 preliminary engineering, the main source)** has plan and profile sheets only: track centerlines and rails, edge of deck, colored footprints (station, parking, substation), and a profile printed every 20 ft with the existing ground and proposed TOR along Track 2. It does **not** have platform outlines, platform heights, pier or bent positions, spans, clearances, curve data, or cross sections.
- **FEIS2** holds the **2015 Draft EIS** typical sections (p48-p52), with labeled deck widths, spans, clearances and an island-platform station section. They're older than the 2022 plans but are the only labeled sections in the set.
- **SEA** shows the same sheets at an earlier stage. Track geometry is the same, and TOR differs by 0.07 ft at most. Its station footprints and parking differ a little (see each station).
- **Stationing increases southward** (103rd is about 64+00, 130th about 290+00).
- **Scale:** CT sheets are 1 in = 100 ft, checked against the stationing ticks (72 pt per 100 ft) and the drawn rail gauge (3.4 pt = 4'-8½"). FEIS1 CT-1028 to CT-1030 are 34x22 sheets at 1 in = 50 ft. On CT-1007 to CT-1018 the north arrow points right, so west is up. The profile is 1 in = 100 ft horizontal with a 10 ft vertical grid.
- **Datum:** elevations aren't labeled. The ground values (about 5 to 28 ft) fit Chicago City Datum, not NAVD88. Only TOR minus ground is used below.
- **How the numbers were read:** "labeled" means printed on the sheet (the profile values are printed). "Measured" means taken from the PDF's vector rail lines and label positions, to about ±0.3 ft. "Inferred" means derived from other numbers, and the derivation is given.

## All stations (shared design)

| Dimension | Value | Source | How |
|---|---|---|---|
| Track centers between stations | 13.0 ft (3.96 m) | FEIS1 CT-1006 p7, CT-1008 p9, CT-1016 p17 | measured; 2015 sections label 13'-0" |
| Track centers at all four stations | **35.14 ft (10.71 m)**, about 35'-2" | FEIS1 CT-1007 p8, CT-1012 p13, CT-1017 p18, CT-1030 p31 (SEA the same) | measured |
| Platform type | **Island** at all four. The tracks spread from 13 ft to 35 ft around each station. | FEIS1 (as above); FEIS2 p52 (2015 island section) | inferred from the 2022 plans, labeled in 2015 |
| Island platform width | 26'-0" (7.92 m) in 2015, with the platform edge 5'-7" from track CL. 2022: about 24'-0" (7.3 m) if the same 5'-7" offset is kept | FEIS2 p52; FEIS1 track centers | labeled in 2015, inferred for 2022 |
| Edge of deck | 8.6-8.7 ft (2.64 m) outside each track CL, drawn per track (7.6 ft on the inner side) | FEIS1 CT-1007 p8, CT-1012 p13 | measured |
| Deck width at stations | about 52.4 ft (16.0 m) | FEIS1 (35.14 + 2 x 8.65); FEIS2 p52 labels 52'-0" | measured, and labeled in 2015 |
| Deck width between stations | about 30.3 ft (9.2 m) | FEIS1; FEIS2 p49 labels 30'-0" (85 ft and 75 ft girder spans) and p50 labels 30'-4" (120 ft through-plate girder) | measured, and labeled in 2015 |
| Platform height above TOR | **not shown** in any set | | |
| **Platform length and width** | **520 ft (158.5 m) long, 26 ft (7.92 m) wide, island platforms at all four stations** (130th has an additional platform). **But the stations are side-platform stations** (Steven, 2026-11-28: "none of the stations have islands, though. they are all side platform stations"), so only the 520 ft length is used; "built to accommodate ten-car trains" | FEIS Appendix E, Description of Alternatives, 1 of 2, section 3.3 "Stations and Parking" (`CTA_RLE_FEIS_20220805_AppE_DescriptOfAlts_1of2.pdf`, in private/) | labeled (text). Fetched 2026-11-28 at Steven's pointer |
| Station pier (2015) | cap 50'-0" (15.2 m) wide on two 6'-0" columns; stairs and elevator rise up the middle | FEIS2 p52 | labeled |
| Typical pier (2015) | 85 ft or 75 ft spans: cap 25'-0" x ±6'-0" on an 8'-0" column, superstructure ±7'-6" from TOR to soffit. 120 ft spans: cap 37'-0" x ±11'-0" on a 12'-0" column | FEIS2 p49, p50 | labeled |
| Spans over streets (2015) | **85 ft:** W. 103rd, Wentworth, Perry, **Michigan Ave**, Indiana. **75 ft:** 101st, 107th, 109th, **111th**, Prairie. **120 ft through-plate girder:** 115th, 116th | FEIS2 p49, p50 | labeled |
| Minimum vertical clearance over streets | 14'-9" (4.50 m), to the bottom of the pier cap where it overhangs the roadway | FEIS2 p49, p50 | labeled (2015 criterion) |
| UPRR clearance | a zone 50'-0" wide and 23'-4" tall from the proposed UPRR track; crashwall if the CTA structure is within 50 ft of a UPRR track; 14'-0" CTA maintenance path outside the deck | FEIS2 p48, p52 | labeled (2015) |
| Horizontal curves | **not shown** (no radius or PC/PT data). The three aerial stations are on tangent; one track curves away to make the island spread | FEIS1 | |

## 103rd Street

Sheets: FEIS1 CT-1006 p7, **CT-1007 p8**, CT-1008 p9; SEA CT-1007 p8. Crops: `103rd-*`.

| Dimension | Value | Source | How |
|---|---|---|---|
| Structure | aerial along the whole 47+00 to 77+00 stretch | FEIS1 CT-1006 to CT-1008 | inferred (edge of deck; TOR 26-36 ft above ground) |
| Position | RLE runs **west** of the UPRR, between S. Eggleston Ave and the UPRR tracks. It crosses over the UPRR on a high flyover at about 95+00 to 101+00, so at 111th and Michigan it is east of the UPRR | FEIS1 CT-1007, CT-1011 | read from plan |
| W. 103rd St crossing | about 64+63 (street edges about 64+30 and 64+97) | FEIS1 CT-1007 p8 | measured |
| TOR above ground, station zone (62+20 to 66+00) | 29.8-31.7 ft (**9.08-9.65 m**); TOR 52.84-53.75 | FEIS1 CT-1007 p8 | labeled (profile) |
| TOR above 103rd St (64+60) | 29.78 ft (9.08 m) | FEIS1 CT-1007 p8 | labeled (profile) |
| Clearance under the girders at 103rd St | about 22.3 ft (6.8 m) | 29.78 ft minus the 2015 typical ±7'-6" | inferred |
| Span over 103rd St | 85 ft (25.9 m) | FEIS2 p49 (2015) | labeled |
| Track centers | 35.14 ft (10.71 m) | FEIS1 CT-1007 p8 | measured |
| Full-spread (island) zone | 61+20 to 68+80, 760 ft (232 m). The tracks taper over 56+00 to 61+00 and 69+00 to 74+50 | FEIS1 CT-1007 p8, CT-1008 p9 | measured |
| Platform | island; ends not drawn. The entrances bracket 62+28 to 66+05 (377 ft, 115 m), straddling 103rd St | FEIS1, SEA CT-1007 | inferred |
| Main stationhouse (ground) | 62+28 to 63+64, 134 x 47 ft (40.8 x 14.3 m), north of 103rd St, under the structure and extending about 16 ft east of Track 2 | SEA CT-1007 p8 (the same outline is on FEIS1) | measured |
| Auxiliary entrance (ground) | 65+28 to 66+05, 77 x 53 ft (23.5 x 16.2 m), south of 103rd St | SEA CT-1007 p8 (same on FEIS1) | measured |
| Parking | small lot at the south end, from 66+50 south | FEIS1 CT-1007 | read from plan |

## 111th Street

Sheets: FEIS1 CT-1011 p12, **CT-1012 p13**, CT-1013 p14; SEA the same. Crops: `111th-*`.

| Dimension | Value | Source | How |
|---|---|---|---|
| Structure | aerial | FEIS1 CT-1011 to CT-1013 | inferred |
| Track centers | **35.14 ft (10.71 m)**, which agrees with OSM's 11 m | FEIS1 CT-1012 p13 | measured |
| Full-spread zone | 107+00 to about 118+50, 1,150 ft (350 m) | FEIS1 CT-1011 to CT-1013 | measured |
| Double (scissors) crossover | between the spread tracks at 108+31 to 110+75 (244 ft, 74 m), north of the platform. Deck infill between the two track decks is drawn only here | FEIS1 CT-1012 p13 | measured |
| Platform | island; ends not drawn. The entrances bracket 111+89 to 117+23 (534 ft, 163 m) | FEIS1 CT-1012, CT-1013 | inferred |
| TOR above ground, station zone (111+80 to 117+20) | 27.5-29.0 ft (**8.39-8.84 m**); TOR 53.85-55.47 | FEIS1 CT-1012 p13, CT-1013 p14 | labeled (profile) |
| TOR above 111th St (about 118+00 to 118+40, a skewed street) | 28.4-28.9 ft (8.67-8.81 m) | FEIS1 CT-1013 p14 | labeled (profile); street position measured ±50 ft |
| Clearance under the girders at 111th | about 21 ft (6.4 m) | minus ±7'-6" | inferred |
| Span over 111th St | 75 ft (22.9 m) | FEIS2 p49 (2015) | labeled |
| Main stationhouse (ground) | 116+12 to 117+23, about 111 x 52 ft (33.8 x 15.8 m), at 111th St | FEIS1 CT-1012 p13 and CT-1013 p14 | measured |
| Auxiliary entrance | 111+89 to 112+49, 60 x 27 ft, drawn **between the tracks** (vertical circulation from the island) | FEIS1 CT-1012 p13 | measured |
| Parking | lot 484 x 230 ft (147 x 70 m), about 119+00 to 123+80, under and east of the structure | FEIS1 CT-1013 p14 | measured |
| Other | 110th Street substation, 97 x 58 ft, east side, about 108+60 to 109+57. W. 110th St and W. 109th Pl end in cul-de-sacs east of the line | FEIS1 CT-1012 | measured |

## Michigan Avenue (about 116th)

Sheets: FEIS1 CT-1016 p17, **CT-1017 p18**, CT-1018 p19, CT-1031 p32; SEA the same. Crop: `michigan-*`.

| Dimension | Value | Source | How |
|---|---|---|---|
| Structure | aerial. The ground falls to about 11 ft south of 170+00, so TOR is 39-41 ft above ground at 171+00 to 177+00 | FEIS1 CT-1016 to CT-1018 | inferred |
| Track centers | 35.14 ft (10.71 m) | FEIS1 CT-1017 p18, CT-1018 p19 | measured |
| Full-spread zone | from 161+00 to beyond 176+00 (CT-1019 not read). Track 1 curves out over 155+00 to 161+00 | FEIS1 CT-1017, CT-1018 | measured |
| Michigan Ave at the tracks | about 164+90 to 165+80 (skewed about 30-40°) | FEIS1 CT-1017 p18 | measured |
| Platform | island; ends not drawn. The entrances bracket 163+89 to 167+74 (385 ft, 117 m), straddling Michigan Ave | FEIS1 CT-1017, CT-1018 | inferred |
| TOR above ground, station zone (163+80 to 167+80) | 26.3-29.4 ft (**8.02-8.96 m**); TOR 50.02-51.32 | FEIS1 CT-1017 p18, CT-1018 p19 | labeled (profile) |
| TOR above Michigan Ave (165+40) | 27.69 ft (8.44 m) | FEIS1 CT-1017 p18 | labeled (profile) |
| Clearance under the girders | about 20.2 ft (6.2 m) | minus ±7'-6" | inferred |
| Span over Michigan Ave | 85 ft (25.9 m) | FEIS2 p49 (2015) | labeled |
| Main stationhouse (ground) | 163+89 to 165+25, 136 x 96 ft (41.5 x 29.3 m), north of Michigan Ave, extending east of the tracks. SEA: 160 x 95 ft | FEIS1 CT-1017 p18; SEA CT-1017 p18 | measured |
| Auxiliary entrance | 166+59 to 167+74, about 41 ft wide, south of Michigan Ave | FEIS1 CT-1017 p18, CT-1018 p19 | measured |
| Parking | FEIS: "Michigan Station Parking Lot", 555 x 125 ft (169 x 38 m), east side, about 158+00 to 163+60. SEA labels it a parking **garage** | FEIS1 CT-1017/CT-1031; SEA CT-1017 | measured |

## 130th Street (terminal)

Sheets: FEIS1 CT-1028 p29, **CT-1029 p30**, **CT-1030 p31** (34x22 sheets at 1 in = 50 ft), with parking on CT-1037 and CT-1038; SEA the same (as 17x11 sheets). Crops: `130th-*`.

| Dimension | Value | Source | How |
|---|---|---|---|
| Structure | **at grade on low fill.** It passes **under** the E. 130th St overpass at about 277+80 to 278+40 | FEIS1 CT-1029 p30, CT-1030 p31 | inferred (profile) |
| Where it comes down to grade | aerial (OSM `bridge=yes`) south to about lat 41.6777, just past the Metra Electric/CN crossing; embankment to about lat 41.6756 (ways 1525920245, 1525920246); at grade from there to 130th (ways 1523188664, 1524103136, 1524103154). FEIS Appendix E: southeast of the CN/MED tracks the line "would descend to an at-grade profile" | OSM construction ways (edited May-June 2026), FEIS App. E; passed on by the rle-video session, 2026-11-28 | read from OSM tags, not from the profile; TOR on CT-1019 to CT-1029 not read |
| TOR above existing ground, station (287+00 to 293+40) | 4.8-7.1 ft (**1.46-2.15 m**); TOR 12.26-13.11 | FEIS1 CT-1030 p31 | labeled (profile) |
| 130th St road surface above TOR | about 19.2 ft (5.9 m): the ground profile reaches 31.4 on the overpass, against TOR 12.17 | FEIS1 CT-1029 p30 | labeled (profile) |
| Tracks | **Three:** Yard Lead (west), Track 1 (SB) and Track 2 (NB), 13'-0" apart from about 268+00 to 281+00. Track 2 swings east to 35'-2" from Track 1 (48'-2" from the yard lead) by 286+00 and holds that to the end | FEIS1 CT-1028 to CT-1030 | measured |
| Platform | 2022 sheets: island between Track 1 and Track 2 (35.14 ft, 10.71 m); ends not drawn; full-spread zone about 286+00 to 293+40 (740 ft, 226 m). **Modelled (v4): two side platforms, 520 ft (158.5 m) x 4.4 m, outside Tracks 1 and 2 kept 13'-0" apart, edges 1.55 m from the track centres; from about 284+89 to 290+09 (model t -259.5 to -101.0), ending at a stub-end concourse across the track ends** (Steven, 2026-11-28: "130th has side platforms and a stub end track"; CTA's 2026 renderings) | FEIS1 CT-1030 p31; Steven 2026-11-28; CTA VIS01, Jan 2026 site plan and aerial | inferred |
| Yard lead | 13.0 ft (3.96 m) west of Track 1. It ends at the station's south end with the other two tracks (about 293+20 to 293+50); it does **not** run on to a yard: CT-1038 (FEIS1 p39) shows no track at all, only Altgeld Gardens, S Greenwood Ave, E 132nd St, a bus loop and the May 2021 "130th Station Parking Garage", and matchline M-M is the station's street side (corrected 2026-11-28; an earlier reading said it ran on to the yard). The 2026 renderings show no third track beside the station, so v4 ends it in a bumper 6 m north of the west platform (assumed) | FEIS1 CT-1030 p31, CT-1038 p39 | measured; end assumed |
| Crossovers | a set between the yard lead, Track 1 and Track 2 at about 278+80 to 284+40, just south of the 130th St overpass | FEIS1 CT-1029 p30 | read from plan |
| Track ends | 2022: all three lines end at about 293+20 to 293+50, near the E. 132nd St curve; no bumpers or tail tracks labeled. **2026 design (modelled, v4): stub ends with bumpers at the entrance block's north face, under the closed section, about 290+08 (rail ends; model t -101.2) with the bumper heads at about 289+99 (t -103.8); nothing beside the stationhouse.** VIS01 and the January 2026 aerial show lawn and trees east of the closed section and no track beside the stationhouse; the site plan's track strip ends at the building's north end (Steven, 2026-11-28). **Unresolved (2026-11-28, v5): the January 2026 site plan, georeferenced to OpenStreetMap's streets through its board inset (Greenwood Ave's junctions with E 130th Pl and E 132nd St, the E 132nd St curve, Greenwood's nearest point to the tracks; residuals 3.4 m or less, 0.313 m per inset pixel, 0.106 m per site-plan pixel), puts the track hatching's end at about 285+61 (t -237), the platforms' end and the station building's north face at about 286+83 (t -200), the building's south end at about 289+52 (t -118), and the main walk across Greenwood at about 286+73 (t -203), at the middle of the park's lawn. That is about 100-135 m north of v4 and about 235 m north of CT-1030 (whose own E 132nd St curve puts its ends at t +24 to +32, against t -6 to +3 by the overpass); the model stays at v4 until it is settled (NOTES.md, RLE 130th v5)** | FEIS1 CT-1030 p31; CTA 2026 renderings; CTA Jan 2026 board (site plan and inset), OSM | read; position estimated from the renderings; 2026 site plan measured, not adopted |
| Station area (green, ground) | 287+00 to 293+57, about 657 x 101 ft (200 x 31 m), covering all three tracks. SEA: 287+27 to 293+57, 630 x 107 ft | FEIS1 CT-1030 p31; SEA CT-1030 p31 | measured |
| Parking | FEIS: "130th Station Surface Parking Lot", north of the station (CT-1029, CT-1037). SEA: an Altgeld Gardens parking garage | FEIS1, SEA CT-1037/CT-1038 | read from plan |

## Platform length check (2026-11-28)

Steven asked for 520 ft platforms, measured against the drawings, then said all four stations are **side platforms**
(Steven, 2026-11-28). The FEIS Appendix E text ("All stations would have island platforms, 26 feet wide and 520 feet
long") is out of date on the platform type; its 520 ft length is kept. Note the conflict: the 2022 plan sheets still
spread the track centres to 35.14 ft at every station, which is the island geometry (side platforms would normally
keep the 13 ft centres). Either the current design narrowed the tracks again, or the side platforms sit outside spread
tracks; no current drawing settles it.

Measured from FEIS1's vector track centrelines (each track CL found as the middle of its 3.4 pt rail pair; 72 pt = 100 ft;
separation within 0.1 ft of 35.14 ft counts as full spread). ±10 ft on the ends.

| Station | Full-spread zone | Length | Footprints (2022 sheets) | Limits on a platform | 520 ft platform (as modelled) |
|---|---|---|---|---|---|
| 103rd (CT-1007 p8, CT-1008 p9) | 60+75 to 68+40 (taper begins at about 60+30 and 68+90, 34.4 ft) | 765 ft | stationhouse 62+28 to 63+64; auxiliary 65+28 to 66+05; together 377 ft | none inside the spread zone | 61+90 to 67+10, straddling W 103rd St (64+63); x -83.25 to 75.25 |
| 111th (CT-1012 p13, CT-1013 p14) | 107+00 (and north, CT-1011) to about 117+50; the line curves on p14, so the south end is ±50 ft | about 1,050 ft | auxiliary 111+89 to 112+49 (between the tracks); stationhouse 116+12 to 117+23; together 534 ft | scissors crossover 108+31 to 110+75; 111th St about 118+00 to 118+40 | 111+92 to 117+12, north of 111th St, 2.2 to 8.3 ft beyond the 534 ft entrance span at the north end; x -91.3 to 67.2 |
| Michigan (CT-1017 p18, CT-1018 p19) | 160+70 to 181+60 for the two outer tracks | 2,090 ft | stationhouse 163+89 to 165+25; auxiliary 166+59 to 167+74; together 385 ft | **a centre pocket track** between the spread tracks from a stub at about 167+65 south to about 181+60, joined to Track 1 by a turnout at 167+70 to 168+80 (new: not in the earlier table); the tracks converge 181+60 to 187+00 (CT-1019 p20) | 161+28 to 166+48 (690 ft available north of the pocket track), straddling Michigan Ave (164+90 to 165+80); x -84 to 74.5 |
| 130th (CT-1030 p31) | 286+00 to 293+40 (from the earlier reading; not re-measured, the 1 in = 50 ft sheet's linework didn't parse the same way) | 740 ft | station area 287+00 to 293+57 (657 ft) | yard lead 13 ft west of Track 1 throughout; track ends 293+40 (2022) | 284+89 to 290+09, side platforms on 13 ft centres, stub end with bumpers at 290+08 (v4, Steven 2026-11-28; see NOTES.md) |

All three aerial stations' spread zones are longer than 520 ft, so the drawings don't contradict the length. Width:
35.14 ft centres minus 2 x 5'-7" is 23.9 ft, not the FEIS text's 26 ft, so 26 ft islands would not fit the 2022 spread
either (another sign the text and the sheets are from different design stages). Not relevant now that the platforms are
side platforms (4.4 m, 14.4 ft, as before).

## How the 2022 drawings may differ from the 2026 renderings

I looked at one 2026 aerial or street view per station (`private/crops/renderings-2026-four-stations-montage.png`: 103rd board 2026-01 p1, 111th fall boards p4, Michigan 2026-01 aerial, 130th aerial 2026-01-16).

- **Platform type.** The 2022 plans spread the tracks to 35'-2" at every station, which means an island. The 2026 renderings fit that: 103rd sits on single central hammerhead piers with a wide cap, and Michigan and 111th each show one central canopy. I didn't read them closely enough to rule out a change, so check the VIS01-04 images before modeling.
- **111th track spacing.** OSM's 11 m matches the 2022 drawings' 10.71 m. The model's 4.3 m is the between-station spacing, not the station spacing.
- **Stationhouse and parking.** These changed between the SEA (May 2021 design) and the FEIS (April 2022): Michigan and Altgeld went from parking garages to surface lots, and the Michigan stationhouse shrank from 160 to 136 ft long. The 2026 renderings show larger plazas (the pink "enhancement areas") and a bus terminal at 130th that the 2022 sheets don't show. Use the renderings for ground-level architecture and the drawings for the guideway.
- **Spans and piers.** These come only from the 2015 DEIS sections. The 103rd rendering shows a hammerhead or straddle pier, unlike the 2015 two-column station pier, so treat 2015 spans and pier sizes as approximate.

## Not found (would need other documents)

- Platform ends (where each 520 ft platform starts) and platform height above TOR. (Ends as modelled: see "Platform length check".) (Length: see the table, from FEIS App. E.)
- Pier and bent stationing for the 2022 design. FEIS2 p36-p44 has 2015 "all alternatives pier locations" as scanned sheets, which I didn't read.
- Curve radii.
- Where Michigan's island zone ends to the south (CT-1019).
- The offset to the UPRR tracks: no 2022 dimension, only the 2015 50 ft clearance rule.

- 130th position accepted (Steven, 2026-11-28): bumper heads 289+99, side platforms 284+89 to 290+09 (model v7), not moved to CT-1030 or the 2026 site plan.
