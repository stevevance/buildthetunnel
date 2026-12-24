# Prentice Women's Hospital

Northwestern Memorial Hospital's women's hospital, 250 E Superior St at Fairbanks Ct, Streeterville, for Chicago Cityscape's
Development Map. Not in a film. Module: `prentice-womens-hospital.js`. It is the 2007 building, not Bertrand Goldberg's demolished one.

| Export | Value |
|---|---|
| `PRENTICE_WOMENS_HOSPITAL_CENTRE` | [-87.620984, 41.896273] |
| `PRENTICE_WOMENS_HOSPITAL_BBOX` | [-87.621392, 41.895827, -87.620406, 41.896738] |
| `buildPrenticeWomensHospital({ THREE, origin, bridges = false })` | a `THREE.Group` |
| `prenticeWomensHospitalSite(origin)` | one ring of [x, z] |
| `prenticeWomensHospitalBuildingFootprints(origin)` | [flat ring] of OSM way 47055762 |

y = 0 is the street at 180.66 m NAVD88. 33,988 triangles, 28 materials, 2 canvas textures (largest 512 px).

## The building

- **Opened:** October 20, 2007 (Wikipedia, read through a search summary); Skyscraper Center and Thornton Tomasetti also say 2007.
- **Architects:** VOA Associates and OWP/P (Thornton Tomasetti, the structural engineer; Metropolis). Skyscraper Center lists VOA alone.
- **Floors:** 17 plus a penthouse and a basement (Thornton Tomasetti, Metropolis); Skyscraper Center and OpenStreetMap say 18, which
  probably counts the penthouse. The model has 17 levels under the main roof, two of them in the lobby's height.
- **Height:** 96.3 m (Skyscraper Center). The LiDAR's highest point, the cooling tower, is 96.8 m; the lanterns are 93-95 m.

## Measured, scaled, assumed

- **Measured:** the outline (OSM); all roof heights (Cook County LiDAR, 2022); what stands on the roofs, the eight bays on Fairbanks Ct,
  curbs and planting beds (Cook County orthophoto, 2025, +-0.7 m); the west lot line, at the west wall (Cook County parcels, 2025).
- **Scaled from photos (+-0.5 m):** floor lines, window rhythm, louvered floors, wall types on the north, west and Fairbanks sides.
- **Assumed:** the south front (no open photo shows it whole; drawn like the north one, on the orthophoto's bay lines); the ground
  floor, doors, drop-off passage and canopy; the west service door; the core's window slots; the bridges' widths; heights of small roof
  units; tree species and planting; grime.
- **Left out:** the hospital's initials high on the west wall (the wall is plain there); the bridges beyond the lot line, unless
  `bridges: true`; the campus tunnels.

## Sources

| File or source | Author, license, date | Used for |
|---|---|---|
| `refs/fairbanks-front-2024.jpg` ([page](https://commons.wikimedia.org/wiki/File:Fairbanks_Court_and_Chicago_Avenue,_Streeterville,_Chicago,_IL.jpg)) | w_lemay, CC BY-SA 2.0, 2024-10-01 | the glass prow, stepped piers, colors |
| `refs/north-aerial-2012.jpg` ([page](https://commons.wikimedia.org/wiki/File:Rooftop_Hospital_Heliport.jpg)) | Rotor Guru, CC BY-SA 4.0, 2012-04-11 | north front, lanterns, roofs, floor lines |
| `refs/north-side-2011-06.jpg` ([page](https://commons.wikimedia.org/wiki/File:LurieChildren%27sHospital2011.jpg)) | Jaysin Trevino, CC BY 2.0, 2011-06-04 | bay rhythm, west walls, core |
| `refs/north-west-2011-03.jpg` ([page](https://commons.wikimedia.org/wiki/File:Lurie-children%27s-tree-hospital.jpg)) | bradhoc, CC BY 2.0, 2011-03-29 | west wall of the north wing, daylight colors |
| `private/pack/` | Cook County orthophoto 2025; ISGS LiDAR 2022; OpenStreetMap contributors, ODbL | outline, heights, roofs, ground |
| Cook County parcels, 2025 | Cook County | the west lot line |
| thorntontomasetti.com, metropolismag.com, skyscrapercenter.com | read for facts only | architects, floors, height, curved front, roof gardens |

Nothing outside MODELING.md's allowed list was used. Stantec's project page has photos that need permission; they weren't used.
