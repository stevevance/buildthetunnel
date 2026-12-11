/*
 * 8 AM drive times from the Mapbox Directions API (driving-traffic profile,
 * with depart_at, so the time is Mapbox's prediction from historical traffic
 * for that weekday morning). Responses are cached in work/drive_cache.json, so
 * a rerun spends no requests on pairs it has already asked about.
 *
 * Drive endpoints: a station's point can sit inside the station building, and
 * Mapbox then routes around to reach it (Arlington Heights to the Union Station
 * point came back 10 minutes long). So each station drives from/to its first
 * walk access point in planner/data/walk/index.json, which is snapped to a
 * street, and the downtown terminals use their street addresses instead.
 */
import fs from "node:fs";
import path from "node:path";
import { DATA, WORK, readJSON, stations, env, km } from "./lib.mjs";

export const DEPART = "2027-01-12T08:00";   // a Tuesday, clear of the holidays; must be in the future
export const PARK_MIN = 3;                   // minutes added to every drive to park

// Geocoded street addresses (Mapbox routable points) for the downtown terminals.
const OVERRIDES = {
  "chicago-union-station-1bfc": [-87.639595, 41.878678],   // 225 S. Canal St.
  "chicago-otc-1b12": [-87.640499, 41.881871],             // Ogilvie, 500 W. Madison St.
};

const walk = readJSON(path.join(DATA, "walk", "index.json")).stations;
const byId = Object.fromEntries(stations().map((s) => [s.id, s]));
export function endpoint(id) {
  if (OVERRIDES[id]) return OVERRIDES[id];
  const a = walk[id]?.a?.[0];
  return a ? [a[0] / 1e6, a[1] / 1e6] : [byId[id].lon, byId[id].lat];
}

const CACHE = path.join(WORK, "drive_cache.json");
const cache = fs.existsSync(CACHE) ? readJSON(CACHE) : {};
let dirty = 0;
export function saveCache() { if (dirty) fs.writeFileSync(CACHE, JSON.stringify(cache)); dirty = 0; }

const TOKEN = env().MAPBOX_ACCESS_TOKEN;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// { min, miles, flag } for station o -> station d; flag marks a route much
// longer than the straight line (a likely detour to check by hand).
export async function driveTime(o, d) {
  if (new Date(DEPART) <= new Date()) throw new Error(`DEPART ${DEPART} is in the past; pick a future weekday`);
  const [a, b] = [endpoint(o), endpoint(d)];
  const key = `${a.join(",")};${b.join(",")}@${DEPART}`;
  if (!cache[key]) {
    if (!TOKEN) throw new Error("MAPBOX_ACCESS_TOKEN is missing from .env");
    let j = {}, res;
    for (let tries = 0; tries < 4; tries++) {
      res = await fetch(`https://api.mapbox.com/directions/v5/mapbox/driving-traffic/${a.join(",")};${b.join(",")}` +
        `?depart_at=${DEPART}&overview=false&access_token=${TOKEN}`);
      j = await res.json();
      if (res.status !== 429) break;
      await sleep(5000);
    }
    const rt = j.routes?.[0];
    if (!rt) throw new Error(`${o} -> ${d}: HTTP ${res.status} ${(j.message || j.code || "").replaceAll(TOKEN, "<token>")}`);
    cache[key] = { s: rt.duration, m: rt.distance };
    if (++dirty % 25 === 0) saveCache();
    await sleep(220);
  }
  const { s, m } = cache[key], miles = m / 1609.34;
  return { min: s / 60, miles, flag: miles * 1.609 > 1.8 * Math.max(km(byId[o], byId[d]), 1) };
}
