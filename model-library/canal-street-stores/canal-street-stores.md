# Canal St stores

Made: 2027-01-01. Last changed: 2027-01-01.

Six small buildings at Canal St and Roosevelt Rd, Chicago, with their lots, as they stood in 2025: White Palace Grill (1159 S Canal St, a 24-hour diner opened in 1939), Bank of America (430 W Roosevelt Rd, permitted in 2006), BMO (522 W Roosevelt Rd), Midas (510 W Roosevelt Rd), an L of stores (500 W Roosevelt Rd) and Staples with Chase (1130 S Canal St).

## Elevation

`y = 0` is Canal St's sidewalk at White Palace Grill, 181.35 m NAVD88. **On a flat map at 180.8 m, lift it 0.55 m**, and pass `floor: -0.5` so the western lots don't sink under the map.

| Place | NAVD88 (m) | y (m) |
|---|---|---|
| Canal St sidewalk, both sides | 181.2-181.5 | -0.1 to +0.1 |
| Clinton St sidewalk | 180.5-180.6 | -0.8 |
| BMO's and Midas's lots | 180.3-180.6 | -1.0 to -0.75 |
| Staples' dock, lowest | 179.9 | -1.4 |
| Roosevelt Rd sidewalk at Bank of America, west to east | 181.8-183.0 | +0.5 to +1.6 |
| Bank of America's floor, level with the parking deck | 184.4 | +3.05 |

## Notes

- **Measured** (2022 LiDAR, 2025 aerial): outlines, roof and parapet heights, White Palace's round corner bay and rounded corner, the bank's roof, BMO's fin and canopy, Staples' raised front, awnings, roof units, lots, stalls, islands, trees, pole sign. About 0.2 m in height, 0.5 m in plan. OpenStreetMap's outlines stand 1-1.5 m too far north, so they were moved.
- **The only usable photo is of White Palace Grill's corner, from 2006.** Every other wall is assumed except as below.

| Building | Wall by wall |
|---|---|
| White Palace Grill | The corner of Canal St and Roosevelt Rd follows a photo of 2006-11-13: brick to the sills, stone sill, silver windows, brown band, corner door, the curved sign, and the Coca-Cola and "Breakfast Lunch Dinners" panels. Whether the signs have changed since isn't checked. The drum the curved sign stands on is the circle the 2022 LiDAR and 2025 aerial show. The same brick and windows are carried round the other walls, and the plain white panels, red line, doors and the canopy away from the corner are assumed. Yellow awning seen in the aerial, its shape assumed |
| Bank of America | Stone, windows and doors assumed on all four walls. The entrance is put under the canopy the aerial shows on the slanted wall. Signs on the south, northeast, north and west walls: permits |
| BMO | Brick, windows, doors and blue bands assumed. Signs on Clinton St (two), Roosevelt Rd and the east side (two), with their sizes: permits. Heights assumed |
| Midas | All assumed, service doors on the east included |
| 500 W Roosevelt Rd | Brick, storefronts and doors assumed. Awnings: aerial. Signs: permits, for the west wing's east wall, the south end, the north wing's south, Canal St and north walls |
| 1130 S Canal St | The front's shape is measured; its block, windows, doors and entrance canopy are assumed. South, west and north walls: plain, assumed |

- **Signs left out**, because no source says what is on which wall: Midas's, Staples', Chase's, and Wings Over Canal's. The pole sign's faces are blank.
- **Staples is still there:** its City license runs to 2027-09-15. Chase has the north end of the front (OpenStreetMap, checked 2024-09-17).
- **500 W Roosevelt Rd's tenants** (City licenses): Mattress Firm, Dunkin' and Baskin-Robbins, and Wings Over Canal, where OpenStreetMap still has Wingstop.
- **Assumed small things:** hedges, tree species, lamps, dumpsters, fences, cars, wear.
- `parking: false` takes off cars, stall lines and arrows.
- **Neighbors:** `the-maxwell` draws the alley north of Staples and the canopy over it; this model's paving starts at the alley's south edge. `southgate-market` draws the parking deck, the garden north of White Palace's yard and their walls; its 0.4 m edge wall runs in front of Bank of America's doors. `scripts/corner-scene.js` puts the three together.
- Left out: the public streets and sidewalks.

## Sources

| File | Source | Author / publisher | License | Date | Shows; used for |
|---|---|---|---|---|---|
| `private/pack/ortho.jpg` | Cook County 2025 orthophoto | Cook County GIS | Public data | 2025 | Plan, roofs, awnings, lots, trees |
| `private/pack/ndsm.npy`, and read only | [IL_Cook DSM and DTM 2022](https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_DTM_2022/ImageServer) | Illinois State Geological Survey, Cook County | Public data | Flown spring 2022 | All heights, outline positions |
| `private/pack/osm.json` | [OpenStreetMap](https://www.openstreetmap.org/way/210541840), ways 210541840, 210542660, 148902978, 155559105, 155559117, 155559115 | OpenStreetMap contributors | ODbL | Read 2027-01-01 | Outlines (moved), tenants |
| (read only) | [Building permits](https://data.cityofchicago.org/Buildings/Building-Permits/ydr8-5enu) for the six addresses | City of Chicago | Public data | 2006-2023, read 2027-01-01 | Signs by wall, BMO's sign sizes, trash enclosure, the bank's construction |
| (read only) | [Business licenses](https://data.cityofchicago.org/Community-Economic-Development/Business-Licenses/r5kz-chrr) | City of Chicago | Public data | Read 2027-01-01 | Tenants today |
| (facts only, from a search summary; the page itself wasn't opened, and which of its articles says it isn't certain) | Family Destinations Guide, likely [this article](https://familydestinationsguide.com/hidden-good-illinois-diner/) | Family Destinations Guide | Facts only, no image used | Searched 2027-01-01 | "Red and white exterior" |
| (not used) | [Flickr 88089356](https://www.flickr.com/photos/kim_scarborough/88089356/) | Kim Scarborough | CC BY-SA 2.0 | 2005-08-14 | By its title, a person inside the diner; not opened |
| `refs/senor-codo-296432326-white-palace-2006.jpg` | [Flickr 296432326](https://www.flickr.com/photos/senor_codo/296432326/) | Señor Codo | CC BY-SA 2.0 | 2006-11-13 | White Palace's corner: brick, windows, door, signs |
| (not used) | [Flickr 241375171](https://www.flickr.com/photos/senor_codo/241375171/) | Señor Codo | CC BY-SA 2.0 | Posted 2006, looks older | The corner before it was rebuilt in brick |
| (not used) | [Flickr 5190501652](https://www.flickr.com/photos/buba69/5190501652/) | buba69 | CC BY 2.0 | 2010-11-07 | The diner's interior |

Open sources only: yes
