# Printers Row lofts on Wells St

Made: 2027-01-01. Last changed: 2027-01-01.

Four older loft buildings near Wells and Harrison Sts, Chicago, as they stand in 2025-26. Each is its own group, so it can be refined alone. Vetro (611 S Wells) and Wells Street Tower (701 S Wells) stand between them and are left empty.

| Group | Building | Stories | Year built (City data) | Size (m) | Main roof (m) |
|---|---|---|---|---|---|
| `patten-building` | Patten Building, 161 W Harrison St | 12; 2 in the south part | 1905 | 31.0 x 49.9 | 44.3; 8.5 |
| `regal-apartments` | Regal Apartments, 651 S Wells St | 8; 3 in the north wing | 1986 (probably its conversion; a listing site says 1920) | 30.3 x 36.6 | 30.5; 11.5 |
| `swigart-building` | Swigart Building, 717-723 S Wells St | 10 | 1923 | 31.1 x 28.2 | 39.5 |
| `725-s-wells` | 725-729 S Wells St | 9 (permits say 8, with a mezzanine) | 1913 | 31.2 x 20.9 | 34.2 |

**The shapes and roofs are measured. The Regal's front and the Patten's south and Financial Pl walls follow photos; most of the other walls are partly or wholly assumed.**

No architect is named for any of them: no document that could be opened names one. See "Still open".

## Elevation

`y = 0` is the Wells St sidewalk, 180.5 m NAVD88 (2022 LiDAR bare earth: 180.48 at the Regal, 180.52 at the Swigart, 180.54-180.68 by the Patten). The block isn't raised. **On a flat map, lift it 0.1 m** so its walks show; don't lower it to its true height against a 180.8 m base, which would bury the walks.

## Options

- `walks: false` takes off the sidewalk strips.
- `signs: false` takes off the Regal's banners and canopy lettering.
- There's no surface parking in it.

## Notes

- **Walls moved from OpenStreetMap:** its outlines lie up to 2 m west and 2.5 m north of the LiDAR's walls on Wells St. The model uses the LiDAR's; `wellsStreetPrintersRowBuildingFootprints` gives OpenStreetMap's, for `replaces`. The neighbors' models should use LiDAR walls too, or they may overlap by 1-2 m at the Regal's and Swigart's ends.
- **Heights** are the LiDAR's, above the walk. Roof units and penthouses, which raise its averages, are drawn separately.

| Side | Seen in a photo | Assumed |
|---|---|---|
| Patten, south above the low part | All of it (2004) | Floors 3-4, behind a train |
| Patten, Financial Pl | Five bays from the south and the north end (2004) | The bays between; ground floor |
| Patten, Harrison St | Bays, brick, window color (2013, from far off; 2010, a sliver) | Panes, ground floor, entrance |
| Patten, alley, and the two-story part | - | All |
| Regal, Wells St and the wing | Floors 1-4 (2023), 3-8 and the wing (2009) | Little |
| Regal, alley | Top four floors (2004) | Lower floors, doors |
| Regal, north and south | Bare brick (2009, 2004) | Pier strips |
| Swigart, Wells St | Brick, window grid, cornice, at a slant (2023) | Window panes, cornice blocks, ground floor |
| Swigart, north | Upper windows at the west end, bare brick below (2023) | The rest |
| Swigart and 725-729, alley | - | All, with the fire escapes (the aerial shows metalwork there) |
| 725-729, Wells St | Brown brick, narrow windows, at a slant (2023) | Bays, ground floor |
| 725-729, south | - | All |

- **Lettering:** only REGAL, in plain type. Its banners and canopy are in Steven Vance's 2023 photo, and OpenStreetMap still has the apartments there. No other sign is drawn.
- Also assumed: floor heights (even steps), deck furniture and plants, small vents, downspouts, loading canopies, wear.

## Still open

- **The National Register nomination** for the South Loop Printing House District (listed 1978) may cover some of these. It couldn't be opened (archive.org and npgallery.nps.gov are blocked from the cloud session), so nothing here comes from it: [text on the Internet Archive](https://archive.org/download/NationalRegisterNominationsForChicago/SouthLoopPrintingDistNrNom_text.pdf).
- **A lead for the Patten's architect, not confirmed:** a search summary of [a page on The Inland Printer](https://circuitousroot.com/artifice/letters/press/history-of-printing/geography/chicago/inland-printer/index.html) says Henry Ives Cobb designed a "Patten building", permitted in 1902, at 120-130 Sherman St, now 624-632 S Financial Pl. That may or may not be this building. The page couldn't be opened.
- **Photos wanted:** 725-729 S Wells from the street; the Swigart from the street; both from the alley and the south; the Patten's Harrison St entrance, Financial Pl ground floor, alley side and two-story part.

