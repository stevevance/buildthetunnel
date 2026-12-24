# Chicago and North Western Railway Power House

211 N Clinton St, at Lake St and Milwaukee Ave, Chicago. Built 1909-11 (the terminal opened June 4, 1911) by Frost & Granger, engineers
E.C. and R.M. Shankland, to make steam heat and electricity for the North Western terminal. On the National Register since
December 10, 2004; a Chicago Landmark since January 11, 2006. Structured Development restored it in the mid-2000s and added two floors
inside; it holds offices and retail. Today's tenants were not checked.

Module: `cnw-power-house.js`. Replaces OpenStreetMap ways 210270117 (building) and 685620396 (smokestack part).

## Measured

- Outline, smokestack position, roof equipment, floodlights and planting beds: Cook County's 2025 orthophoto, about +-0.3 m. The building
  stands about 1.5 m east and 2 m south of OpenStreetMap's outline; the model follows the orthophoto.
- Published in the landmark report: parapet 54 ft (16.46 m) on Clinton; smokestack 225 ft (68.6 m; the report also says 227 ft); openings
  27 x 14 ft; 234 ft along Clinton, 215 ft along the tracks, 40 ft on Lake, 60 ft on Milwaukee. The orthophoto's walls run longer
  (about 75 m on Clinton with the cut corner), and the model keeps the orthophoto's.
- Scaled or solved, +-0.3-0.4 m: arch spacing 7.2 m, sills 2.1 m, crowns 10.4 m, cornice 13.2-13.95 m, smokestack 5.6 m wide at the
  roof and 4.7 m under its collar.

**No LiDAR.** The State's height service timed out twice on 2026-12-24, so no height here was checked against it. The report's 41 ft over
the tracks and 54 ft over Clinton imply tracks 4 m up; the ogilvie-embankment model's LiDAR has them at 5.4-5.5 m, so the
parapet could be up to about 1.5 m higher than drawn.

## Assumed

Roof 1.5 m under the parapet; heights of roof equipment; the center door; the number of half windows on the track side (four; three
show in an old photo); medallions at the south end of Clinton; the notch's south face; window grids' exact counts; tree sizes; grime; gravel
verge between the wall and the embankment model. Left out: signs, banners, the monogram, tracks, the 'L'.

## Neighbors

The ogilvie-embankment model's top (5.5 m) runs up to 1.5 m inside this building's east wall, out of sight. ogilvie-500-west-madison's bounding
box overlaps this one because its tracks pass along the east side; its building footprints stop south of Lake St.

## Sources

| File | What | Author, license, date | Used for |
|---|---|---|---|
| `refs/cnw-powerhouse.jpg` | [CNW Powerhouse](https://commons.wikimedia.org/wiki/File:CNW_Powerhouse.JPG) | Smallbones, public domain, 2010-02-03 | Clinton front, colors, heights |
| `refs/chicago-and-north-western-railway-power-house.jpg` | [Smokestack at night](https://commons.wikimedia.org/wiki/File:Chicago_and_North_Western_Railway_Power_House.jpg) | Seth Anderson, CC BY-SA 2.0, 2011-01-07 | Hoops, collar, floodlights |
| `refs/clinton-2012.jpg` | [Clinton St at Lake St](https://commons.wikimedia.org/wiki/File:20120411_02_Clinton_St._@_Lake_St._(8035876949).jpg) | David Wilson, CC BY 2.0, 2012-04-11 | Daylight colors, hoop spacing |
| `refs/track-side-2012.jpg` | [Metra at Ogilvie](https://commons.wikimedia.org/wiki/File:20120605_16_Metra_@_Ogilvie_Center_(8372512075).jpg) | David Wilson, CC BY 2.0, 2012-06-05 | North part of the track side |
| `refs/track-side-2016.jpg` | [Metra, Ogilvie](https://commons.wikimedia.org/wiki/File:20160728_07_Metra,_Ogilvie_Center_(33179187044).jpg) | David Wilson, CC BY 2.0, 2016-07-28 | Barred half window |
| `refs/milwaukee-side-2024.jpg` | [Loop from Fulton St](https://commons.wikimedia.org/wiki/File:Chicago_Loop_from_Fulton_Street,_Chicago,_IL.jpg) | w_lemay, CC BY-SA 2.0, 2024-06-22 | Walled-up arch, medallion |
| `private/report/report.pdf` | [Landmark Designation Report](https://archive.org/details/CityOfChicagoLandmarkDesignationReports) | City of Chicago, October 2005 | History, dimensions, 1909 elevation and plan |
| `private/ortho-2025.jpg` | CookOrtho2025 image service (`refs/ortho-grid.py` fetches it) | Cook County, 2025 | Outline, roof, beds |
| `private/pack-lidar/osm.json` | OpenStreetMap | OpenStreetMap contributors, ODbL | Building ways |

Landmark and Register dates, and the reuse: search summaries of Wikipedia, Structured Development's site and Crain's (2007), not read in full.
Images in `refs/` were scaled to 1600 px at most.
