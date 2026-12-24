# Solstice on the Park: reference images

Used for `model-library/solstice-on-the-park/solstice-on-the-park.js`. All are from Wikimedia Commons (Category:Solstice on the Park), at 1200 to 1920 px. `private/pack/` holds the site data (not in the public repo).

| File | Source | Author | License | Date | What it shows | What the model took from it |
|------|--------|--------|---------|------|---------------|-----------------------------|
| `tonythetiger-2022-south-west.jpg` | https://commons.wikimedia.org/wiki/File:20221114_Solstice_on_the_Park.jpg | TonyTheTiger | CC BY-SA 4.0 | 2022-11-14 | The south face from Stony Island Ave at 57th Dr, across Jackson Park | The staggered grid of dark bays and pale glass strips in a light frame, 11 rows; the open frame above the roof; the penthouse behind it |
| `lemay-2024-54826297096.jpg` | https://commons.wikimedia.org/wiki/File:Solstice_on_the_Park_Apartments,_56th_Street_and_Cornell_Avenue,_Indian_Village,_Hyde_Park,_Chicago,_IL_(54826297096).jpg | Warren LeMay | CC BY-SA 4.0 | 2024-02-17 | The south face and the east end, close, from the south-east | The bays' glass sloping back to balconies (the corner's sawtooth silhouette), four bays and four strips a row stepping sideways each row, the white frame, the flat pale east end with narrow slot windows, the crown frame's posts and rails |
| `lemay-2024-54826629235.jpg` | https://commons.wikimedia.org/wiki/File:Solstice_on_the_Park_Apartments,_56th_Street_and_Cornell_Avenue,_Indian_Village,_Hyde_Park,_Chicago,_IL_(54826629235).jpg | Warren LeMay | CC BY-SA 4.0 | 2024-02-17 | The whole tower from the Museum of Science and Industry's drive, with Windermere House to its east | The tower's proportions (its height against the 55 by 23 m footprint), 11 rows of bays, the top three three storeys tall |
| `lemay-2024-54826567633.jpg` | https://commons.wikimedia.org/wiki/File:Solstice_on_the_Park_Apartments,_56th_Street_and_Cornell_Avenue,_Indian_Village,_Hyde_Park,_Chicago,_IL_(54826567633).jpg | Warren LeMay | CC BY-SA 4.0 | 2024-02-17 | The south face and east end from the south-east | The end wall's grid, panels and windows row by row; the straight north-east corner; the crown's ends; colors |
| `vance-2018-drone-south.jpg`, `vance-2018-drone-south-crop.jpg` | https://commons.wikimedia.org/wiki/File:Solstice_on_the_Park.webm (the frame at 21 s; the crop is enlarged) | Steven Vance | CC BY 3.0 | 2018-05-27 | The whole south face, from about the crown's height | The heights of the 11 rows, the units' widths, which side each bay sits on |
| `private/vance-2020-flickr-50448301967.jpg` (not in the public repo) | https://www.flickr.com/photos/jamesbondsv/50448301967/ | Steven Vance | CC BY-NC-SA 2.0; used with his permission, for facts only | 2020-10-10 | The west end over a South Shore train, which hides the ground floor and the lowest rows | The west end's grid, panels, windows, colors, cut-back rows and crown openings |

The roof, drive, beds, walks, trees, garage deck and parked cars are from the site pack's Cook County aerial (`private/pack/ortho.jpg`).

Text sources (not images):

- Studio Gang's project page, https://studiogang.com/project/solstice-on-the-park: 26 storeys, 250 units, 272 ft, the glass angled to 72 degrees (summer sun), a green roof.
- CTBUH Skyscraper Center, https://www.skyscrapercenter.com/building/solstice-on-the-park/27135: 87.3 m (286 ft), 26 floors (from a search summary; the page itself was not opened).
- OpenStreetMap ways 484610698, 1417211020, 1050626220 and 1417211021 (footprints and levels), November 2026.
- Cook County 2022 LiDAR (ISGS DSM and DTM image services): the garage 9.8 to 11.3 m, the link 3.9 m; no returns from the tower's roof.

## Notes

**v2, 2026-12-23.** Rebuilt; the details are in `refs/DETAILS-2026-12-23.md`. The first model had the bays leaning out over the
street, 12 equal rows, and the stagger a row out. Now the glass slopes back to balconies inside the footprint; there are three rows of three storeys
and eight of two over one tall ground floor; the end walls are cut back at the corner bays. Same site outline, center, heights and exports.
37,093 triangles, 30 materials.

**v2b, 2026-12-23.** The west end checked against Steven Vance's 2020 photograph. Its cut-back rows were right; its pattern was a row out, so each
row now has the photograph's panels and windows (six windows a floor on cut-back rows, seven on the others). On both ends the grid is warm grey (was
blue-grey), the panels cream and tan, the glass grey-blue, the posts at their measured places, and the corner trim broad and the grid's color.

Assumed: the north face's windows; the ends' ground floor; the ground floor's glass, columns, entrance, canopy and
soffit lights; the penthouse's height; the garage's and link's walls; the equipment in the yards; the low walls by the beds; the
bollards and benches; plant species and sizes; mottling on the panels. The scaffold on the crown in the 2024 photographs is left out as temporary.

Unsure: the drone picture shows about 5.5 to 6 m from the top row's glass to the crown's top. The model has 5.1 m, to keep the published heights.

## Approved (Steven, 2026-12-23)

Version 2 was approved from its before-and-after pictures. Ready for the models gallery update.
