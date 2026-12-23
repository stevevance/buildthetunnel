### 955 N. Larrabee (547 W Oak), `larrabee-955` — 2026-12-14 (droplet, Dev Map)

- `model-library/larrabee-955/larrabee-955.js`: the 7-storey, 78-unit CHA mixed-income building at Oak and Larrabee (Brinshore and Michaels;
  architect Pappageorge Haymes Partners), as designed. Standalone; not in the film.
- Bar 57.6 x 21.6 m along Larrabee from the Oak corner (16 x 6 window columns of 3.6 m, from the renderings), roof
  24.1 m (permit), cornice to 25.0 m; one-storey garage wing (assumed 14 x 36 m) behind it on Oak with the 2nd-floor
  terrace. Ground 180.45 m NAVD88 (2022 DTM). The rest of the CHA L stays empty.
- 6,244 triangles, 11 materials; scene-lint clean. Stills, GLB and sidecar in model-library/larrabee-955/stills/.
- v2 (2026-12-23): rebuilt from the rezoning's final site plan and elevations (O2026-0028726, 8/28/26). The seven-storey part
  is an L (58.7 m on Larrabee, 26.5 m deep at Oak, 21.2 m elsewhere), with a three-storey part on Oak and a one-storey podium
  along the whole alley. The garage door is on the alley, not Oak. The sizes above this line are v1's.

# 955 N. Larrabee (547 W Oak) — sources

Model: `model-library/larrabee-955/larrabee-955.js`. Nothing outside MODELING.md's allowed list was used (no Google Maps in any form, no
Nearmap, no Mapillary). No openly licensed photos exist of the building (under construction); none were searched
beyond the news sources below.

| File | URL | Author / publisher | License | Date | What it shows | What the model took |
|---|---|---|---|---|---|---|
| `parcels.json` | (given in the brief) | Cook County Assessor parcels, block 17-04-324 | public record | 2026 | CHA parcels at Oak and Larrabee | The corner of Oak and Larrabee, the Larrabee and Oak lot lines (1.6° turn), the extent the bar and garage wing must fit in |
| `lidar-diag.csv` | ISGS `Elevation/IL_Cook_DTM_2022` and `IL_Cook_DSM_2022` ImageServers, via `cook-county-lidar` | Illinois State Geological Survey | public | 2022 | DTM and DSM on a diagonal across the lot | Ground 180.45 m NAVD88 (180.3-180.6); DSM = DTM, a vacant lot |
| (not saved, see below) | https://chicagoyimby.com/wp-content/uploads/2025/02/Oak-Street-02-scaled.jpg | Pappageorge Haymes Partners, via Chicago YIMBY | all rights reserved | 2025-02 | Larrabee elevation | 16 window columns, the dark bays at columns 3-4 and 13-14, the bands, the top-floor dark panels, the cornice, the glazed ground floor with lobby and canopy at the Oak end |
| (not saved) | https://chicagoyimby.com/wp-content/uploads/2024/05/547-w-oak-01-777x465.png | Pappageorge Haymes Partners, via Chicago YIMBY | all rights reserved | 2024-05 | Aerial from the north-west | The bar along Larrabee, short end on Oak with one dark bay, flat roof |
| (not saved) | https://chicagoyimby.com/wp-content/uploads/2024/05/547-w-oak-02.png | Pappageorge Haymes Partners, via Chicago YIMBY | all rights reserved | 2024-05 | Corner of Oak and Larrabee from street level | Corner treatment, light piers on a dark base, canopy position |
| (not saved) | https://www.pappageorgehaymes.com/wp-content/uploads/212792_N5_medium-e1741015483409.jpg | Pappageorge Haymes Partners | all rights reserved | 2025-03 | Corner view (small) | Confirms the corner and Oak face |
| — | https://chicagoyimby.com/2026/03/construction-permit-issued-for-78-units-at-larrabee-and-oak-streets-in-near-north-side.html | Chicago YIMBY | article (facts only) | 2026-03 | Text | Architect (Pappageorge Haymes Partners), 7 storeys, ground-floor garage, lobby, community room and fitness, the second-storey terrace on top of the garage, precast with light stone and dark metal |
| — | https://www.pappageorgehaymes.com/?p=16684 | Pappageorge Haymes | article (facts only) | 2025 | Text | 78 units, 39 indoor spaces, the second-floor outdoor patio |
| — | https://api.chicityclerkelms.chicago.gov/matter/B202D5C0-98B6-F111-AAAC-001DD80B58E5 | City Clerk eLMS | public | 2026-10 | O2026-0028726, rezoning of 537-547 W Oak and 939-957 N Larrabee (passed 2026-10-14) | Only the address range; its "Final Narrative and Plans" PDF was fetched but could not be opened in this sandbox (see below) |
| — | Building permit 101036007 (from the brief) | City of Chicago | public | 2026-03-18 | Permit | 7 storeys, 79 ft (24.1 m), 78 units, garage with 39 spaces |

Notes:
- The renderings were viewed through WebFetch, which kept them in the session's tool-results cache; this sandbox
  refused copying them into `model-library/larrabee-955/private/` (and refused `curl`), so `private/` was not created. They were
  used only for shape, facade pattern and colours.
- Read for v2: the rezoning's site plan and elevations, City Clerk public record, not copied here (`O2026-0028726 Final Narrative and Plans.pdf`,
  https://occprodstoragev1.blob.core.usgovcloudapi.net/matterattachmentspublic/70fd7b0c-71f5-4102-a58e-1db0f1fea03a.pdf).
  Sizes were scaled off the plan by its lot lines, 198'-6" by 127'-2 1/4".
- Block Club Chicago (2025-02-11) returned HTTP 429; Hoodline could not be fetched; Crain's not tried (paywall).
- OpenStreetMap not queried: `sudo /usr/local/bin/overspan` was refused in this sandbox.

Generator scripts here: `test-build.mjs` (counts, bbox, footprints), `coplanar.mjs` (shared-plane check),
`views.mjs` (tools/model-views.mjs with the droplet's Chrome), `sheet.py` (resize and contact sheet), `export-glb.mjs`.
