- **Hub32 and Kedzie (Green Line) v2**, 2026-12-08, droplet, tier L: `model-library/hub32-kedzie/hub32-kedzie.js` (same exports, centre and
  LiDAR heights as v1). Now 65,396 triangles and 37 materials (v1: 3,324 and 17). The L has bents every 50 ft: H columns,
  knee braces, plate cross girders, plate girders with stiffeners and X bracing, ties, rails, a third rail on insulators,
  a walkway, all instanced. The station is drawn from six Commons photos: white canopy columns, a butterfly deck, mesh
  railings, signs, windbreaks, and a coloured-glass house under a white tube-truss vault. Hub32 has recessed windows,
  wood surrounds, its west side drawn from the west elevation, and the glazed stair from the rendering.
  The Commons photo `Kedzie_CTA_060212` shows the Brown Line's Kedzie, not this station. The platforms' inner edges are
  1.5 m from the track centres (the LiDAR's platform centres can't be right). GLB: model-library/hub32-kedzie/stills/hub32-kedzie-v2.glb.
- Hub32 (v1 entry): proposed, 5 stories, 51 units (rezoned Nov 2025), from the revised rendering and site plan. LiDAR: ties
  6.1 m, platforms 7.4 m, canopies 10.7 m, roof over Kedzie 12.5 m, lifts 15.6 m; the line runs 4.43° south of east.
- v3 (same day, on the Mac, Steven: the roof "is not arched that much and it doesn't cover the center - the center is open"; "the support structure is too low to the road ... trucks would hit it"): the station house's arch has 0.4 m of rise and its roof covers only the platforms, the trusses open over the tracks; the cross girders are framed flush with the track girders (bottoms about 4.7 m over Lake St, 4.5 m over Kedzie Ave, was 3.8 and 3.0), and the span girders over Kedzie are 1.4 m deep (was 1.9). Clearances assumed, not measured. Stills: model-library/hub32-kedzie/stills/v3-*.

# hub32-kedzie: sources

