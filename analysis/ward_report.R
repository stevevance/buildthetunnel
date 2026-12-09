#!/usr/bin/env Rscript
# ward_report.R: a one-ward report (HTML + PDF, 1-2 letter pages) for a Chicago City Council member on what the
# CrossTowner network and its downtown tunnel would mean for one ward (the City's 2023 ward map). Every number in it
# is computed here, at run time, from data already in this repo; only the explanatory prose is written by hand.
#
#   Rscript analysis/ward_report.R --ward 1           # analysis/results/ward-reports/ward-01.html and ward-01.pdf
#   Rscript analysis/ward_report.R --list             # wards within 150 ft of the tunnel-segment stations
#   Rscript analysis/ward_report.R --ward 1 --no-pdf  # the HTML and map images only
#   Rscript analysis/ward_report.R --fetch-streets    # refresh the cached OpenStreetMap streets (needs the network)
#
# Inputs (all already in the repo; nothing is fetched by a normal run):
#   data/wards2023.geojson                      2023 ward boundaries (City of Chicago data portal p293-wvbd)
#   data/census/CenPop2020_Mean_BG17.txt        2020 Census block-group population centroids
#   crosstowner_xroutes_gtfs/                   the scenario GTFS (X1-X6 stations, their routes and order)
#   data/xroute_lines.tsv                       X-route line geometry for the map
#   data/station_faster_access_bg.csv           block group -> tunnel stops, minutes today vs. CrossTowner
#                                               (r5r_station_faster_access.R; 8 AM weekday, 30-min-window median)
#   ../planner/data/stations.json, matrix/      the trip planner's station list and 8 AM station-to-station matrix
#   ../planner/app.js                           the planner's O'Hare Terminal 2 egress minutes (read, not edited)
#   results/station_jobs_access.csv             jobs within 45 minutes of each planner station, station to station
#                                               (jobs_access_planner_data.py; LODES 2023)
#   data/hydro.geojson, ../planner/data/lines.json, data/osm/chicago_major_streets.geojson   map layers
# Spatial work is in EPSG:3435 (Illinois State Plane East, US feet).

suppressPackageStartupMessages({
  library(sf); library(data.table); library(jsonlite); library(ggplot2)
})
sf_use_s2(FALSE)
options(warn = 1)

# ---- paths and options --------------------------------------------------------------------------------------------
self <- sub("^--file=", "", grep("^--file=", commandArgs(FALSE), value = TRUE)[1])
A <- if (!is.na(self)) dirname(normalizePath(self)) else "/Users/stevevance/Sites/BuildTheTunnel/analysis"
REPO <- dirname(A)
OUT_DIR <- file.path(A, "results", "ward-reports")
TPL_DIR <- file.path(A, "ward_report")
STREETS <- file.path(A, "data", "osm", "chicago_major_streets.geojson")
CHROME <- "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

args <- commandArgs(TRUE)
opt_val <- function(name) {
  i <- match(name, args)
  if (!is.na(i) && i < length(args)) return(args[i + 1])
  hit <- grep(paste0("^", name, "="), args, value = TRUE)
  if (length(hit)) sub(paste0("^", name, "="), "", hit[1]) else NA_character_
}
WARD <- suppressWarnings(as.integer(opt_val("--ward")))
DO_LIST <- "--list" %in% args
NO_PDF <- "--no-pdf" %in% args
FETCH_STREETS <- "--fetch-streets" %in% args
STREETS_RAW <- opt_val("--streets-raw")          # convert an Overpass JSON file already on disk instead of fetching

CRS <- 3435
NEAR_FT <- 150                    # Steven's rule for "a ward near a station"
HALF_MILE_FT <- 2640              # walking distance used for the residents-near-a-station counts
WALK_FT_PER_MIN <- 2.75 * 5280 / 60   # 2.75 mph, the analysis's walking speed (METHODOLOGY 5.1)
DETOUR <- 1.3                     # the planner's straight-line-to-street detour factor (METHODOLOGY 6.2)
WALK_CAP_MIN <- 20                # the planner's walk cap (METHODOLOGY 6.2)
FASTER_MIN <- 10                  # "10 or more minutes faster", as in r5r_station_faster_access.R
SEG_FROM <- "crosstownerstation-division-elston"   # the tunnel segment, per Steven: Division/Elston ...
SEG_TO <- "crosstownerstation-27th-street"         # ... through 27th
NOT_TUNNEL <- "18th (Soldier Field)"   # r5r_station_faster_access.R counts "the five tunnel stations" without 18th

fmt <- function(x) ifelse(is.na(x), "n/a", formatC(round(x), format = "d", big.mark = ","))
pct <- function(x) ifelse(is.na(x), "n/a", paste0(round(100 * x), "%"))
esc <- function(x) { x <- gsub("&", "&amp;", x, fixed = TRUE); x <- gsub("<", "&lt;", x, fixed = TRUE); gsub(">", "&gt;", x, fixed = TRUE) }
ordinal <- function(n) paste0(n, if (n %% 100 %in% 11:13) "th" else c("th", "st", "nd", "rd", rep("th", 6))[n %% 10 + 1])
and_list <- function(x) if (length(x) <= 1) x else if (length(x) == 2) paste(x, collapse = " and ") else
  paste0(paste(x[-length(x)], collapse = ", "), ", and ", x[length(x)])
wmed <- function(x, w) {                      # population-weighted median
  ok <- !is.na(x) & !is.na(w) & w > 0
  if (!any(ok)) return(NA_real_)
  x <- x[ok]; w <- w[ok]; o <- order(x); x <- x[o]; w <- w[o]
  x[which(cumsum(w) / sum(w) >= 0.5)[1]]
}
miles <- function(ft) ft / 5280

# ---- OpenStreetMap streets (cached; only --fetch-streets touches the network) ---------------------------------------
osm_to_geojson <- function(raw_path) {
  j <- fromJSON(raw_path, simplifyVector = FALSE)
  ways <- Filter(function(e) identical(e$type, "way") && length(e$geometry) > 1, j$elements)
  geoms <- lapply(ways, function(e) st_linestring(do.call(rbind, lapply(e$geometry, function(p) c(p$lon, p$lat)))))
  s <- st_sf(name = vapply(ways, function(e) e$tags$name %||% "", ""),
             highway = vapply(ways, function(e) e$tags$highway %||% "", ""),
             geometry = st_sfc(geoms, crs = 4326))
  s <- aggregate(s["geometry"], by = list(name = s$name, highway = s$highway), FUN = function(x) x[1], do_union = TRUE)
  s$geometry <- st_simplify(st_transform(s$geometry, CRS), dTolerance = 15) |> st_transform(4326)
  dir.create(dirname(STREETS), showWarnings = FALSE, recursive = TRUE)
  if (file.exists(STREETS)) file.remove(STREETS)
  st_write(s, STREETS, quiet = TRUE, layer_options = "COORDINATE_PRECISION=5")
  cat(sprintf("Wrote %s (%d named streets)\n", STREETS, nrow(s)))
}
`%||%` <- function(a, b) if (is.null(a)) b else a
if (FETCH_STREETS || !is.na(STREETS_RAW)) {
  raw <- STREETS_RAW
  if (is.na(raw)) {
    raw <- tempfile(fileext = ".json")
    q <- '[out:json][timeout:180];way["highway"~"^(motorway|trunk|primary|secondary)$"]["name"](41.62,-87.96,42.04,-87.50);out tags geom;'
    status <- system2("php", c(shQuote(path.expand("~/Sites/Chicago Cityscape/cli/overpass.php")), "--json"),
                      input = q, stdout = raw)
    if (status != 0) stop("The Overpass query failed")
  }
  osm_to_geojson(raw)
  if (is.na(WARD) && !DO_LIST) quit(save = "no")
}

