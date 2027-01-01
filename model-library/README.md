# Model library

The source of truth for every 3D model of a place: one folder per model, named by its slug (the id in
`models/data/models.json`, the media worker's `models/<slug>.glb`, and Chicago Cityscape's `js/models/<slug>.js`).
Not deployed: `.github/workflows/pages.yml` doesn't publish this folder. The public gallery is `models/`.

How a model is scoped, built and reported is still the cab-ride film's
`brag-output/2026-11-24-cab-ride-hyde-rogers/MODELING.md` (called FILM below). Two of its rules are easy to miss: a model of a place
that isn't finished can use the renderings but must not be an exact rendition of them, and every source is named exactly, with a link.

## A model's folder

```
<slug>/
  <slug>.js      builder module: build<Name>({ THREE, origin, ...options }), <NAME>_CENTRE, <slug>Site(origin)
  <slug>.md      notes (what was built, assumptions) and sources (every file, URL, license)
  <slug>.glb     exported model, and its <slug>.json sidecar (both gitignored; the gallery's GLB lives on R2)
  refs/          the model's working folder, as it was in the film's refs/<slug>/: open reference images, OSM and
                 LiDAR extracts, and its helper scripts (generators, views, exports)
  parts/         modules and data the builder imports from its own folder (./parts/footprints.js), if any
  stills/        preview stills (gitignored)
  private/       agent-run logs and non-open reference images (gitignored)
```

Maggie Daley Park, the pilot, splits `refs/` into `data/` and `scripts/` instead. The models moved in bulk on
2026-12-15 keep `refs/` as one folder, so each script still finds its files beside it. `kiss-train` and
`ballys-resort` keep their part files (`body.js`, `tower.js` …) beside the module.

A model's helper scripts run from the film's folder, through its `model-library` link
(`node model-library/<slug>/refs/<script>.mjs`), or from anywhere if they find the film themselves
(`../../../brag-output/2026-11-24-cab-ride-hyde-rogers`).

## How the film loads models

The film and FILM's tools (`tools/model-views.mjs`, `stills.mjs`, `direct-render.mjs`, `export-models.mjs`,
`scene-lint.mjs`) serve only files under FILM. So FILM has one directory link, `FILM/model-library` →
`../../model-library`, and the film imports a model as `../model-library/<slug>/<slug>.js` (from `assets/`).

The browser resolves imports by URL and Node by the real file, and through the one directory link the two layouts
match, so every import below resolves the same way in both.

**Imports, from a model's `<slug>.js`:**

| To | Write |
|---|---|
| Its own parts | `./<file>.js` (kept in its folder) |
| Another model | `../<other>/<other>.js` |
| A shared kit (`people.js`) | `../_lib/<file>.js` |
| Anything in the film (`FILM/assets/`) | Never: the path would leave the served folder. Move that file here first. |

So when models move, dependencies go first (`_lib`, then the models others import), then the models that import them.
A film file may import a moved model at any time.

`_lib/` holds code shared by several models that isn't a model itself (today `people.js`).

**One exception: three.js.** A model gets `THREE` from its caller and shouldn't import it. `kiss-train/batch.js`
needs three.js's `BufferGeometryUtils` addon, so it imports it from the film's `vendor/`, by the URL the film uses
(`../../assets/vendor/addons/BufferGeometryUtils.js`). That keeps one copy of three.js on the page. It works in the
browser, where the train is built; Node can't follow it.

The film's render scripts (`tools/droplet-render.sh`, `tools/linode-render.sh`) copy the repo's layout to the server,
this folder beside the film, so the link resolves there too.

Reference images live in each model's `refs/` (openly licensed, listed in its `.md`) or `private/` (the rest).

## Build, check and export

Any model, in one command (run in FILM; on the Mac or the models droplet):

```
node tools/model-views.mjs --model <slug> --check [--tier M] [--devmap] [--glb]
```

It builds the model alone, tests it (flicker, floating pieces, size, triangles and materials, exports, unsafe code), draws
one contact sheet into `stills/check-sheet.png`, and with `--glb` writes the GLB and its sidecar. See "The check" in
MODELING.md. New models don't get their own check, views or export scripts; the ones in older models' `refs/` are kept as
a record.

Maggie Daley Park (no Chrome needed; builds in Node, exports the GLB, loads it back, writes the sidecar and
software-rendered stills):

```
node model-library/maggie-daley-park/scripts/check.mjs            # into the model's folder
node model-library/maggie-daley-park/scripts/check.mjs <out-dir>  # somewhere else, to compare
```

Stills of the browser build, through FILM's harness (run in FILM):

```
node tools/model-views.mjs <out-dir> model-library/<slug>/<slug>.js build<Name> --centre <NAME>_CENTRE se=frame:1,0.6,1
```

Models that paint canvas textures (most of them) build only in a browser, not in Node.

## Chicago Cityscape's copies

The Development Map's modules are copies in the Cityscape repo's `js/models/`. `_tools/sync-cityscape.sh` shows
which differ (dry run by default); `--apply` copies them. When copying, it rewrites imports
to wherever Cityscape keeps each file: `js/models/<slug>.js`, or a folder `js/models/<slug>/` for a model with `parts/`. It only updates modules that
Cityscape already has.
