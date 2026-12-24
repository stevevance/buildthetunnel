# Roosevelt Collection: notes

150 W Roosevelt Rd, for the film's aerial over Roosevelt Rd (about 134-150 s). v2, 2026-12-23: walls, roofs and avenue rebuilt from photos and
the 2025 aerial; what each detail rests on is in `refs/DETAILS-2026-12-23.md`, and measured and assumed dimensions are in the module's header.

- y = 0 is 180.66 m NAVD88. The site outline (`BASE`) and the 28 city boxes it clears are unchanged.
- v1's terracotta and buff precast came from 2008 renderings; the 2017 and 2026 photos show gray corrugated metal instead.
- The upper boxes moved west and shrank, the cinema's south edge moved to z = -74, and the north block's south-east edge now slants.
- Not modeled: the enclosed bridge over 11th St to the garage north of the site (it's outside the outline).
- Assumed: tree, planter, lamp, car, vent and patio positions, awnings, fins' exact places, the light masts' shape, aging.

# Roosevelt Collection: sources

Everything here is from the allowed list in MODELING.md. Nothing from Google Maps, YoChicago, Mapillary or Nearmap.

| File | Source / URL | Author or publisher | License | Date | Shows | Model took |
|---|---|---|---|---|---|---|
| `osm.json` | OpenStreetMap via Overpass (`cli/overpass.php`), bbox 41.8668,-87.6352,41.8712,-87.6298 | OpenStreetMap contributors | ODbL | 2026-12-04 | buildings, gardens, Delano Court, streets | every footprint (ways 185528583, 1483956902, 401086004, 401086007; relation 20270753), the drive loop, gardens, playground |
| `osm-and-city-boxes.png` | own plot (`generator/survey.mjs`) of OSM and `assets/city-wide.js` | this model | CC0 | 2026-12-04 | which city boxes stand on the site | the boxes to remove (1082, 10351, 10700, 7979, 7980, 10352-10374) |
| `lidar-grid.txt`, `lidar-grid.csv` | ISGS Cook County 2022 LiDAR, DSM and DTM image services (`Elevation/IL_Cook_DSM_2022`, `IL_Cook_DTM_2022`), 6 m grid (`generator/lidar_grid.py`) | Illinois State Geological Survey | public | spring 2022 | heights above 180.66 m NAVD88 | deck 8.4 m, north block 25, cinema 28, outer shops 20, lofts 40, taller sections 45.5 |
| `commons-chicago-20080406-19-artists-rendering-...jpg` | https://commons.wikimedia.org/wiki/File:Chicago_20080406_19_Artists_Rendering_of_Roosevelt_Collection_development_(31167605381).jpg | David Wilson | CC BY 2.0 | 2008-04-06 | rendering, north from Roosevelt Rd over the drop-off loop | brick lofts, storefronts, trees along the loop |
| `commons-chicago-20080406-21-artists-rendering-...jpg` | https://commons.wikimedia.org/wiki/File:Chicago_20080406_21_Artists_Rendering_of_Roosevelt_Collection_Development_(31282599215).jpg | David Wilson | CC BY 2.0 | 2008-04-06 | rendering, the lawn and the red north end | terracotta-red north block with vertical slots |
| `commons-chicago-20080406-20-roosevelt-collection-development-3.jpg` | https://commons.wikimedia.org/wiki/File:Chicago_20080406_20_Roosevelt_Collection_Development_(31138091232).jpg | David Wilson | CC BY 2.0 | 2008-04-06 | construction: the concrete frame, the deck on columns | parking podium under the deck |
| `flickr-32413459570-roosevelt-collection-1.jpg` | https://www.flickr.com/photos/26329029@N06/32413459570/ | artistmac | CC BY-SA 2.0 | 2017-02-05 | the avenue, north | east lofts' brick, balconies and shop piers; white-framed glass bay; banners; cinema end's colors |
| `flickr-32753457516-roosevelt-collection-2.jpg` | https://www.flickr.com/photos/26329029@N06/32753457516/ | artistmac | CC BY-SA 2.0 | 2017-02-05 | from Roosevelt Rd | west lofts' bays, seven floors, canopies, glass ends, limestone shop base, upper box |
| `flickr-32640527632-rock-island-tracks.jpg` | https://www.flickr.com/photos/26329029@N06/32640527632/ | artistmac | CC BY-SA 2.0 | 2017-02-05 | the track side | corrugated metal, louver strips, concrete podium |
| `commons-chicago-illinois-2026-205.jpg` | https://commons.wikimedia.org/wiki/File:Chicago,_Illinois_(2026)_-_205.jpg | Another Believer | CC BY-SA 4.0 | 2026-09-25 | the Wells St side (right edge) | gray panels, white band, fins, podium bays |
| `../private/pack/ortho.jpg` | Cook County orthophoto, 2025 | Cook County | public | 2025 | the whole site from above | every roof, the avenue's layout |

Earlier (v1) failure, since solved by the site pack: Cook County orthophotos (`CookOrtho2025` exportImage returned HTTP 500; `CookOrtho2024` timed out). No
roof colours or deck layout from an aerial, so those are assumed.

## Version 2 approved (Steven, 2026-12-23)

Approved from its before-and-after pictures. Ready for the models gallery update.