if (!DO_LIST && (is.na(WARD) || WARD < 1 || WARD > 50))
  stop("Usage: Rscript analysis/ward_report.R --ward <1-50> [--no-pdf] | --list | --fetch-streets")

# ---- load the data ---------------------------------------------------------------------------------------------------
wards <- st_read(file.path(A, "data/wards2023.geojson"), quiet = TRUE) |> st_transform(CRS) |> st_make_valid()
wards$ward <- as.integer(wards$ward)
wards <- wards[order(wards$ward), "ward"]
city <- st_union(wards) |> st_make_valid()

gtfs <- function(f) fread(file.path(A, "crosstowner_xroutes_gtfs", f), colClasses = "character")
stops <- gtfs("stops.txt"); trips <- gtfs("trips.txt"); stt <- gtfs("stop_times.txt")
stops[, `:=`(stop_lat = as.numeric(stop_lat), stop_lon = as.numeric(stop_lon))]
stt[, stop_sequence := as.integer(stop_sequence)]
stt <- merge(stt, trips[, .(trip_id, route_id)], by = "trip_id")
stop_routes <- stt[, .(routes = list(sort(unique(route_id)))), by = stop_id]

# the tunnel segment, in route order, from an X1 trip that serves both ends
x1 <- stt[route_id == "X1"]
t1 <- intersect(x1[stop_id == SEG_FROM, trip_id], x1[stop_id == SEG_TO, trip_id])[1]
seq1 <- x1[trip_id == t1][order(stop_sequence), stop_id]
i <- match(c(SEG_FROM, SEG_TO), seq1)
seg_ids <- seq1[i[1]:i[2]]                    # from SEG_FROM to SEG_TO whichever way the trip runs

ct <- merge(stops, stop_routes, by = "stop_id")
ct[, seg_order := match(stop_id, seg_ids)]
ct[, tunnel_seg := !is.na(seg_order)]
ct_sf <- st_as_sf(ct, coords = c("stop_lon", "stop_lat"), crs = 4326) |> st_transform(CRS)

# ---- --list: wards within 150 ft of the tunnel-segment stations -----------------------------------------------------
seg_sf <- ct_sf[ct_sf$tunnel_seg, ]
seg_sf <- seg_sf[order(seg_sf$seg_order), ]
near_w <- st_is_within_distance(seg_sf, wards, dist = NEAR_FT)
seg_wards <- lapply(near_w, function(ix) sort(wards$ward[ix]))
if (DO_LIST) {
  cat(sprintf("Wards within %d ft of the tunnel-segment stations (%s through %s, in route order):\n\n", NEAR_FT,
              seg_sf$stop_name[1], seg_sf$stop_name[nrow(seg_sf)]))
  for (k in seq_len(nrow(seg_sf)))
    cat(sprintf("  %d. %-28s ward%s %s\n", k, seg_sf$stop_name[k], if (length(seg_wards[[k]]) > 1) "s" else " ",
                paste(seg_wards[[k]], collapse = ", ")))
  all_w <- sort(unique(unlist(seg_wards)))
  cat(sprintf("\nAll: %s (%d wards)\n", paste(all_w, collapse = ", "), length(all_w)))
  if (is.na(WARD)) quit(save = "no")
}

ward <- wards[wards$ward == WARD, ]
others <- wards[wards$ward != WARD, ]

# block groups (2020 population-weighted centroids) in Cook County, assigned to wards by centroid
bg <- fread(file.path(A, "data/census/CenPop2020_Mean_BG17.txt"), colClasses = "character", encoding = "UTF-8")
setnames(bg, c("st", "co", "tr", "bgc", "pop", "lat", "lon"))
bg <- bg[co == "031"]
bg[, `:=`(id = paste0(st, co, tr, bgc), pop = as.numeric(pop), lat = as.numeric(lat), lon = as.numeric(lon))]
bg_sf <- st_as_sf(bg[, .(id, pop, lon, lat)], coords = c("lon", "lat"), crs = 4326) |> st_transform(CRS)
bg_sf$ward <- wards$ward[vapply(st_within(bg_sf, wards), function(ix) if (length(ix)) ix[1] else NA_integer_, 0L)]
wb <- bg_sf[!is.na(bg_sf$ward) & bg_sf$ward == WARD & bg_sf$pop > 0, ]
ward_pop <- sum(wb$pop)
city_pop <- sum(bg_sf$pop[!is.na(bg_sf$ward)])
if (nrow(wb) == 0) stop("No populated block groups found in ward ", WARD)
pop_center <- st_sfc(st_point(c(weighted.mean(st_coordinates(wb)[, 1], wb$pop),
                                weighted.mean(st_coordinates(wb)[, 2], wb$pop))), crs = CRS)

# planner stations
ps <- as.data.table(fromJSON(file.path(REPO, "planner/data/stations.json")))
ps_sf <- st_as_sf(ps, coords = c("lon", "lat"), crs = 4326, remove = FALSE) |> st_transform(CRS)
rail_today <- ps_sf[ps_sf$exists_today & (ps_sf$on_metra | ps_sf$on_cta_rail), ]
manifest <- fromJSON(file.path(REPO, "planner/data/matrix/manifest.json"))

# ---- 1. residents and walking distance ------------------------------------------------------------------------------
near_any <- function(pts, targets, d) lengths(st_is_within_distance(pts, targets, dist = d)) > 0
in_half_ct <- near_any(wb, ct_sf, HALF_MILE_FT)
in_half_rail_today <- near_any(wb, rail_today, HALF_MILE_FT)
in_half_rail_ct <- in_half_rail_today | in_half_ct
pop_half_ct <- sum(wb$pop[in_half_ct])
pop_half_today <- sum(wb$pop[in_half_rail_today])
pop_half_with <- sum(wb$pop[in_half_rail_ct])

