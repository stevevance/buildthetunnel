# People who could reach the Chicago/Halsted casino by transit, and jobs reachable from the stop: today, with CrossTowner
# but not its Chicago/Halsted stop, and with it (the cab ride's card there). 2020 Census block-group centers of population;
# LODES 2023 jobs from the origin-destination file, so without workers who live outside Illinois. Walks up to 20 minutes.
# The casino is a point on its site (assumed, not its door). Trains keep their times when the stop is left out.
#
#   Rscript analysis/r5r_casino_access.R <no-stop-dir>      (set JAVA_HOME as in r5r_jobs_59th.R; the first run builds its network, about 5 min)
#
# <no-stop-dir>: copies of analysis/networks/scenario's GTFS zips and the street PBF, with stop
# crosstownerstation-chicago-halsted-bally-s taken out of stop_times.txt and stops.txt in crosstowner-xroutes-gtfs.zip.
no_stop <- commandArgs(trailingOnly = TRUE)[1]   # checked here, before the slow part
if (is.na(no_stop) || !dir.exists(no_stop)) stop("Usage: Rscript analysis/r5r_casino_access.R <folder of the scenario network without the Chicago/Halsted stop>")
options(java.parameters = "-Xmx11G")
suppressMessages({library(r5r); library(data.table)})
R <- normalizePath(file.path(dirname(sub("--file=", "", grep("--file=", commandArgs(), value = TRUE))), ".."))
bg <- fread(file.path(R,"analysis/data/census/CenPop2020_Mean_BG17.txt")); setnames(bg, c("st","co","tr","bg","pop","lat","lon"))
bg[, id := sprintf("%02d%03d%06d%01d", as.integer(st), as.integer(co), as.integer(tr), as.integer(bg))]
bg[, `:=`(lat=as.numeric(lat), lon=as.numeric(lon), pop=as.numeric(pop))]
bg <- bg[lon >= -88.45 & lon <= -87.5 & lat >= 41.4 & lat <= 42.45 & pop > 0]
cat(nrow(bg), "block groups", sum(bg$pop), "people\n")
od <- fread(cmd=paste("zcat <", shQuote(file.path(R,"analysis/data/lodes/il_od_main_JT00_2023.csv.gz"))), select=c("w_geocode","S000"), colClasses=list(character="w_geocode"))[, .(jobs=sum(S000)), by=w_geocode]
xw <- fread(cmd=paste("zcat <", shQuote(file.path(R,"analysis/data/lodes/il_xwalk.csv.gz"))), select=c("tabblk2020","cty","blklatdd","blklondd"), colClasses=list(character=c("tabblk2020","cty")))
xw <- xw[substr(cty,3,5) %in% c("031","043","089","097","111","197")]
jb <- merge(od, xw, by.x="w_geocode", by.y="tabblk2020")[, .(id=w_geocode, lon=blklondd, lat=blklatdd, jobs)]
cas <- data.table(id="casino", lon=-87.6458, lat=41.8945); ch <- data.table(id="Chicago/Halsted", lon=-87.647364, lat=41.895754)
nets <- c(today=file.path(R,"analysis/networks/today"), without_stop=no_stop, with_stop=file.path(R,"analysis/networks/scenario"))
P <- list(); J <- list()
for (n in names(nets)) { net <- build_network(nets[[n]])
  for (h in c("12:00","18:00")) {
    t <- as.data.table(travel_time_matrix(net, origins=bg[,.(id,lon,lat)], destinations=cas, mode=c("TRANSIT","WALK"), departure_datetime=as.POSIXct(paste0("2026-07-14 ",h,":00"), tz="America/Chicago"), time_window=60, percentiles=50, max_trip_duration=60, max_walk_time=20, walk_speed=4.43, progress=FALSE))
    setnames(t, grep("travel_time", names(t), value=TRUE)[1], "tt"); t <- merge(t, bg[,.(from_id=id,pop)], by="from_id")
    P[[length(P)+1]] <- data.table(net=n, hour=h, p30=t[tt<=30,sum(pop)], p45=t[tt<=45,sum(pop)], p60=t[tt<=60,sum(pop)]) }
  a <- as.data.table(accessibility(net, origins=ch, destinations=jb, opportunities_colnames="jobs", mode=c("TRANSIT","WALK"), departure_datetime=as.POSIXct("2026-07-07 08:00:00", tz="America/Chicago"), time_window=30, decay_function="step", cutoffs=c(45,60), max_walk_time=20, walk_speed=4.43, progress=FALSE)); a[, net:=n]; J[[n]] <- a
  rm(net); r5r::stop_r5(); gc() }
P <- rbindlist(P); fwrite(P, file.path(R, "analysis/results/casino_people_access.csv")); fwrite(rbindlist(J), file.path(R, "analysis/results/chicago_halsted_jobs_access.csv")); print(P); print(rbindlist(J)); cat("done\n")
