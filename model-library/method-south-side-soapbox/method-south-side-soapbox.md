# Method South Side Soapbox, 720 E. 111th St. (`method-south-side-soapbox`)

Made: 2027-01-01. Last changed: 2027-01-01.

For Chicago Cityscape's Real-Time Development Map (`js/models/method-south-side-soapbox.js` there). Standalone: not in the film.

Open sources only: yes

`groundElevationNAVD88_m`: 180.8 (at the walls; the truck docks dip 1.1 m lower).

## Notes

- **No street photo under an open license was found**, and the architects' and contractor's sites could not be opened. The county's 2015
  and 2020 aerials lean enough to show the south wall.
- **The shades' colours.** The upper row follows 2020 and 2025, which agree; 2015's picture reads some bays one hue off (yellow as green,
  blue as purple). The lower row shows clearly only in 2015, so its colours are less sure. The LiDAR gives both rows' heights and depth.
- **The turbine** is reported as 230 ft tall. The LiDAR's hub (44 m) and the blades' length in the 2016 aerial (21.7 m) give 216 ft. In the
  spring 2024 aerial its head and a blade are on the ground beside the mast; by 2025 it is whole again. It is drawn facing as in 2025.
- **The solar "trees"** are reported to turn with the sun; they stood at the same tilt, facing along the building's axis, in the LiDAR, and are drawn so.
- **The checker's "past its bbox" warning is not real**: it boxes each part before turning it 21.8 degrees. Measured corner by corner the
  model is 245.8 x 278.1 m and inside its bbox.

The module's header comment:

```
Method's soap factory, the "South Side Soapbox", 720 E. 111th St., Chicago (William McDonough + Partners with Heitman
Architects, 2015), and Gotham Greens' greenhouse on its roof. An existing building, as it stands. Made for Chicago Cityscape's Real-Time
Development Map; standalone, not in the film.

Drawn: the factory, its roof, skylights and air handlers; the nine-ridged greenhouse and its white headhouse; the two rows of
coloured shades on the south; the planted entrance roof and the roof deck; the tank yard; the wind turbine; the three solar
canopies; and (option `landscape`) the patio, walks and prairie.

NOT DRAWN: signs; the parking lots and drives (the solar canopies stand in one); parked trailers; the docks' sunken ramps (the map's
ground is flat, so their doors start at the ground); the guardhouse permitted in November 2026 (not in the 2025 aerial).

Coordinates: local metres, x east, y up, z south, about METHOD_SOUTH_SIDE_SOAPBOX_CENTRE; correct for any origin. y = 0 is the
ground at the walls, 180.8 m NAVD88. Built in the building's frame, turned 21.8 degrees: x = u cos + w sin, z = -u sin + w cos,
with ROT = -21.8 degrees; u runs along the south wall, w from the north wall to the south.

MEASURED (USGS Cook County LiDAR, flown April-May 2017; refs/lidar-heights.png)
  - Factory: u -48.1 to 43.6, w 0.1 to 153.4. North roof 13.4 m, south terrace 10.9 m, its parapet 12 m.
  - Greenhouse: w 67.5 to 141 (to 153.2 east of u 27.5); valleys 14.9 m, ridges 17.9 m, the edge ones 16.5 to 17.1 m.
  - South shades: 1.1 m deep, upper 8.7 falling to 7.7 m, lower 4.2 to 3.4 m. Planted roof 4.9 m, deck 4.6 m, both to w 158.6.
  - Turbine: hub 44 m, at u -55.4, w -34.9. Solar canopies: 10.7 m square, tilted 16.5 degrees to the south, 4 to 7 m.
  - Roof machines, the stair house (14.8 m), the tanks standing in 2017 (4.9 and 8 m), the round tank on the north-west (13.2 m).
FROM THE AERIALS (Cook County, 2015-2025; those of 2015 and 2020 lean enough to show the south wall): the 25 bays and every
  shade's colour (upper row as in 2020 and 2025, lower row as in 2015), skylights, headhouse, patio, walks, prairie, newer tanks; the blades,
  21.7 m (2016). The turbine's reported 230 ft is a little more than hub and blade give, 216 ft.
ASSUMED: the windows under the shades, their exact sizes; the walls as white panels (one report calls them precast concrete); the plain
  east, west and north walls and how many dock doors; what stands under the planted roof and deck; the newer tanks' heights; the covered walk's height.

Tier M: 17,844 triangles, 20 materials. Options: `landscape` (on).
```

## Sources

| File | What was taken | Author | License | Date |
|------|----------------|--------|---------|------|
| `refs/lidar-heights.png` (ours, from the point cloud) | every wall, roof and height, shades, turbine hub, solar canopies, tanks; [USGS_LPC_IL_4County_Cook_2017_LAS_2019](https://s3-us-west-2.amazonaws.com/usgs-lidar-public/USGS_LPC_IL_4County_Cook_2017_LAS_2019/ept.json) | U.S. Geological Survey | public domain | April-May 2017 |
| not saved: [CookOrtho2015 to CookOrtho2025](https://gis.cookcountyil.gov/imagery/rest/services) | the shades' colours and bays, skylights, headhouse, blades, patio, walks, prairie, newer tanks | Cook County GIS | county public imagery | 2015-2025 |
| not saved: [way 362848600](https://www.openstreetmap.org/way/362848600) | outline, to check the LiDAR | OpenStreetMap contributors | ODbL | January 2027 |

## Views

`node tools/model-views.mjs --model method-south-side-soapbox --check --tier M --devmap` (in the film's folder), plus
`sw=-130,30,225@-45,4,130@42`, `patio=-78,5,170@-62,3,142@55` and `nw=-130,60,-110@-30,15,10@50`.