# ---- 2. CrossTowner stations in or near the ward, and the routes serving it -----------------------------------------
in_ward <- lengths(st_within(ct_sf, ward)) > 0
near_ward <- lengths(st_is_within_distance(ct_sf, ward, dist = NEAR_FT)) > 0
ward_st <- ct_sf[near_ward, ]
ward_st$inside <- in_ward[near_ward]
ward_st <- ward_st[order(-ward_st$tunnel_seg, ward_st$seg_order, ward_st$stop_name), ]
has_station <- nrow(ward_st) > 0
dist_center <- as.numeric(st_distance(ct_sf, pop_center))
nearest <- ct_sf[order(dist_center)[1:3], ]
nearest$dist_ft <- sort(dist_center)[1:3]
routes_serving <- sort(unique(unlist(ward_st$routes)))
xl <- fread(file.path(A, "data/xroute_lines.tsv"), header = FALSE, sep = "\t", col.names = c("route", "geojson"))
xr_sf <- st_sf(route = xl$route, geometry = st_sfc(lapply(xl$geojson, function(g) st_read(g, quiet = TRUE)$geometry[[1]]), crs = 4326)) |>
  st_transform(CRS)
routes_crossing <- sort(xr_sf$route[lengths(st_intersects(xr_sf, ward)) > 0])
routes_pass_only <- setdiff(routes_crossing, routes_serving)
route_names <- setNames(gsub(", every.*$", "", gtfs("routes.txt")$route_long_name), gtfs("routes.txt")$route_id)

# ---- 3. getting to the downtown tunnel stations (r5r, block group -> station, 8 AM) ---------------------------------
fa <- fread(file.path(A, "data/station_faster_access_bg.csv"), colClasses = list(character = "from_id"))
fa <- fa[from_id %in% wb$id]
fa <- merge(fa, data.table(from_id = wb$id, wpop = wb$pop), by = "from_id")
fa_st <- unique(fa$to_id)
fa_st <- fa_st[order(match(fa_st, ct$stop_name[match(seg_ids, ct$stop_id)]))]
five <- setdiff(fa_st, NOT_TUNNEL)
fa[, today_c := fifelse(is.na(today), 120, as.numeric(today))]      # r5r capped trips at 120 minutes
fa[, saved := today_c - ct]
fa[, faster := !is.na(ct) & (is.na(today) | today - ct >= FASTER_MIN)]
per_bg <- fa[to_id %in% five, .(faster_any = any(faster), best_saved = max(saved, na.rm = TRUE), pop = wpop[1]), by = from_id]
per_bg[!is.finite(best_saved), best_saved := NA]
pop_faster <- per_bg[faster_any == TRUE, sum(pop)]
med_best_saved <- per_bg[faster_any == TRUE, wmed(best_saved, pop)]
tun_tab <- fa[, .(today_med = wmed(today_c, wpop), ct_med = wmed(ct, wpop),
                  pop_faster = sum(wpop[faster])), by = to_id]
tun_tab <- tun_tab[match(fa_st, to_id)]
tun_tab[, saved_med := today_med - ct_med]
top_tun <- tun_tab[to_id %in% five][which.max(saved_med)]

# ---- 4. door to destination, today vs. CrossTowner (the planner's 8 AM station matrix) ------------------------------
appjs <- paste(readLines(file.path(REPO, "planner/app.js"), warn = FALSE), collapse = "\n")
eg <- regmatches(appjs, regexec("t2:[^}]*egress:\\s*\\{\\s*blue:\\s*(\\d+),\\s*transfer:\\s*(\\d+)", appjs))[[1]]
OHARE_EGRESS <- c(blue = as.numeric(eg[2]), transfer = as.numeric(eg[3]))
OHARE_IDS <- c(blue = "o-hare-1b3d", transfer = "o-hare-transfer-1b71")
sid_by_name <- function(n) { s <- ps$id[ps$name == n]; if (length(s) != 1) stop("planner station not found: ", n); s }
DEST <- data.table(
  label = c("O'Hare Airport, Terminal 2", "Midway Airport", "The Loop (Clark/Lake)", "Hyde Park (UChicago)",
            "Evanston (Davis St.)", "McCormick Place"),
  short = c("O'Hare", "Midway", "the Loop", "Hyde Park", "Evanston", "McCormick Place"),
  id = c("OHARE_T2", sid_by_name("Midway"), sid_by_name("Clark/Lake"), sid_by_name("55th - 56th - 57th St."),
         sid_by_name("Evanston (Davis St.)"), sid_by_name("McCormick Place")))
mx <- new.env()
mrow <- function(net, sid) {
  key <- paste(net, sid)
  if (is.null(mx[[key]])) {
    f <- file.path(REPO, "planner/data/matrix", net, manifest$slices, paste0(sid, ".json"))
    mx[[key]] <- if (file.exists(f)) {
      r <- fromJSON(f, simplifyVector = FALSE)
      vapply(r, function(c) if (is.null(c$m)) NA_real_ else as.numeric(c$m), 0)
    } else numeric(0)
  }
  mx[[key]]
}
dest_min <- function(net, sid, did) {
  r <- mrow(net, sid)
  if (did == "OHARE_T2") return(suppressWarnings(min(r[OHARE_IDS["blue"]] + OHARE_EGRESS["blue"],
                                                     r[OHARE_IDS["transfer"]] + OHARE_EGRESS["transfer"], na.rm = TRUE)))
  if (did %in% names(r)) r[[did]] else NA_real_
}
cap_ft <- WALK_CAP_MIN * WALK_FT_PER_MIN / DETOUR
origins_for <- function(net) {
  cand <- if (net == "today") ps_sf[ps_sf$exists_today, ] else ps_sf
  nb <- st_is_within_distance(wb, cand, dist = cap_ft)
  d <- st_distance(wb, cand)
  lapply(seq_len(nrow(wb)), function(k) {
    ix <- nb[[k]]
    if (!length(ix)) return(NULL)
    data.table(sid = cand$id[ix], walk = as.numeric(d[k, ix]) * DETOUR / WALK_FT_PER_MIN)
  })
}
door <- function(net) {
  og <- origins_for(net)
  t(vapply(seq_len(nrow(wb)), function(k) {
    o <- og[[k]]
    if (is.null(o)) return(rep(NA_real_, nrow(DEST)))
    vapply(DEST$id, function(did) {
      v <- o$walk + vapply(o$sid, dest_min, 0, net = net, did = did)
      v[is.infinite(v)] <- NA
      if (all(is.na(v))) NA_real_ else min(v, na.rm = TRUE)
    }, 0)
  }, numeric(nrow(DEST))))
}
door_today <- door("today"); door_ct <- door("scenario")
dest_tab <- DEST[, .(label, short)]
dest_tab[, today_med := apply(door_today, 2, wmed, w = wb$pop)]
dest_tab[, ct_med := apply(door_ct, 2, wmed, w = wb$pop)]
dest_tab[, saved := today_med - ct_med]
covered_pop <- sum(wb$pop[!is.na(door_today[, 1]) | !is.na(door_ct[, 1])])
covered_today <- sum(wb$pop[rowSums(!is.na(door_today)) > 0])
top_dest <- dest_tab[which.max(saved)]

