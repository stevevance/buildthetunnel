# BuildTheTunnel

## Live site

The site is hosted on GitHub Pages with the custom domain `explore.buildthetunnelchicago.org`
(the `CNAME` file at the repo root). Scott owns `buildthetunnelchicago.org`; its DNS is at
WordPress.com, where an `explore` CNAME record points to `stevevance.github.io`:

- **Base URL:** https://explore.buildthetunnelchicago.org/
- **Trip planner:** https://explore.buildthetunnelchicago.org/planner/

Search Console: Steven's Google account has the URL-prefix property `https://explore.buildthetunnelchicago.org/`
(verified 2026-12-14 by `googlebc3c7b7b4bbb18c5.html` at the repo root, deployed by `pages.yml`; don't remove it).

The old addresses redirect to it: https://tunnel.stevevance.net/ (a DreamHost redirect,
since 2026-12-09) and https://stevevance.github.io/buildthetunnel/.
Do **not** use `buildthetunnel.com` — that domain is not configured for this site.

## Deploys

Pushes to `main` deploy automatically via the GitHub Actions workflow
`.github/workflows/pages.yml`. It publishes **only** the files it lists (the
pages, `flythrough/`, `planner/`, `maps/`, `img/`, `data/`, `cabride/`, and a few root files); the
rest of the repo (`CLAUDE.md`, `README.md`, `analysis/`, `docs/`, `newsletter/`,
`worker/`) is not served. A new top-level file or folder must be added to that
list to go live. Check the latest deploy with:

```
gh run list --workflow=pages.yml --limit 1
```

## Cloudflare Worker + D1 database

A Cloudflare Worker (`worker/`, `name = "buildthetunnel-planner"`) backs the
otherwise-static planner: it stores voluntarily-provided emails and feedback, and
proxies Geocode.earth so the API key stays server-side. Config in
`worker/wrangler.toml`, schema in `worker/schema.sql`.

The D1 database is **`planner_emails`** (binding `DB`) with four tables:

| Table | Purpose | Key columns |
|-------|---------|-------------|
| `emails` | Advocacy email list; one row per address, re-submissions ignored. Dead addresses are marked, not deleted: skip rows where `bad_at` is set when emailing the list | `email` (PK), `created_at`, `source`, `user_agent`, `bad_at`, `bad_reason` |
| `feedback` | User feedback; `trip` holds the share params for context | `id` (PK), `created_at`, `message`, `email` (optional), `trip`, `user_agent` |
| `trips` | One row per planned trip (or failed search), for usage analytics | `origin`/`destination` (stations, not addresses), `today_min`/`scenario_min`, `transfers_*`, `x_route`, `result` (`ok`/`no_route`/…), `source`, `cid` (anonymous localStorage UUID), `ttoken`, `shared`, `device`, `ref_host`, `utm_*`, `access_mode` (`walk`/`bike_there`/`bring_bike`; NULL before 2026-11-29) |
| `cabride_events` | The cab ride page's play events (`POST /play` from `cabride/app.js`): plays, every 10% reached by playing, arriving at the 360 stop by playing (`arrive360`) or jumping there (`jump360`), "Continue the ride", the end, chapter and stop jumps, the platform view, wards turned on. Only the live site sends them (`cabride/config.js` `STATS_URL`) | `event`, `detail`, `t` (film seconds), `sid` (one visit), `cid`, `video`, `device`, `ref_host`, `utm_*` |

Query the live (remote) database with wrangler — run from `worker/`:

```
cd worker
npx wrangler d1 execute planner_emails --remote --json \
  --command "SELECT COUNT(*) FROM emails;" | jq '.[0].results'
```

Use `--remote` to hit the deployed database; omit it and you query a local dev
copy. Add `--json | jq '.[0].results'` to get clean result rows.

## Cab ride page (cabride/)

