# Model library

The source of truth for every 3D model of a place: one folder per model, named by its slug (the id in
`models/data/models.json`, the media worker's `models/<slug>.glb`, and Chicago Cityscape's `js/models/<slug>.js`).
Not deployed: `.github/workflows/pages.yml` doesn't publish this folder. The public gallery is `models/`.

How a model is scoped, built and reported is still the cab-ride film's
`brag-output/2026-11-24-cab-ride-hyde-rogers/MODELING.md` (called FILM below).

## A model's folder

```
<slug>/
  <slug>.js      builder module: build<Name>({ THREE, origin, ...options }), <NAME>_CENTRE, <slug>Site(origin)
  <slug>.json    GLB sidecar: origin, bbox, NAVD88 ground, axes, counts (tracked)
  <slug>.glb     exported model (gitignored; the gallery's copy lives on R2)
  <slug>.md      notes (what was built, assumptions) and sources (every file, URL, license)
  data/          inputs: OSM extracts and queries, LiDAR samples, other open data
  scripts/       generators and checks (prep, LiDAR sampling, Node build + export)
  stills/        preview stills (gitignored)
  private/       agent-run logs and non-open reference images (gitignored)
```

## The film still loads models from FILM/assets/

The film and FILM's tools (`tools/model-views.mjs`, `stills.mjs`, `export-models.mjs`, `scene-lint.mjs`) serve only
files under FILM, so `FILM/assets/<slug>.js` is a relative symlink into this folder. Their servers follow symlinks,
and the browser resolves a module's `./` imports by URL, so they resolve in `FILM/assets/`.

Node does not: it follows the symlink first, so a module's `./people.js` would be looked for here. A model with
relative imports can't be loaded in Node through the symlink (pass `--preserve-symlinks`, or see the migration plan).

## Build, check and export

Maggie Daley Park (no Chrome needed; builds in Node, exports the GLB, loads it back, writes the sidecar and
software-rendered stills):

```
node model-library/maggie-daley-park/scripts/check.mjs            # into the model's folder
node model-library/maggie-daley-park/scripts/check.mjs <out-dir>  # somewhere else, to compare
```

Stills of the browser build, through FILM's harness (run in FILM):

```
node tools/model-views.mjs <out-dir> assets/<slug>.js build<Name> --centre <NAME>_CENTRE se=frame:1,0.6,1
```

## Chicago Cityscape's copies

The Development Map's modules are copies in the Cityscape repo's `js/models/`. `_tools/sync-cityscape.sh` shows which
differ (dry run by default); `--apply` copies them. It only updates modules that Cityscape already has.