# residents who get somewhere in this report 10+ minutes faster: the key destinations (door to door, above) or the
# tunnel-segment stations (door to station, section 3); a place reachable only with CrossTowner counts as faster
dest_faster <- !is.na(door_ct) & (is.na(door_today) | door_today - door_ct >= FASTER_MIN)   # block group x destination
st_wide <- dcast(fa, from_id ~ to_id, value.var = "faster")[match(wb$id, from_id)]
st_faster <- as.matrix(st_wide[, -1, with = FALSE]); st_faster[is.na(st_faster)] <- FALSE
pop_places_faster <- sum(wb$pop[rowSums(dest_faster) > 0 | rowSums(st_faster) > 0])
place_pop <- c(setNames(colSums(dest_faster * wb$pop), DEST$short),
               setNames(colSums(st_faster * wb$pop), ifelse(colnames(st_faster) == NOT_TUNNEL, colnames(st_faster), sub(" \\(.*\\)$", "", colnames(st_faster)))))
place_pop <- place_pop[!duplicated(names(place_pop))]
top_places <- head(names(sort(place_pop[place_pop > 0], decreasing = TRUE)), 3)   # the places most residents gain on

# ---- 5. jobs within 45 minutes of the ward's CrossTowner station(s) --------------------------------------------------
jobs <- fread(file.path(A, "results/station_jobs_access.csv"))
ps_ct <- ps_sf[ps_sf$on_crosstowner, ]
planner_name <- function(pt) {         # the planner station at a CrossTowner stop (stations merge within 150 m)
  d <- as.numeric(st_distance(pt, ps_ct)); if (min(d) <= 150 / 0.3048) ps_ct$name[which.min(d)] else NA_character_
}
job_st <- if (has_station) ward_st else nearest[1:2, ]
job_tab <- rbindlist(lapply(seq_len(nrow(job_st)), function(k) {
  n <- planner_name(job_st[k, ]); r <- jobs[station == n]
  if (!nrow(r)) return(NULL)
  data.table(name = job_st$stop_name[k], today45 = r$today45, scen45 = r$scen45, delta45 = r$delta45)
}))

# ---- the map ----------------------------------------------------------------------------------------------------------
MAP_W <- 7.3; MAP_H <- 4.55
bins <- c(-Inf, 5, 10, 15, 20, Inf)
bin_lab <- c("Under 5", "5-9", "10-14", "15-19", "20+")
RAMP <- c("#86b6ef", "#5598e7", "#2a78d6", "#1c5cab", "#104281")   # dataviz sequential blue, steps 250-650
wb$saved <- per_bg$best_saved[match(wb$id, per_bg$from_id)]
wb$bin <- cut(pmax(wb$saved, 0), bins, labels = bin_lab, right = FALSE)
ext_geoms <- c(st_geometry(ward), if (!has_station) st_geometry(nearest[1, ]) else NULL)
bb <- st_bbox(do.call(c, ext_geoms))
cx <- mean(bb[c(1, 3)]); cy <- mean(bb[c(2, 4)])
w <- (bb[3] - bb[1]) * 1.12; h <- (bb[4] - bb[2]) * 1.12
w <- max(w, 2.6 * 5280); h <- max(h, 1.6 * 5280)
if (w / h < MAP_W / MAP_H) w <- h * MAP_W / MAP_H else h <- w * MAP_H / MAP_W
xlim <- cx + c(-w, w) / 2; ylim <- cy + c(-h, h) / 2
view <- st_as_sfc(st_bbox(c(xmin = xlim[1], ymin = ylim[1], xmax = xlim[2], ymax = ylim[2]), crs = st_crs(CRS)))
clipv <- function(x) suppressWarnings(st_intersection(x, st_buffer(view, 2000)))

water <- st_read(file.path(A, "data/hydro.geojson"), quiet = TRUE) |> st_transform(CRS) |> st_make_valid() |> clipv()
lines_j <- fromJSON(file.path(REPO, "planner/data/lines.json"), simplifyVector = FALSE)
rail_keys <- setdiff(names(lines_j), c(grep("^X", names(lines_j), value = TRUE), "RLE"))
rail_sf <- st_sf(line = rail_keys, geometry = st_sfc(lapply(rail_keys, function(k)
  st_multilinestring(lapply(lines_j[[k]], function(seg) do.call(rbind, lapply(seg, unlist))))), crs = 4326)) |>
  st_transform(CRS) |> clipv()
streets <- if (file.exists(STREETS)) st_read(STREETS, quiet = TRUE) |> st_transform(CRS) |> clipv() else NULL
xr_v <- clipv(xr_sf)
# a few street names for orientation, placed on each street's longest stretch outside the ward (so they miss the dots)
abbr <- function(n) { n <- sub("^(North|South|East|West) ", "", n)
  for (k in list(c("Avenue", "Ave"), c("Street", "St"), c("Boulevard", "Blvd"), c("Road", "Rd"), c("Drive", "Dr"), c("Parkway", "Pkwy")))
    n <- sub(paste0(" ", k[1], "$"), paste0(" ", k[2]), n)
  n }
