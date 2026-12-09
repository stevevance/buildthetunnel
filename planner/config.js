/*
 * config.js -- runtime configuration for the CrossTowner trip planner.
 * Edit workerBase after deploying the Cloudflare Worker (Phase 4).
 */
window.PLANNER_CONFIG = {
  /* Cloudflare Worker base URL: serves /geocode (Geocode.earth proxy) and
   * /email (advocacy-list capture). Replace after `wrangler deploy`. */
  workerBase: "https://buildthetunnel-planner.buildthetunnel.workers.dev",

  /* Where the precomputed static data lives, relative to this page. */
  dataBase: "data",

  /* Cache-busting stamp for the static data, bumped whenever the matrix is
   * rebuilt. The station list and the matrix shards have to agree -- a browser
   * holding yesterday's stations.json against today's shards can't resolve the
   * station a leg names -- and GitHub Pages serves both with a short max-age,
   * so without this a returning visitor gets a few minutes of mismatch after a
   * deploy. Appended to every data URL, so a rebuild invalidates them together. */
  dataVersion: "2026-08-26",

  /* Departure-time slice(s), matching planner/data/matrix/<net>/<slice>/.
   * A single weekday 8 AM departure: "the first/best trip if you leave at 8:00". */
  slices: [
    { id: "0800", label: "Weekday, leaving at 8 AM" }
  ],

  /* Network keys -> display labels. */
  networks: [
    { id: "today",    label: "Today" },
    /* scenario routes on today + CrossTowner X-routes + the Red Line Extension */
    { id: "scenario", label: "With CrossTowner + Red Line Extension" }
  ],

  /* Example locations shown as quick-pick chips under the From/To fields
   * (coords hardcoded so no geocode call is needed). The first two match the
   * input placeholders. */
  examples: [
    { label: "71st & Exchange, Chicago", lat: 41.7653, lon: -87.5658 },
    { label: "Chicago Botanic Garden",   lat: 42.1489, lon: -87.7887 },
    { label: "Arlington Heights",        lat: 42.0842, lon: -87.9836 }
  ],
  
  /* Curated example trips shown as one-click buttons (Option A). Coordinates
   * are the authoritative view_places station centroids. */
  predefined_trips: [
    {
      title: "Clybourn to 67th Street",
      blurb: "Straight down the CrossTowner trunk, North Side to South Side.",
      from: { label: "Clybourn",          lat: 41.917159, lon: -87.668241 },
      to:   { label: "67th Street",        lat: 41.773259, lon: -87.592035 }
    },
    {
      title: "Berwyn to O'Hare Terminal 3",
      blurb: "West suburbs to the airport on the X5 — one train, no transfers.",
      from: { label: "Berwyn - Harlem Ave", lat: 41.8314, lon: -87.8019 },
      to:   { airport: "t3" }
    },
    {
      title: "Davis Street to 55th-56th-57th",
      blurb: "The historic Evanston-to-Hyde Park one-seat ride.",
      from: { label: "Davis Street (Evanston)", lat: 42.048064, lon: -87.684822 },
      to:   { label: "55th-56th-57th Street",   lat: 41.792842, lon: -87.587498 }
    },
    {
      title: "Evanston to South Bend",
      blurb: "The historic Evanston–Hyde Park one-seat ride, extended into Indiana on the South Shore Line — transfer at 55-56-57 instead of backtracking downtown.",
      from: { label: "Davis Street (Evanston)", lat: 42.048064, lon: -87.684822 },
      to:   { ssl: "s19" }
    },
    {
      title: "Jefferson Park to McCormick Place",
      blurb: "Northwest Side to the convention center, a semi-airport trip.",
      from: { label: "Jefferson Park",     lat: 41.971506, lon: -87.763344 },
      to:   { label: "McCormick Place",    lat: 41.850942, lon: -87.616142 }
    },
    {
      title: "Mayfair to South Hammond",
      blurb: "North Side to Indiana on the X1 tunnel: the E Line downtown, X1 to 55-56-57, then the South Shore Line's new Monon branch.",
      from: { label: "Mayfair",            lat: 41.95972, lon: -87.74583 },
      to:   { ssl: "s20" }
    },
    {
      title: "Evanston Main St. to the Salt Shed",
      blurb: "Evanston to a show at the Salt Shed in one seat, a short walk from CrossTowner's new Division/Elston stop.",
      from: { label: "Main St. (Evanston)", lat: 42.0333, lon: -87.68 },
      to:   { label: "The Salt Shed, 1357 N Elston Ave", lat: 41.906708, lon: -87.659242 }   /* OSM way 210307434's centroid */
    },
    {
      title: "Elmwood Park to Chicago State University",
      blurb: "West suburbs to campus: the X3 runs from Union Station straight to CSU's 95th St. stop, no buses down the South Side.",
      from: { label: "Elmwood Park - Conti Cir", lat: 41.9265, lon: -87.8201 },
      to:   { label: "Chicago State University (95th St.)", lat: 41.7219, lon: -87.6039 }
    }
  ],

  /* Walk model -- must match precompute_matrix.R. */
  walkSpeedKmh: 4.43,   /* 2.75 mph */
  maxWalkMin: 20,       /* access/egress cap in whole minutes (a walk under 21 min counts); also the matrix's max_walk_time */
  detourFactor: 1.3,    /* straight-line -> street-network fudge; only used when
                           the walking network can't be loaded (see walkBase) */

  /* Bike model, for "I will bike there" (bike to the start, park, walk off the
   * train) and "I will bring my bike with me" (bike at both ends). The bike
   * rides the same walking network, at bike speed. Changing maxBikeMin past
   * ~15 needs bigger walk tiles (KEEP_TILE_M in build-walk-tiles.mjs). */
  bikeSpeedKmh: 16.09,  /* 10 mph, an average with stops */
  maxBikeMin: 15,       /* a ride under 16 min counts, like the walk */
  bikeParkMin: 2,       /* park and lock at the start, "bike there" only */
  /* Origin stations to try: the 8 closest by walking time. Each one costs a
   * matrix shard download (~11 KB gzipped), so they're capped; destination
   * stations cost nothing extra (they're cells in shards already loaded), so
   * every station within maxWalkMin of the destination is tried. In a test of
   * 91 sample trips, a cap of 3 lost a faster trip 5 times and 5 lost one
   * twice; 8 lost none against trying every station in reach. */
  nearestK: 8,

  /* The walking network: OpenStreetMap streets and paths, prebuilt into ~1 km
   * tiles by planner/tools/build-walk-tiles.mjs and uploaded to R2 with
   * planner/tools/upload-walk-tiles.sh <version>; the buildthetunnel-media
   * Worker (media-worker/) serves them, open to any origin. Each build gets its
   * own folder (the Worker's responses are cached for a year): after a rebuild,
   * upload it under a new version and set that here, at the end of walkBase and
   * as walkVersion. ("data/walk" reads a local build instead, for testing.) */
  walkBase: "https://buildthetunnel-media.buildthetunnel.workers.dev/walk/2026-11-29",
  walkVersion: "2026-11-29"
};
