# USPS Vehicle Maintenance Facility, 740 S Canal St

Made: 2027-01-01. Last changed: 2027-01-01.

The garage built in 1931-32 for the mail trucks of the Old Main Post Office, by the same architects, Graham, Anderson, Probst & White. The Postal Service still uses it. It fills the south end of the block between Canal, Clinton and Polk Sts, with its yard on the north. Replaces OpenStreetMap way 151571142.

`buildUspsVehicleMaintenance({ THREE, origin })`. Option: `parking: false` leaves out the yard's vehicles.

## Elevation

`y = 0` is the Canal St walk at the middle door, 184.05 m NAVD88. **On a flat map at 180.8 m (the base of `canal-street-viaducts`), lift it 3.25 m.** Nothing then reaches more than a few centimeters below that base. Checked alone, it needs `--ground -3.25`.

| Place | NAVD88 (m) | y (m) |
|---|---|---|
| Canal St walk, north end to Polk St | 183.9 to 184.0 | -0.15 to 0 |
| Clinton St walk | 180.7 to 180.9 | -3.25 |
| Yard, west to east | 180.8 to 181.4 | -3.2 to -2.65 |
| Areaways along Canal St and Polk St | about 181.0 | -3.05 |
| Main roof; its parapet | 198.25; about 199.2 | +14.2; +15.1 |
| Canal St wing's roof, south part; north part | 203.0; 204.15 | +18.95; +20.1 |
| Wing's parapet | 204.8 | +20.75 |

`canal-street-viaducts` puts Canal St's walk at 184.08 m here, so its walk and this model's door slabs meet within 2 cm. It also draws Polk St, both streets' walls, and the railing on Canal St north of z = -10.8. `refs/with-canal-street.js` draws the two together.

## Notes

- **Measured:** the plan (93.6 x 107.8 m, turned 1.8 degrees), roofs, parapets, sawteeth, roof boxes, areaways, yard, vehicles. OpenStreetMap's outline is turned 1.2 degrees and is up to 2.7 m off at the north-east corner, so it wasn't used.
- **Skylights:** sawtooth rows. The glass stands upright on the north side, 2.75 m high, and the blue part seen from above is a metal slope falling south over 5 m. Two small blue-roofed monitors are at the north-west corner and on the wing.
- **Canal St front (photos):** 11 slots 7.15 m apart, the stone belt, two medallions, doors and small windows at the walk. Their places come from fitting the photo's camera to the LiDAR corners, about 0.5 m.
- **The inscription** between the medallions is five words, too blurred to read in the photos. It's drawn as faint cut strokes. "UNITED STATES POST OFFICE GARAGE" would fit the word lengths, but that is a guess and is not written on the model.
- **North wall (photo):** four of its eight bays show, with their windows, belt and floodlights. The other four repeat them. Everything below Canal St's level, such as the roller doors, is assumed.
- **West (Clinton St) and south (Polk St) walls:** no photo found. Their windows repeat the north wall's; the Clinton St roller doors are assumed. The south wall's ten floodlights are measured.
- **Also assumed:** the slit windows in the corner blocks, glazing bars of the sawteeth, door design, louvers, fences, shrubs, exact tree shapes, areaway railings, wear. The black flag in the photo is drawn plain.
- **Floors: not settled.** No source gives a count. The windows suggest a level at Clinton St, tall floors above it, and one more in the Canal St wing.
- **Signs:** none; no source shows any.
- **Trailers:** the row on the south stands at Polk St's curb, in the public street, so it's left out. So are the trucks on Clinton St.
- **Left out:** the parking lot and small building north of the yard (701 S Clinton St in OpenStreetMap, a separate fenced lot), and the lawn at the south-west corner, where `canal-street-viaducts` draws Polk St's walk.
- **For `canal-street-viaducts`:** the 2024 photos show Canal St's railing north of this building as a pierced concrete balustrade, not the steel one it draws.

## Sources

Open sources only: yes

| File | Source | Author / publisher | License | Date | Shows; used for |
|---|---|---|---|---|---|
| `refs/lemay-54933145665-canal-front.jpg` | [Flickr 54933145665](https://www.flickr.com/photos/warrenlemay/54933145665/) | w_lemay (Warren LeMay) | CC BY-SA 4.0 | 2024-06-14 | Canal St front, colors; its caption gives the date built and architects |
| `refs/lemay-54933085499-north-wall.jpg` | [Flickr 54933085499](https://www.flickr.com/photos/warrenlemay/54933085499/) | w_lemay (Warren LeMay) | CC BY-SA 4.0 | 2024-06-14 | North wall, antennas, flags, trees, Canal St front |
| `private/pack/ortho.jpg` | Cook County 2025 orthophoto | Cook County GIS | Public data | 2025 | Roof, skylights, areaways, yard, vehicles |
| `private/pack/ndsm.npy`, and read only | [IL_Cook DSM and DTM 2022](https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_DTM_2022/ImageServer) | Illinois State Geological Survey, Cook County | Public data | Flown spring 2022 | All heights, the plan |
| `private/pack/osm.json` | [OpenStreetMap way 151571142](https://www.openstreetmap.org/way/151571142) | OpenStreetMap contributors | ODbL | Read 2027-01-01 | Name, address, neighbors |
| (read only) | [City of Chicago building permits](https://data.cityofchicago.org/resource/ydr8-5enu.json) | City of Chicago | Public data | 2006-2021 | Rooftop AT&T antennas; a car wash inside |

The built date and architects rest on the Flickr caption alone; no City or Postal Service record was found. The State Fire Marshal's tank records couldn't be reached.