street_lab <- NULL
if (!is.null(streets)) {
  sw <- streets[streets$highway %in% c("trunk", "primary", "secondary"), ]
  sw$name <- abbr(sw$name)
  sw <- suppressWarnings(st_intersection(sw, st_buffer(st_geometry(ward), 300)))
  if (nrow(sw)) {
    sw$len <- as.numeric(st_length(sw))
    tot <- sort(tapply(sw$len, sw$name, sum), decreasing = TRUE)
    inner_view <- st_buffer(view, -0.04 * w)
    outside <- st_difference(inner_view, st_buffer(st_geometry(ward), 500))
    street_lab <- do.call(rbind, lapply(names(tot), function(n) {
      g <- suppressWarnings(st_intersection(st_union(st_geometry(streets[abbr(streets$name) == n, ])), outside))
      if (!length(g) || st_is_empty(g)) return(NULL)
      g <- tryCatch(suppressWarnings(st_cast(st_line_merge(st_union(st_collection_extract(g, "LINESTRING"))), "LINESTRING")),
                    error = function(e) NULL)
      if (is.null(g) || !length(g)) return(NULL)
      g <- g[which.max(st_length(g))]
      if (as.numeric(st_length(g)) < 0.12 * w) return(NULL)
      q <- st_coordinates(st_cast(st_line_sample(g, sample = c(0.45, 0.5, 0.55)), "POINT"))
      ang <- atan2(q[3, 2] - q[1, 2], q[3, 1] - q[1, 1]) * 180 / pi
      if (ang > 90) ang <- ang - 180
      if (ang < -90) ang <- ang + 180
      data.frame(X = q[2, 1], Y = q[2, 2], name = n, angle = ang)
    }))
    if (!is.null(street_lab)) street_lab <- head(street_lab, 7)
  }
}
mask <- st_difference(st_buffer(view, 3000), st_geometry(ward))
ward_lab <- suppressWarnings(st_point_on_surface(others))
ward_lab <- ward_lab[lengths(st_within(ward_lab, st_buffer(view, -1500))) > 0, ]
ct_v <- ct_sf[lengths(st_within(ct_sf, view)) > 0, ]
lab_st <- ct_v[ct_v$tunnel_seg | ct_v$stop_id %in% ward_st$stop_id | (!has_station & ct_v$stop_id %in% nearest$stop_id[1:2]), ]
lab_xy <- cbind(as.data.frame(st_coordinates(lab_st)), name = lab_st$stop_name)
lab_xy$name <- sub(" \\(.*\\)$", "", lab_xy$name)
lab_xy$right <- lab_xy$X > xlim[2] - 0.17 * w
lab_xy$hj <- ifelse(lab_xy$right, 1, 0)
lab_xy$LX <- lab_xy$X + ifelse(lab_xy$right, -1, 1) * 0.012 * w
if (nrow(ward_lab) && nrow(lab_xy)) {      # drop ward numbers that would sit on a station label
  wl <- st_coordinates(ward_lab)
  clash <- vapply(seq_len(nrow(wl)), function(k) any(abs(wl[k, 1] - (lab_xy$X + 0.06 * w)) < 0.09 * w & abs(wl[k, 2] - lab_xy$Y) < 0.04 * h), TRUE)
  ward_lab <- ward_lab[!clash, ]
}
if (nrow(ward_lab) && !is.null(street_lab)) {   # ... or on a street name
  wl <- st_coordinates(ward_lab)
  clash <- vapply(seq_len(nrow(wl)), function(k) any(abs(wl[k, 1] - street_lab$X) < 0.07 * w & abs(wl[k, 2] - street_lab$Y) < 0.035 * h), TRUE)
  ward_lab <- ward_lab[!clash, ]
}
cand <- st_coordinates(suppressWarnings(st_sample(st_buffer(st_geometry(ward), -600), 150, type = "regular")))
if (!nrow(cand)) cand <- st_coordinates(suppressWarnings(st_point_on_surface(ward)))
lxy <- as.matrix(lab_xy[, c("X", "Y")]); lxy2 <- lxy; lxy2[, 1] <- lxy2[, 1] + ifelse(lab_xy$right, -0.07, 0.07) * w
avoid <- rbind(lxy, lxy2, st_coordinates(wb)[, 1:2, drop = FALSE],
               if (!is.null(street_lab)) as.matrix(street_lab[, c("X", "Y")]) else NULL)
score <- apply(cand, 1, function(q) min(abs(q[1] - avoid[, 1]) / 0.08 + abs(q[2] - avoid[, 2]) / 0.03 * (h / w)))
own_lab <- cand[which.max(score), , drop = FALSE]
mile_bar <- if (w > 4 * 5280) 5280 else 2640
sb_x <- xlim[1] + 0.035 * w; sb_y <- ylim[1] + 0.05 * h

INK <- "#1d1d1b"; INK2 <- "#52514e"; INK3 <- "#74726c"; ACC <- "#eb6834"
p <- ggplot() +
  geom_sf(data = water, fill = "#dce7ee", color = NA) +
  { if (!is.null(streets)) geom_sf(data = streets, aes(linewidth = highway), color = "#d3d1ca", show.legend = FALSE) } +
  scale_linewidth_manual(values = c(motorway = 0.65, trunk = 0.5, primary = 0.4, secondary = 0.25), guide = "none") +
  geom_sf(data = rail_sf, color = "#8f8d86", linewidth = 0.45) +
  geom_sf(data = mask, fill = "white", color = NA, alpha = 0.5) +
  geom_sf(data = others, fill = NA, color = "#b2b0a8", linewidth = 0.3) +
  geom_sf(data = ward, fill = NA, color = INK, linewidth = 0.85) +
  geom_sf(data = xr_v, color = ACC, linewidth = 0.95, lineend = "round") +
  geom_sf(data = wb[order(-wb$pop), ], aes(size = pop, fill = bin), shape = 21, color = "white", stroke = 0.3) +
  scale_size_area(max_size = 5.2, guide = "none") +
  scale_fill_manual(values = setNames(RAMP, bin_lab), drop = FALSE, guide = "none", na.value = "#c9c7c0") +
  geom_sf(data = ct_v[!ct_v$tunnel_seg, ], shape = 21, fill = "white", color = ACC, size = 1.7, stroke = 0.75) +
  geom_sf(data = ct_v[ct_v$tunnel_seg, ], shape = 21, fill = ACC, color = INK, size = 2.6, stroke = 0.55) +
  { if (!is.null(street_lab)) list(
      geom_text(data = do.call(rbind, lapply(1:8, function(k) transform(street_lab, X = X + cos(k * pi / 4) * 0.0012 * w, Y = Y + sin(k * pi / 4) * 0.0012 * w))),
                aes(X, Y, label = name, angle = angle), size = 2, color = "white", fontface = "italic", family = "Helvetica Neue"),
      geom_text(data = street_lab, aes(X, Y, label = name, angle = angle), size = 2, color = INK2, fontface = "italic", family = "Helvetica Neue")) } +
  geom_text(data = as.data.frame(st_coordinates(ward_lab)) |> transform(lab = paste("Ward", ward_lab$ward)),
            aes(X, Y, label = lab), size = 2.1, color = INK3, family = "Helvetica Neue") +
  annotate("label", x = own_lab[1], y = own_lab[2], label = paste("Ward", WARD), size = 3.1, fontface = "bold",
           family = "Helvetica Neue", color = INK, fill = alpha("white", 0.8), label.size = 0, label.r = unit(2, "pt")) +
  geom_label(data = lab_xy, aes(LX, Y, label = name, hjust = hj), size = 2.25,
             family = "Helvetica Neue", color = INK, fill = alpha("white", 0.82), label.size = 0,
             label.padding = unit(1.2, "pt"), label.r = unit(1.5, "pt")) +
  annotate("rect", xmin = sb_x, xmax = sb_x + mile_bar, ymin = sb_y, ymax = sb_y + 0.008 * h, fill = INK) +
  annotate("text", x = sb_x, y = sb_y + 0.03 * h, hjust = 0, size = 2.1, color = INK2, family = "Helvetica Neue",
           label = if (mile_bar == 5280) "1 mile" else "1/2 mile") +
  annotate("text", x = xlim[2] - 0.03 * w, y = ylim[1] + 0.07 * h, label = "N", size = 2.6, fontface = "bold",
           color = INK2, family = "Helvetica Neue") +
  annotate("segment", x = xlim[2] - 0.03 * w, xend = xlim[2] - 0.03 * w, y = ylim[1] + 0.025 * h, yend = ylim[1] + 0.05 * h,
           color = INK2, linewidth = 0.4, arrow = arrow(length = unit(3, "pt"), type = "closed")) +
  coord_sf(crs = st_crs(CRS), xlim = xlim, ylim = ylim, expand = FALSE, datum = NA) +
  theme_void() + theme(plot.background = element_rect(fill = "white", color = NA), plot.margin = margin(0, 0, 0, 0))

