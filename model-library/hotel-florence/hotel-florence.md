# Hotel Florence, 11111 S. Forrestville Ave. (`hotel-florence`)

Made: 2027-01-02. Last changed: 2027-01-02.

For Chicago Cityscape's Real-Time Development Map (`js/models/hotel-florence.js` there). Standalone: not in the film.

Open sources only: yes (one reference is Steven's own photo, CC BY-NC-SA)

`groundElevationNAVD88_m`: 179.85 (the lawn; 111th St. is 179.88, the east side 179.5).

## Notes

- **Edge with #42.** Pullman National Historical Park stops at 111th Street's north curb; this model stops at its south curb. The street is
  in neither.
- **As it stands.** A renovation into a hotel was reported in March 2026 to start in March 2027. Check then whether the outside has changed.
- **Colors** are those of 2018 to 2021, when the porch was dark grey-green. Photos of 2006 show it in a brighter green.
- **Left out:** the plastic sheeting over two second-floor windows (2018 and 2019 photos), bins, the slogans on the annex's boards, carved
  ornament and every sign.
- **Assumed:** the annex's east and south walls (drawn like its west), the rear wing's north and east walls, porch post spacing, the
  exact height of each window, tree species.

The module's header comment:

```
Hotel Florence, 11111 S. Forrestville Ave., Pullman, Chicago: Solon S. Beman's red-brick hotel of 1881, its low rear wing and
the 1914 annex, as they stand, closed to the public. Made for Chicago Cityscape's Real-Time Development Map; standalone, not
in the film.

Drawn: the corner tower, the two south pavilions, the middle gable, every dormer and chimney, the slate roofs with their
copper hips and flat deck, the stone bands, the long porch with its arched frieze, railings and three flights of steps, the
fire escapes, the access ramp, the rear wing, the annex with its boarded windows and light court; and (option `landscape`)
the lawns, walks, low stone walls with their gate piers, trees and shrubs up to the curbs.

NOT DRAWN: the plastic sheeting over two second-floor windows and the rubbish bins; the slogans chalked on the annex's boards;
carved ornament; signs; the streets; Arcade Park; the repairs planned for 2027-28.

Coordinates: local metres, x east, y up, z south, about HOTEL_FLORENCE_CENTRE; correct for any origin. y = 0 is 179.85 m
NAVD88, the lawn. Not turned: the walls run within half a degree of north.

MEASURED (USGS Cook County LiDAR, flown April-May 2017)
  - Hotel: main eaves 12.7, flat deck 17.4, pavilion and tower eaves 10.2, pavilion ridges 16.2, tower 17.4, middle gable 19.4;
    chimneys 17.1-18.1 and 20.4 m. Porch roof 5.7 m.
  - Rear wing: eaves 5.9, west part's ridge 10.7, east part's deck 10.8, chimneys 15.2 and 14.5 m. Link 5.7 m.
  - Annex: x 20.7 to 39.6, z -16.8 to 7.8; parapet 14.6 m falling to 13.8; light court 1.7 by 12.7 m.
FROM THE AERIAL (Cook County, 2025): roof lines, dormers, deck, walks, ramp, yard and where trees are.
FROM PHOTOS (Flickr, openly licensed: Eden, Janine and Jim; Paul Sableman; Matthew Dillon; Richie Diesterheft; Mike; David Wilson;
  Sheila Scarborough, and one of Steven Vance's): windows, gables, porch, chimneys, colours, the annex's north and west sides.
ASSUMED: the annex's east and south walls, like its west; the rear wing's north and east walls; the exact height of each window;
  the porch's post spacing; the fire escapes' exact shape; tree species.

Tier M: 18,794 triangles, 30 materials. Options: `landscape` (on).
```

## Sources

| File | What was taken | Author | License | Date |
|------|----------------|--------|---------|------|
| `refs/lidar-heights.png` (ours, from the point cloud) | every wall, roof, chimney and height; [USGS_LPC_IL_4County_Cook_2017_LAS_2019](https://s3-us-west-2.amazonaws.com/usgs-lidar-public/USGS_LPC_IL_4County_Cook_2017_LAS_2019/ept.json) | U.S. Geological Survey | public domain | April-May 2017 |
| not saved: [CookOrtho2025](https://gis.cookcountyil.gov/imagery/rest/services) | roof lines, deck, dormers, walks, ramp, garden walls, trees | Cook County GIS | county public imagery | 2025 |
| not saved: [way 210693152](https://www.openstreetmap.org/way/210693152) | outline, to check the LiDAR | OpenStreetMap contributors | ODbL | January 2027 |
| not saved: [Flickr photo 48289247267](https://www.flickr.com/photos/edenpictures/48289247267/) | windows, gables, porch, chimneys or annex walls | Eden, Janine and Jim | CC BY 2.0 | |
| not saved: [Flickr photo 48289142756](https://www.flickr.com/photos/edenpictures/48289142756/) | windows, gables, porch, chimneys or annex walls | Eden, Janine and Jim | CC BY 2.0 | |
| not saved: [Flickr photo 30826163958](https://www.flickr.com/photos/pasa/30826163958/) | windows, gables, porch, chimneys or annex walls | Paul Sableman | CC BY 2.0 | |
| not saved: [Flickr photo 29750200717](https://www.flickr.com/photos/pasa/29750200717/) | windows, gables, porch, chimneys or annex walls | Paul Sableman | CC BY 2.0 | |
| not saved: [Flickr photo 44638692872](https://www.flickr.com/photos/pasa/44638692872/) | windows, gables, porch, chimneys or annex walls | Paul Sableman | CC BY 2.0 | |
| not saved: [Flickr photo 50232943971](https://www.flickr.com/photos/ruggybear/50232943971/) | windows, gables, porch, chimneys or annex walls | Matthew Dillon | CC BY 2.0 | |
| not saved: [Flickr photo 50238669986](https://www.flickr.com/photos/ruggybear/50238669986/) | windows, gables, porch, chimneys or annex walls | Matthew Dillon | CC BY 2.0 | |
| not saved: [Flickr photo 51868660201](https://www.flickr.com/photos/davidwilson1949/51868660201/) | windows, gables, porch, chimneys or annex walls | David Wilson | CC BY 2.0 | |
| not saved: [Flickr photo 7276145196](https://www.flickr.com/photos/sheilascarborough/7276145196/) | windows, gables, porch, chimneys or annex walls | Sheila Scarborough | CC BY 2.0 | |
| not saved: [Flickr photo 169407027](https://www.flickr.com/photos/puroticorico/169407027/) | windows, gables, porch, chimneys or annex walls | Richie Diesterheft | CC BY 2.0 | |
| not saved: [Flickr photo 1628688767](https://www.flickr.com/photos/random-mike/1628688767/) | windows, gables, porch, chimneys or annex walls | Mike | CC BY-SA 2.0 | |
| not saved: [Flickr photo 2384706848](https://www.flickr.com/photos/jamesbondsv/2384706848/) | windows, gables, porch, chimneys or annex walls | Steven Vance | CC BY-NC-SA 2.0 | |

## Views

`node tools/model-views.mjs --model hotel-florence --check --tier M --devmap` (in the film's folder), plus
`nw=-45,16,-32@8,7,14@42`, `w=-38,9,24@6,8,22@42`, `s=12,26,74@10,9,32@34`, `se=62,18,72@20,6,22@38` and `ne=70,30,-45@22,6,6@40`.