| File | URL | Author / publisher | License | Date | Shows | Taken from it |
|---|---|---|---|---|---|---|
| private/Hub32-01.jpg | https://chicagoyimby.com/wp-content/uploads/2025/11/Hub32-01-777x367.jpg | Brooks + Scarpa and Studio Dwell, via Chicago YIMBY | news use (private) | 2025-11 | Revised rendering from Kedzie Ave | Massing: white-brick base and Maypole block, dark metal upper floors, tower, wood shutters, glazed ground floor |
| private/Hub32-02.jpg | https://chicagoyimby.com/wp-content/uploads/2025/11/Hub32-02-1024x555.jpg | same | private | 2025-11 | Site / ground-floor plan | Lot: 195 ft on Kedzie, 129.4 ft deep at Maypole, 83.4 ft by Lake; garage off Lake St; CTA stair on Kedzie's west sidewalk |
| private/Hub32-03.jpg | https://chicagoyimby.com/wp-content/uploads/2025/11/Hub32-03-1024x764.jpg | same | private | 2025-11 | West and east elevations | Five stories, four-story white block at the south end, tower |
| private/Hub32-04.jpg | https://chicagoyimby.com/wp-content/uploads/2025/11/Hub32-04-1024x704.jpg | same | private | 2025-11 | 4th-floor plan | Upper-floor extent |
| commons/commons-20031211-39-cta-green-line-l---kedzie-ave---6723431519.jpg | https://commons.wikimedia.org/wiki/File:20031211_39_CTA_Green_Line_L_@_Kedzie_Ave._(6723431519).jpg | David Wilson | CC BY 2.0 | 2003-12-11 | Night, from a train's window: the lit platform and canopy lights | v2: strip lights under the canopies, a lit lamp material (little else readable) |
| commons/commons-20111014-06-cta-green-line-l---kedzie--6294276285.jpg | https://commons.wikimedia.org/wiki/File:20111014_06_CTA_Green_Line_L_@_Kedzie_(6294276285).jpg | David Wilson | CC BY 2.0 | 2011-10-14 | East from the platform's end: open deck, walkway, galvanised pipe railing, open ties, blue platform edge, canopy fascia and hanging signs | v2: the walkway with its pipe railing outside the station, open ties, the blue edge strip, the canopy's deep grey fascia |
| commons/commons-20111014-07-cta-green-line-l---kedzie.jpg | https://commons.wikimedia.org/wiki/File:20111014_07_CTA_Green_Line_L_@_Kedzie.jpg | David Wilson | CC BY 2.0 | 2011-10-14 | Same view with a train: the railing, rails and third rail | v2: running rails and third rail on the deck, the railing's height (about 1.1 m) |
| commons/commons-kedzie-cta-060212.jpg | https://commons.wikimedia.org/wiki/File:Kedzie_CTA_060212.jpg | Tammy Green | CC BY-SA 2.0 | 2006-02-12 | Kedzie on the BROWN Line (Ravenswood) before its rebuild: not this station | Nothing (wrong station) |
| commons/commons-kedzie-green-line.jpg | https://commons.wikimedia.org/wiki/File:Kedzie_Green_Line.jpg | Zol87 | CC BY-SA 2.0 | 2008-11-19 | Across the tracks: canopy columns, transverse beams, strip lights, dark-green mesh railing, black/green "Kedzie 3200W 200N" sign, bin, payphone | v2: the canopy's columns, beams, soffit and lights, the railings with mesh panels, the name signs, the bins |
| commons/commons-kedzie-station-green-line.jpg | https://commons.wikimedia.org/wiki/File:Kedzie_Station_Green_Line.jpg | Kidfly182 | CC BY 4.0 | 2026-02-17 | Platform: square white columns, the green railing and mesh, the name sign, a bench, a train-tracker sign | v2: square white canopy columns, sign design and colours, bench |
| commons/commons-outbound-platform-at-kedzie--green---looking-east.jpg | https://commons.wikimedia.org/wiki/File:Outbound_platform_at_Kedzie_(Green),_looking_east.jpg | Jacob G. | CC BY-SA 2.0 | 2021-09-06 | Outbound platform east: the station house's red/yellow/green/blue glass, the white tubular truss roof, canopies beyond, blue edge | v2: the station house rebuilt as a vault on white tube trusses with coloured glass walls; canopies' cantilevered beams; the far platform's railings |
| lidar-grid.png / .json, lidar-*.csv | ISGS IL_Cook_DSM_2022 and IL_Cook_DTM_2022 ImageServers | Illinois State Geological Survey / Cook County | public | 2022 flight | Heights above ground, 1 m grid, 448 x 267 m | Every measured height and the line's axis (see the module's header) |

Text sources (facts only): Chicago YIMBY, 2025-11 "Revised Plans Approved For Hub 32" and 2026-02 "Partial Funding For Hub 32";
City of Chicago East Garfield Park Lake and Kedzie RFQ page and the 2023-03-27 Mayor's press release; Block Club Chicago 2023-03-29; Urbanize Chicago.

Not used: OpenStreetMap (unreachable from the droplet: overpass-api.de bans this IP; `sudo overspan` denied); Cook County
ArcGIS imagery and Nearmap (not tried, out of time); Google Maps in any form (never).

v2 (2026-12-08): the four Chicago YIMBY images were already in private/ on the droplet (they were not lost; they are
gitignored, so they don't come back to the Mac), so nothing was fetched again. In v2, Hub32-01 also gave the colour of
the metal (warm grey-brown), the terrace planting, the glass balconies and the glazed stair enclosure on Kedzie;
Hub32-03 gave the west side (windows with wood surrounds on the metal, punched windows on the brick) and the tower's
height. The Cook County ArcGIS imagery, the Cook County LiDAR beyond v1's measurements, and Nearmap were allowed for this
task but not used: there was no time left, and Nearmap was not tried. Tools: count.mjs (Node counts),
export-glb-v2.mjs (GLB), and tools/model-views-linux.mjs for the stills.