dir.create(OUT_DIR, showWarnings = FALSE, recursive = TRUE)
tag <- sprintf("ward-%02d", WARD)
map_png <- paste0(tag, "-map.png"); loc_png <- paste0(tag, "-locator.png")
ggsave(file.path(OUT_DIR, map_png), p, width = MAP_W, height = MAP_H, dpi = 300, device = ragg::agg_png, bg = "white")

loc <- ggplot() +
  geom_sf(data = city, fill = "#efeee9", color = "#9e9c95", linewidth = 0.25) +
  geom_sf(data = st_intersection(xr_sf, st_buffer(city, 3000)), color = ACC, linewidth = 0.35) +
  geom_sf(data = ward, fill = INK, color = NA) +
  geom_sf(data = view, fill = NA, color = INK, linewidth = 0.35) +
  coord_sf(crs = st_crs(CRS), datum = NA, expand = FALSE) +
  theme_void() + theme(plot.background = element_rect(fill = "white", color = NA), plot.margin = margin(3, 3, 3, 3))
cb <- st_bbox(city)
ggsave(file.path(OUT_DIR, loc_png), loc, width = 1.05, height = 1.05 * (cb[4] - cb[2]) / (cb[3] - cb[1]) + 0.04,
       dpi = 300, device = ragg::agg_png, bg = "white")

# ---- the text -----------------------------------------------------------------------------------------------------------
wname <- paste(ordinal(WARD), "Ward")
st_short <- function(n) sub(" \\(.*\\)$", "", n)
rlist <- function(r) and_list(r)
station_sentence <- if (has_station) {
  inside <- st_short(ward_st$stop_name[ward_st$inside]); edge <- st_short(ward_st$stop_name[!ward_st$inside])
  tun <- st_short(ward_st$stop_name[ward_st$tunnel_seg])
  paste0(
    if (length(inside)) sprintf("CrossTowner trains (%s) would stop at %s in the ward%s.", rlist(routes_serving), and_list(inside),
                                if (length(edge)) sprintf(", and at %s just outside it", and_list(edge)) else "")
    else sprintf("The nearest CrossTowner station, %s, sits just outside the ward, within %d feet of its boundary, served by the %s.",
                 and_list(edge), NEAR_FT, rlist(routes_serving)),
    if (length(tun)) sprintf(" %s %s on the tunnel segment between %s and %s.", and_list(tun), if (length(tun) == 1) "is" else "are",
                             st_short(seg_sf$stop_name[1]), st_short(seg_sf$stop_name[nrow(seg_sf)])) else "")
} else {
  sprintf("No CrossTowner station falls in or within %d feet of the %s. The nearest is %s, %.1f miles from the ward's population center, served by the %s.",
          NEAR_FT, wname, st_short(nearest$stop_name[1]), miles(nearest$dist_ft[1]), rlist(unlist(nearest$routes[1])))
}
gain_dest <- dest_tab[!is.na(saved) & round(saved) >= 3][order(-saved)][1:2][!is.na(label)]
tun_range <- range(round(tun_tab[to_id %in% five, today_med]))
summary <- paste0(
  sprintf("The %s is home to %s people (2020 Census). ", wname, fmt(ward_pop)),
  station_sentence, " ",
  sprintf("With CrossTowner, %s residents (%s) would reach at least one of the five downtown tunnel stations, Chicago/Halsted to Roosevelt, %d or more minutes faster than today",
          fmt(pop_faster), pct(pop_faster / ward_pop), FASTER_MIN),
  if (!is.na(med_best_saved) && pop_faster > 0) sprintf(", typically saving %d minutes. ", round(med_best_saved)) else ". ",
  if (pop_faster / ward_pop < 0.25) sprintf("Most of the ward already reaches those stations in a median %d to %d minutes today. ", tun_range[1], tun_range[2]) else "",
  if (nrow(gain_dest)) sprintf("The %sgains are to places across the region: %s. ", if (pop_faster / ward_pop < 0.25) "larger " else "other ",
    and_list(sprintf("%s (%d to %d minutes)", gain_dest$short, round(gain_dest$today_med), round(gain_dest$ct_med)))) else "",
  if (pop_half_with > pop_half_today) sprintf("CrossTowner would also put %s more residents within a half mile of a rail station. ", fmt(pop_half_with - pop_half_today)) else "",
  if (has_station && nrow(job_tab) && job_tab$delta45[1] > 0) sprintf("From %s, a rider could reach %s more jobs within 45 minutes.", st_short(job_tab$name[1]), fmt(job_tab$delta45[1])) else ""
)

tile <- function(num, lbl) sprintf('  <div class="tile"><div class="num">%s</div><div class="lbl">%s</div></div>', num, lbl)
arrow_num <- function(a, b, unit = "") sprintf('%s<span class="arrow">&rarr;</span>%s%s', a, b, unit)
tiles <- c(
  tile(fmt(pop_places_faster), paste0(sprintf("residents (%s of the ward) get to places %d+ minutes faster", pct(pop_places_faster / ward_pop), FASTER_MIN),
                                      if (length(top_places)) sprintf(", among them %s", esc(and_list(top_places))) else "")),
  tile(arrow_num(round(top_dest$today_med), round(top_dest$ct_med), " min"),
       sprintf("typical trip from a ward home to %s, today vs. with CrossTowner", esc(top_dest$label))),
  if (pop_half_with > pop_half_today) tile(arrow_num(pct(pop_half_today / ward_pop), pct(pop_half_with / ward_pop)),
       "share of residents within a half mile of a rail station, today vs. with CrossTowner") else
  if (!has_station) tile(sprintf("%.1f mi", miles(nearest$dist_ft[1])), sprintf("from the ward's population center to the nearest CrossTowner station, %s (%s)",
                                                       esc(nearest$stop_name[1]), paste(unlist(nearest$routes[1]), collapse = ", "))) else
  if (nrow(job_tab)) tile(paste0("+", fmt(job_tab$delta45[1])), sprintf("jobs within 45 minutes of %s by train", esc(st_short(job_tab$name[1])))) else
  tile(arrow_num(round(top_tun$today_med), round(top_tun$ct_med), " min"), sprintf("typical trip to %s, today vs. with CrossTowner", esc(st_short(top_tun$to_id))))
)

