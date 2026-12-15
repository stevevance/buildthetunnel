# Model library and models gallery: to do

The models and the public gallery (explore.buildthetunnelchicago.org/models/). The cab-ride films keep their own lists
in `brag-output/<film>/TODO.md`.

| # | What | Status |
|---|------|--------|
| 1 | **Gallery GLB name for Maggie Daley Park.** The GLB went up three times on 2026-12-14/15 under the same name, `maggie-daley-park.glb`, but R2 serves GLBs with `cache-control: immutable` for a year, so anyone who opened the page before keeps an older model. Upload it under a versioned name (`maggie-daley-park-v2.glb`), point `models.json` at it, and rebuild. From now on, every change to a model's GLB gets a new version number. | Open |
| 2 | **Gallery: Maggie Daley Park's arborvitae texture** (model commit 379c5ba). The gallery shows the model as of 19ce47c. Re-render the six stills (cameras in `maggie-daley-park/maggie-daley-park.md` and in the 2026-12-15 gallery commits), export the summer GLB in Chrome (`scripts/export-glb.mjs`, which embeds the texture), upload it under the next versioned name, and update `models.json`, the link-preview card (`node models/og-cards.mjs maggie-daley-park`) and the pages (`node models/build.mjs`). | Waiting (Steven, 2026-12-15: not now) |
| 3 | **Maggie Daley Park's pines** read as stacked flat plates (Himalayan pine) and floating blue saucers (blue Japanese white pine), most visibly in the summer stills. Fuller, drooping branch masses in mid green for the Himalayan pine; thicker, rounder, darker blue-green clumps for the white pine. | Open |
| 4 | **Maggie Daley Park's light masts:** 44 masts, every 8 m, read as a dense row of poles at skater height. 8 m is the longest even step whose diagonal spans all stay over the 6 m ice on the bends. A longer step on the straights would break the even spacing Steven asked for. | Open (needs Steven's call) |
| 5 | **Chicago Cityscape's Development Map** has the new Maggie Daley Park committed but not deployed (Cityscape 654aa7aff), and the models-droplet change (c8f525d7c). Both are unpushed in the Cityscape repo. | Waiting to deploy |
| 6 | **Move the other models into the model library.** Done so far: Maggie Daley Park, the CrossTowner train, the Chicago/Halsted station and viaducts, and `_lib/people.js`. About 88 to go, dependencies first (`rle-kit` before the four RLE stations, `amtrak-cardinal` before `roosevelt-yards`); the import rules are in `README.md`. | Paused (show Steven before the bulk move) |