## Sources

| File | Source | Author / publisher | License | Date | Shows; used for |
|---|---|---|---|---|---|
| `private/pack/ortho.jpg` | [CookOrtho2025](https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer) | Cook County GIS | Public data | 2025 | Roof units, penthouses, decks, colors |
| `private/pack/ndsm.npy` and point samples | [IL_Cook DSM and DTM 2022](https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_DTM_2022/ImageServer) | Illinois State Geological Survey, Cook County | Public data | Flown spring 2022 | Walls, roof and unit heights, sidewalk elevation |
| `refs/financial-pl-side-2004.jpg` | ["20041009 25 northeast from La Salle and Polk Sts."](https://www.flickr.com/photos/davidwilson1949/8596978634/) (it looks north-west) | David Wilson | CC BY 2.0 | 2004-10-09 | The Patten's south and Financial Pl walls, the Regal's alley side |
| `refs/from-willis-tower-2013-3.jpg` | ["Looking South from Willis Tower Skydeck, Chicago, Illinois"](https://www.flickr.com/photos/kenlund/9179371147/) | Ken Lund | CC BY-SA 2.0 | 2013-06-27 | All four from the north: Harrison St bays, north walls, roofs |
| `refs/from-willis-tower-2013-1.jpg` | [Same title](https://www.flickr.com/photos/kenlund/9179370645/) | Ken Lund | CC BY-SA 2.0 | 2013-06-27 | The same, from a slightly different angle |
| `private/steven/regal-wells-st-2023-09.jpg` | ["Open sidewalk hatch on Wells St"](https://www.flickr.com/photos/jamesbondsv/53169145940/) | Steven Vance | Own photo (CC BY-NC-SA on Flickr) | 2023-09-05 | The Regal's front, banners, canopy; the Swigart beyond |
| `private/steven/vetro-in-snow-2009-12.jpg` | ["Vetro in snow"](https://www.flickr.com/photos/jamesbondsv/4434060649/) | Steven Vance | Own photo (CC BY-NC-SA on Flickr) | 2009-12-09 | The Regal's upper floors, wing and north wall |
| `private/steven/vetro-2010-01.jpg` | ["Vetro"](https://www.flickr.com/photos/jamesbondsv/4360385979/) | Steven Vance | Own photo (CC BY-NC-SA on Flickr) | 2010-01-11 | A strip of the Patten: brick, cream windows, two string courses |
| (read only) | [Building Footprints](https://data.cityofchicago.org/d/syp8-uezg) | City of Chicago | Public data | Read 2027-01-01 | Stories, years built |
| (read only) | [Building Permits](https://data.cityofchicago.org/Buildings/Building-Permits/ydr8-5enu) for the four addresses | City of Chicago | Public data | 2006-2026, read 2027-01-01 | Stories, limestone on the Swigart's north and east walls, rooftop cooling, masonry repairs |
| (read only) | [Business Licenses](https://data.cityofchicago.org/d/r5kz-chrr) for the four addresses | City of Chicago | Public data | Read 2027-01-01 | Which tenants are current (no signs drawn from it) |
| `private/pack/osm.json` | OpenStreetMap ways [148788183](https://www.openstreetmap.org/way/148788183), [148788180](https://www.openstreetmap.org/way/148788180), [148788177](https://www.openstreetmap.org/way/148788177), [148788289](https://www.openstreetmap.org/way/148788289) | OpenStreetMap contributors | ODbL | Read 2027-01-01 | Names, levels, footprints to replace |
| (not used) | `river-city/refs/wells-2004-looking-north.jpg` | David Wilson | CC BY 2.0 | 2004-10-09 | Shows Paper Place, 801 S Wells, not 725-729 |
| (facts only, from search results) | Listings for 161 W Harrison St and 651 S Wells St | Their publishers | Facts only, no image opened | Searched 2027-01-01 | The Regal's 1920 date, not confirmed |

Open sources only: yes