legend <- paste0(
  '    <span class="item"><strong>Minutes saved</strong> to the best of the five tunnel stations:</span>\n',
  '    <span class="ramp">', paste(sprintf('<span><svg width="9" height="9"><circle cx="4.5" cy="4.5" r="4.2" fill="%s"/></svg>%s</span>', RAMP, bin_lab), collapse = ""), '</span>\n',
  '    <span class="item">Dot size: residents of a census block group</span>\n',
  sprintf('    <span class="item"><svg width="18" height="6"><line x1="0" y1="3" x2="18" y2="3" stroke="%s" stroke-width="2.4"/></svg>CrossTowner routes (X1-X6)</span>\n', ACC),
  sprintf('    <span class="item"><svg width="10" height="10"><circle cx="5" cy="5" r="4" fill="%s" stroke="%s" stroke-width="1.2"/></svg>Tunnel-segment station</span>\n', ACC, INK),
  sprintf('    <span class="item"><svg width="9" height="9"><circle cx="4.5" cy="4.5" r="3.3" fill="#fff" stroke="%s" stroke-width="1.5"/></svg>Other CrossTowner station</span>\n', ACC),
  '    <span class="item"><svg width="18" height="6"><line x1="0" y1="3" x2="18" y2="3" stroke="#8f8d86" stroke-width="1.4"/></svg>CTA and Metra today</span>'
)
map_caption <- sprintf("Each dot is a 2020 census block group in the %s, placed at its population center. Color: the most minutes saved on the 8 AM trip from that block group to any of the five downtown tunnel stations (Chicago/Halsted, Randolph/Clinton, Union Station, Taylor/Clinton, Roosevelt). Streets: OpenStreetMap contributors. Projection: Illinois State Plane East.", wname)

# page 2 sections
tr <- function(cells, cls = NULL, rowcls = NULL) paste0("<tr", if (!is.null(rowcls)) sprintf(' class="%s"', rowcls) else "", ">",
  paste(sprintf("<td%s>%s</td>", if (is.null(cls)) "" else ifelse(cls == "", "", sprintf(' class="%s"', cls)), cells), collapse = ""), "</tr>")
th <- function(cells, cls) paste0("<tr>", paste(sprintf("<th%s>%s</th>", ifelse(cls == "", "", sprintf(' class="%s"', cls)), cells), collapse = ""), "</tr>")

srows <- if (has_station) ward_st else nearest[1:2, ]
st_rows <- vapply(seq_len(nrow(srows)), function(k) {
  j <- job_tab[name == srows$stop_name[k]]
  tr(c(sprintf('<span class="swatch%s"></span>%s', if (srows$tunnel_seg[k]) "" else " open", esc(st_short(srows$stop_name[k]))),
       if (!has_station) sprintf("%.1f mi away", miles(nearest$dist_ft[k])) else if (srows$inside[k]) "In the ward" else sprintf("Within %d ft", NEAR_FT),
       if (srows$tunnel_seg[k]) "Yes" else "No",
       paste(unlist(srows$routes[k]), collapse = ", "),
       if (nrow(j)) fmt(j$today45) else "n/a", if (nrow(j)) fmt(j$scen45) else "n/a",
       if (nrow(j)) sprintf("+%s (%s)", fmt(j$delta45), pct(j$delta45 / j$today45)) else "n/a"),
     c("", "", "", "", "n", "n", if (nrow(j) && j$delta45 > 0) "n gain" else "n"))
}, "")
route_lines <- if (length(routes_serving) > 3) and_list(routes_serving) else if (length(routes_serving)) paste(sprintf("<strong>%s</strong> %s", routes_serving, esc(route_names[routes_serving])), collapse = "; ") else ""
stations_section <- paste0(
  '<h2>Stations, routes and jobs within reach</h2>\n<table class="nw">',
  th(c(if (has_station) "CrossTowner station" else "Nearest CrossTowner stations", "Where", "Tunnel", "Routes",
       "Jobs in 45 min today", "With CrossTowner", "Gain"), c("", "", "", "", "n", "n", "n")),
  paste(st_rows, collapse = ""), "</table>\n",
  '<p class="note">',
  if (length(routes_serving)) sprintf("Routes stopping here: %s.%s ", route_lines,
    if (length(routes_pass_only)) sprintf(" %s cross%s the ward without stopping.", and_list(routes_pass_only), if (length(routes_pass_only) == 1) "es" else "") else "") else
    if (length(routes_crossing)) sprintf("%s cross%s the ward without stopping in it. ", and_list(routes_crossing), if (length(routes_crossing) == 1) "es" else "") else "",
  'Jobs: LODES 2023 jobs near every station a rider can reach within 45 minutes, platform to platform; "today" starts from the same spot. Per station, not per ward.</p>\n')

tun_rows <- vapply(seq_len(nrow(tun_tab)), function(k) {
  r <- tun_tab[k]
  tr(c(esc(if (r$to_id %in% five) st_short(r$to_id) else r$to_id), paste(round(r$today_med), "min"), paste(round(r$ct_med), "min"),
       sprintf("%s (%s)", fmt(r$pop_faster), pct(r$pop_faster / ward_pop))), c("", "n", "n gain", "n"),
     rowcls = if (r$to_id %in% five) NULL else "dim")
}, "")
tunnel_section <- paste0(
  '<div class="cols"><div>\n<h2>Residents near a station</h2>\n<table>', th(c("Residents (2020 Census)", "Number", "Share"), c("", "n", "n")),
  tr(c("All residents of the ward", fmt(ward_pop), "100%"), c("", "n", "n")),
  tr(c("Within 1/2 mile of a CrossTowner station", fmt(pop_half_ct), pct(pop_half_ct / ward_pop)), c("", "n", "n")),
  tr(c("Within 1/2 mile of a CTA or Metra station", fmt(pop_half_today), pct(pop_half_today / ward_pop)), c("", "n", "n")),
  tr(c("Within 1/2 mile of any rail station, with CrossTowner", fmt(pop_half_with), pct(pop_half_with / ward_pop)), if (pop_half_with > pop_half_today) c("", "n gain", "n gain") else c("", "n", "n")),
  "</table>\n<p class=\"note\">Straight-line distance from each block group\'s population center.</p>\n</div>\n",
  '<div>\n<h2>Getting to the downtown tunnel stations</h2>\n<table class="nw">',
  th(c("Station", "Today", "CrossTowner", sprintf("Residents %d+ min faster", FASTER_MIN)), c("", "n", "n", "n")),
  paste(tun_rows, collapse = ""), "</table>\n",
  sprintf('<p class="note">Typical (population-weighted median) door-to-station trip from the ward\'s homes, leaving at 8 AM on a weekday. %s is a surface stop south of the tunnel, shown for reference. Any of the five tunnel stations: %s residents %d+ minutes faster.</p>\n</div></div>\n',
          esc(NOT_TUNNEL), fmt(pop_faster), FASTER_MIN))