https://explore.buildthetunnelchicago.org/cabride/ plays the whole Woodlawn to Rogers Park cab ride
(`brag-output/2026-11-24-cab-ride-hyde-rogers/`, rendered with `--web`) with the story cards, a chapter list, a
MapLibre map that follows the train, and captions beside the video; at the top of the hero shot over Chicago/Halsted
the video pauses into a 360° view (Photo Sphere Viewer, tiled cube maps in `cabride/pano/`) with hotspots from
`cabride/data/places.json`, and "Continue the ride" plays on to Rogers Park.
Plan: `docs/plans/2026-11-26-cabride-page-plan.md`. Everything in `cabride/data/` and `cabride/pano/` is made from the
film by its tools (`tools/export-web.mjs`, `tools/web-panos.sh`, on the cab-ride branch); `places.json` is hand-written.

The video is too big for Pages, so it streams from Cloudflare R2 (bucket `cabride-media`) through a second Worker,
`media-worker/` (`buildthetunnel-media`, https://buildthetunnel-media.buildthetunnel.workers.dev), which answers Range
requests. File names carry a version (`cabride-v1-1080.mp4`, `cabride-v1-720.mp4`; `config.js` picks by screen size).
Upload from `media-worker/`:

```
wrangler r2 object put cabride-media/cabride-v1-1080.mp4 --file <path> --content-type video/mp4 --remote
```

`cabride/media/` holds local copies for offline testing (gitignored; add `?local` to the page's address).

After a new video or a re-export of `cabride/data/`, run `node cabride/build.mjs` (and update its `UPLOAD_DATE` for a
new video): it writes the page's schema.org VideoObject (a key moment per station, linked as `?t=<seconds>`) and the Transcript (each stop, with its notes and announcements) into
`cabride/index.html`. Remake `cabride/img/poster.jpg` (the video's first frame) and `og.jpg` (the hero shot) from it too.

## Models gallery (models/)

https://explore.buildthetunnelchicago.org/models/ lists the 3D models from `models/data/models.json` (stills in
`models/img/<slug>/`, GLBs on R2 under `models/`). After any change to `models.json`, run `node models/build.mjs`: it
writes the gallery's static cards and schema.org ItemList into `models/index.html`, a page per model at
`models/<slug>/index.html`, and the models' entries in `sitemap.xml`. Commit its output; don't edit those by hand.
For a new or renamed model (or a new first still), run `node models/og-cards.mjs [slug…]` first: it renders the
1200x630 link-preview card `models/img/<slug>/og.jpg` (headless Chrome, the film's puppeteer-core) that the page's
`og:image` uses; `ogStill` in `models.json` picks a still other than the first.
`models/app.js` adds the search box and opens a model in a dialog (`#<slug>`).

## Faster-than-driving page (driving.html)

https://explore.buildthetunnelchicago.org/driving.html ranks the CrossTowner trips that beat driving + 3 minutes
of parking at 8 AM, with LODES commuters for each. It is generated: rerun the pipeline in `analysis/vs_driving/`
(steps in its `README.md`; Mapbox token in `.env`), then `node analysis/build_vs_driving.js`. Don't edit the HTML by hand. The script also writes the full table's data,
`data/driving-trips.json` (loaded by DataTables when a reader scrolls to it) and `data/crosstowner-vs-driving-trips.csv` (the download button).

## South Shore Line (planner graft)

The NICTD South Shore Line (Indiana → South Bend, plus the new Monon/Munster
branch) is **grafted** onto the otherwise-precomputed planner, not routed
end-to-end. It lives outside the six-county matrix, so instead of rebuilding the
r5r network, `planner/data/southshore.json` holds the South Shore stations and
their in-vehicle minutes/headways (straight from NICTD GTFS), keyed relative to
the shared transfer hub. `planner/app.js` recognizes a South Shore endpoint
(`snapSouthShore`), and `sslCandidates`/`sslLeg`/`bestTotal` route the rider to
a hub that both the CrossTowner/Metra network and the South Shore serve —
primary **55th-56th-57th St.**, with downtown Metra Electric stops as
alternates — then adds the South Shore leg. So a trip = matrix time to the hub +
transfer + South Shore leg; CrossTowner only ever changes how fast you reach the
hub. Disclosed in `methodology.html` ("Reaching the South Shore Line").

To refresh the schedule, re-fetch the feed and rebuild the data file:
`http://www.mysouthshoreline.com/google/google_transit.zip` (Transitland feed
`mysouthshoreline.com.dmfr.json`). Ride times are the 8 AM weekday slice.

## Cab ride film (brag-output)

`brag-output/` holds the HyperFrames videos (not deployed). The main one is the
operator's-eye **cab ride** along the Clinton–Roosevelt Connector,
`brag-output/2026-11-15-cab-ride/`: the whole scene is three.js in
`assets/cab-ride.js` (`createCabRide`; every frame is a pure function of time),
with captions from `build.py` / `tools/place-audio.mjs`. Renders are
`cab-ride-full-route-v<N>.mp4` (v19 is the latest published).

`brag-output/2026-11-19-cab-ride-alders/` is the alderpersons' cut (ward names
in announcements, ward outlines on the minimap; see its `NOTES.md`). It has its
**own diverged copy** of `assets/cab-ride.js`, so port scene changes by hand.

`brag-output/2026-11-22-cab-ride-reel/` is the vertical (1080x1920) Instagram reel: an intro in big type over
the aerial shot, the cab through Union Station, and the Foundry Park → Soldier Field payoff (see its
`NOTES.md`). It too has its own diverged `assets/cab-ride.js`; render it with
`node tools/direct-render.mjs --size 720 --vertical`.

| Task | Command (run in the film's folder) |
|------|-------------------------------------|
| Still frames (fast, GPU Chrome) | `node tools/stills.mjs <out-dir> 86.5 89 p6@3` (seconds, or preview view `p<i>@<stop>`; stops are 0 = 18th … 3 = Union Station, 4 = Randolph/Clinton) |
| Render | `node tools/direct-render.mjs --size 4k --output cab-ride-full-route-v<N>.mp4` (`--size` 720 (default), 1080, 2k, 4k; `--start`/`--end` for a clip). **On the Mac, always render in pieces of 90 s or less, one at a time** (`--parts N`, N = the film's seconds / 90, rounded up): longer ones run it out of memory and lose everything. `tools/droplet-render.sh` renders 4K on a GPU droplet (`FRAME=1080` to change) |
| HyperFrames check | `npm run check` |

**Modeling a place for a film** (a building, station, bridge, yard): follow
`brag-output/2026-11-24-cab-ride-hyde-rogers/MODELING.md`, which covers the tiers and budgets (time, tokens,
triangles, materials), sources, how to use the renderings of an unfinished building without copying them exactly, deliverables, stills, the GLB export, the report and a brief template for subagents.

Scene notes:
- Underground stations are boxes (`PLAT_*`, `CEIL`), except **Union Station and
  Randolph/Clinton** (`HALLS`), which are tall vaulted halls modeled on Wuhan
  Railway Station's atrium: galleries at `GAL`, a bridge over the tracks, a
  scalloped ribbed vault (`vaultY`), and a glazed end screen with the station
  name. To fit the vault, the line drops a further `DEEP` (7 m) between the two
  stations. All assumed, not from any plan.
- Surface stops (18th, Chicago/Halsted, Division/Elston, Clybourn) are open-air
  (`openStation`). Positions come from the CrossTowner GTFS.

## Music for videos (ccMixter)

Soundtracks come from ccMixter, CC BY only, kept in `~/Music/CCmixter/` with a line each in its `CREDITS.txt`.

**Never download or suggest "Playground" by gurdonark** (https://ccmixter.org/files/gurdonark/17242): Steven listened
and rejected it as very bad (2026-12-08).

## Local testing over HTTPS (ngrok)

The planner can be tested over a trusted-cert HTTPS URL via ngrok. The
`buildthetunnel.ngrok.io` origin is already allow-listed in the Worker's
`ALLOWED_ORIGINS`, and a `planner` tunnel (→ port 8890) lives in
`~/.ngrok2/ngrok.yml`.

Start the backend static server so the tunnel has something to serve:

```
python3 tools/preview.py
```

**Never run `python3 -m http.server` (or any other plain file server) from the repo root:** the tunnel has no password,
and that would put `.env`, `.git/` and `private/` on the internet. `tools/preview.py` serves only what `pages.yml`
publishes, and never a hidden file. After changing it, check that `https://buildthetunnel.ngrok.io/.env` is a 404.

Then the site is live at <https://buildthetunnel.ngrok.io/planner/> (ngrok must
be running — `ngrok start --all`; the account allows only one agent session).
The tunnel serves the working tree, so it reflects uncommitted changes.