dest_rows <- vapply(seq_len(nrow(dest_tab)), function(k) {
  r <- dest_tab[k]
  sv <- if (is.na(r$saved)) "n/a" else if (round(r$saved) > 0) paste0("&minus;", round(r$saved), " min") else "No change"
  tr(c(esc(r$label), paste(round(r$today_med), "min"), paste(round(r$ct_med), "min"), sv), c("", "n", "n", if (!is.na(r$saved) && round(r$saved) > 0) "n gain" else "n"))
}, "")
dest_section <- paste0(
  '<div class="cols"><div>\n<h2>Travel times to key destinations</h2>\n<table>',
  th(c("From a home in the ward to", "Today", "CrossTowner", "Change"), c("", "n", "n", "n")),
  paste(dest_rows, collapse = ""), "</table>\n</div>\n<div>\n<h2>&nbsp;</h2>\n",
  sprintf('<p class="note">Typical (population-weighted median) door-to-door time leaving at 8 AM on a weekday: the walk to a rail station within %d minutes (straight line plus 30%%, at 2.75 mph), then the trip planner\'s station-to-station time, choosing the fastest station each way. It covers the %s of residents who live within that walk of a rail station today%s.</p><p class="note">O\'Hare adds %d minutes from the Blue Line or %d from O\'Hare Transfer to Terminal 2, the planner\'s own allowances for the walk or people-mover ride. The planner\'s CrossTowner network also includes the Red Line Extension.</p>\n</div></div>\n',
          WALK_CAP_MIN, pct(covered_today / ward_pop),
          if (covered_pop > covered_today) sprintf(" (%s with CrossTowner)", pct(covered_pop / ward_pop)) else "",
          OHARE_EGRESS["blue"], OHARE_EGRESS["transfer"]))

jobs_section <- ""

long_date <- function(d) paste0(format(d, "%B "), as.integer(format(d, "%d")), format(d, ", %Y"))
ft_date <- long_date(as.Date(substr(manifest$generated_at, 1, 10)))
method <- paste0(
  '<h2>How we got these numbers</h2>\n',
  sprintf('<p><strong>Method.</strong> Transit-and-walk trips leaving at 8 AM on a weekday, routed with r5r on two networks: today\'s CTA, Metra and Pace schedules, and the same network with the CrossTowner routes X1-X6 added. Times are medians over a 30-minute departure window, walking at 2.75 mph. Residents are 2020 Census block groups, counted in the ward when their population center falls inside its 2023 boundary; "within a half mile" is straight-line distance from that center. Station-to-station times are the trip planner\'s matrix (generated %s).</p>\n', ft_date),
  '<p><strong>Limits.</strong></p><ul>',
  '<li>The CrossTowner schedule is synthetic: built from Star:Line\'s route skeletons, with every route every 30 minutes, current runtimes on existing tracks and the proposal\'s own assumptions for the tunnel. Star:Line publishes no tunnel running times.</li>',
  '<li>The scenario adds CrossTowner to today\'s service; it does not cut or restructure existing Metra, CTA or Pace service. The planner\'s matrix also includes the Red Line Extension, which is under construction.</li>',
  '<li>No fares, crowding or reliability. Medians hide a rider\'s worst and best days. Jobs are 2023 Illinois counts of jobs covered by unemployment insurance.</li>',
  '<li>Block-group centers stand in for every home in the block group, so a resident\'s own walk can be shorter or longer.</li></ul>',
  '<p><strong>Sources.</strong> U.S. Census Bureau 2020 block-group population centers; City of Chicago 2023 ward boundaries; CTA, Metra and Pace GTFS; the CrossTowner scenario GTFS; LEHD LODES 2023; OpenStreetMap. Full method: explore.buildthetunnelchicago.org/methodology.html and analysis/METHODOLOGY.md in the project\'s repository.</p>'
)
credit <- sprintf("CrossTowner is Star:Line Chicago's regional rail plan; the routes and stations modeled here follow Scott's skeletons for it. Prepared by Build the Tunnel, explore.buildthetunnelchicago.org. Draft generated %s by analysis/ward_report.R.",
                  long_date(Sys.Date()))

fill <- list(
  doc_title = sprintf("Ward %d CrossTowner report", WARD),
  css = paste(readLines(file.path(TPL_DIR, "style.css"), warn = FALSE), collapse = "\n"),
  kicker = sprintf('CrossTowner ward report &middot; Chicago City Council &middot; <span class="draft">Draft</span>'),
  title = sprintf("Ward %d and the CrossTowner tunnel", WARD),
  subtitle = sprintf("What a regional rail network through a new downtown tunnel would mean for residents of the %s", wname),
  summary = esc(summary), tiles = paste(tiles, collapse = "\n"),
  map_img = map_png, locator_img = loc_png,
  map_alt = sprintf("Map of the %s with CrossTowner routes and stations, and residents shaded by minutes saved", wname),
  legend = legend, map_caption = esc(map_caption),
  stations_section = stations_section, tunnel_section = tunnel_section, dest_section = dest_section,
  jobs_section = jobs_section, method = method, credit = esc(credit)
)
html <- paste(readLines(file.path(TPL_DIR, "template.html"), warn = FALSE), collapse = "\n")
for (k in names(fill)) html <- gsub(paste0("{{", k, "}}"), fill[[k]], html, fixed = TRUE)
if (grepl("{{", html, fixed = TRUE)) warning("Unfilled placeholders remain in the template")
html_path <- file.path(OUT_DIR, paste0(tag, ".html"))
writeLines(html, html_path, useBytes = TRUE)
cat("Wrote", html_path, "\n")

# numbers, for checking by hand
cat(sprintf("Ward %d: %s residents in %d block groups; %s within 1/2 mi of CrossTowner; rail 1/2 mi today %s -> %s\n",
            WARD, fmt(ward_pop), nrow(wb), fmt(pop_half_ct), fmt(pop_half_today), fmt(pop_half_with)))
cat(sprintf("  stations: %s | routes: %s | cross without stopping: %s\n",
            if (has_station) paste(ward_st$stop_name, collapse = ", ") else paste("none; nearest", nearest$stop_name[1]),
            paste(routes_serving, collapse = " "), paste(routes_pass_only, collapse = " ")))
cat(sprintf("  10+ min faster to any of the five tunnel stations: %s (median best saving %s min)\n", fmt(pop_faster), med_best_saved))
print(tun_tab); print(dest_tab); print(job_tab)

if (!NO_PDF) {
  pdf_path <- file.path(OUT_DIR, paste0(tag, ".pdf"))
  st <- system2(CHROME, c("--headless=new", "--no-pdf-header-footer", "--disable-gpu", "--no-first-run",
                          paste0("--print-to-pdf=", shQuote(pdf_path)), shQuote(paste0("file://", html_path))),
                stdout = FALSE, stderr = FALSE)
  if (st != 0 || !file.exists(pdf_path)) stop("Chrome did not print the PDF")
  cat("Wrote", pdf_path, "\n")
}
