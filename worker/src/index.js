/*
 * Cloudflare Worker for the CrossTowner trip planner.
 *
 *   POST /email    { email, source } -> insert-or-ignore into D1 (advocacy list)
 *   POST /track    { origin, ... }   -> log a planned trip's stations + times (D1)
 *   POST /play     { event, ... }    -> log one of the cab ride page's play events (D1 cabride_events)
 *   GET  /geocode?text=...           -> Geocode.earth autocomplete proxy
 *   GET  /s?...trip params           -> share page with per-trip og: tags,
 *                                        redirecting a human to the planner
 *   GET  /og?...trip params          -> 1200x630 png social-preview image
 *
 * The Geocode.earth key lives in the GEOCODE_EARTH_KEY secret and never
 * reaches the browser. CORS is restricted to the configured origins.
 */
import { ImageResponse } from "workers-og";

const GEOCODE_URL = "https://api.geocode.earth/v1/autocomplete";
const PLANNER_URL = "https://explore.buildthetunnelchicago.org/planner/";

// Chicago-area focus point so autocomplete favours local results.
const FOCUS = { lat: 41.85, lon: -87.75 };

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin") || "";
    const cors = corsHeaders(origin, env);

    // Preflight.
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }

    try {
      if (url.pathname === "/geocode" && request.method === "GET") {
        return await handleGeocode(url, env, cors);
      }
      if (url.pathname === "/email" && request.method === "POST") {
        return await handleEmail(request, env, cors);
      }
      if (url.pathname === "/feedback" && request.method === "POST") {
        return await handleFeedback(request, env, cors);
      }
      if (url.pathname === "/track" && request.method === "POST") {
        return await handleTrack(request, env, cors);
      }
      if (url.pathname === "/play" && request.method === "POST") {
        return await handlePlay(request, env, cors);
      }
      if (url.pathname === "/s" && request.method === "GET") {
        return handleShare(url);       // social crawlers + human redirect
      }
      if (url.pathname === "/og" && request.method === "GET") {
        return handleOg(url);          // generated preview image
      }
      return json({ error: "not found" }, 404, cors);
    } catch (err) {
      return json({ error: "server error" }, 500, cors);
    }
  }
};

/* ---- CORS -------------------------------------------------------------- */
function corsHeaders(origin, env) {
  const allowed = (env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim());
  const ok = allowed.indexOf(origin) !== -1;
  return {
    "Access-Control-Allow-Origin": ok ? origin : allowed[0] || "*",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin"
  };
}

function json(obj, status, extra) {
  return new Response(JSON.stringify(obj), {
    status: status || 200,
    headers: Object.assign({ "Content-Type": "application/json" }, extra || {})
  });
}

/* ---- /geocode ---------------------------------------------------------- */
async function handleGeocode(url, env, cors) {
  const text = (url.searchParams.get("text") || "").trim();
  if (text.length < 3) return json({ features: [] }, 200, cors);

  const params = new URLSearchParams({
    api_key: env.GEOCODE_EARTH_KEY,
    text: text,
    "focus.point.lat": String(FOCUS.lat),
    "focus.point.lon": String(FOCUS.lon),
    "boundary.country": "US",
    size: "5"
  });
  const resp = await fetch(GEOCODE_URL + "?" + params.toString());
  if (!resp.ok) return json({ features: [] }, 200, cors);
  const data = await resp.json();
  // Pass through only what the client needs (label + coordinates).
  const features = (data.features || []).map((f) => ({
    type: "Feature",
    geometry: f.geometry,
    properties: { label: f.properties.label, name: f.properties.name }
  }));
  return json({ type: "FeatureCollection", features }, 200, cors);
}

/* ---- /email ------------------------------------------------------------ */
async function handleEmail(request, env, cors) {
  let body;
  try { body = await request.json(); } catch { return json({ error: "bad json" }, 400, cors); }

  const email = String(body.email || "").trim().toLowerCase();
  // Basic shape check; the real defence is the D1 unique key + honeypot.
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || email.length > 254) {
    return json({ error: "invalid email" }, 400, cors);
  }
  const source = String(body.source || "planner").slice(0, 40);
  const ua = (request.headers.get("User-Agent") || "").slice(0, 300);

  await env.DB.prepare(
    "INSERT OR IGNORE INTO emails (email, created_at, source, user_agent) VALUES (?, ?, ?, ?)"
  ).bind(email, new Date().toISOString(), source, ua).run();

  return json({ ok: true }, 200, cors);
}

/* ---- /feedback ---------------------------------------------------------- */
async function handleFeedback(request, env, cors) {
  let body;
  try { body = await request.json(); } catch { return json({ error: "bad json" }, 400, cors); }
  if (body.hp) return json({ ok: true }, 200, cors);          // honeypot: silently accept bots
  const message = String(body.message || "").trim();
  if (!message || message.length > 5000) return json({ error: "invalid message" }, 400, cors);
  const email = String(body.email || "").trim().toLowerCase().slice(0, 254) || null;
  const trip  = String(body.trip || "").slice(0, 1000) || null;
  const ua    = (request.headers.get("User-Agent") || "").slice(0, 300);
  await env.DB.prepare(
    "INSERT INTO feedback (created_at, message, email, trip, user_agent) VALUES (?, ?, ?, ?, ?)"
  ).bind(new Date().toISOString(), message, email, trip, ua).run();
  return json({ ok: true }, 200, cors);
}

/* ---- /track ------------------------------------------------------------ */
const ACCESS_MODES = new Set(["walk", "bike_there", "bring_bike", "walk25"]);
// Logs a planned trip for ranking popular corridors. Deliberately stores only
// the boarding/alighting station names (never the typed address or coordinates)
// plus the two travel times.
async function handleTrack(request, env, cors) {
  let body;
  try { body = await request.json(); } catch { return json({ error: "bad json" }, 400, cors); }

  // Share event: flag a previously-logged trip (matched by its client token) as
  // shared. No new row.
  if (body.shared && body.ttoken) {
    await env.DB.prepare("UPDATE trips SET shared = 1 WHERE ttoken = ?")
      .bind(String(body.ttoken).slice(0, 64)).run();
    return json({ ok: true }, 200, cors);
  }

  const result = String(body.result || "ok").slice(0, 20);       // ok | no_route | out_of_county | geocode_*
  const origin = String(body.origin || "").slice(0, 120) || null;
  const dest   = String(body.destination || "").slice(0, 120) || null;
  // A successful trip must name its stations; failures carry none (unmet demand).
  if (result === "ok" && !origin && !dest) return json({ error: "empty" }, 400, cors);
  const slice  = String(body.slice || "").slice(0, 20) || null;
  const cid    = String(body.cid || "").slice(0, 64) || null;   // anonymous client id
  const source = String(body.source || "").slice(0, 20) || null; // predefined | permalink | search
  const xroute = String(body.x_route || "").slice(0, 40) || null; // CrossTowner routes used, e.g. "X1,X5"
  const ttoken = String(body.ttoken || "").slice(0, 64) || null;  // per-trip token for share matching
  const device = String(body.device || "").slice(0, 12) || null;  // mobile | tablet | desktop
  const refHost = String(body.ref_host || "").slice(0, 100) || null;      // referring host or direct/internal
  const utmSrc  = String(body.utm_source || "").slice(0, 60) || null;
  const utmMed  = String(body.utm_medium || "").slice(0, 60) || null;
  const utmCamp = String(body.utm_campaign || "").slice(0, 80) || null;
  const failReason = String(body.fail_reason || "").slice(0, 24) || null; // no_route diagnosis
  // Typed origin/destination and their coordinates — only kept for a failed
  // search (unmet demand), so we can see and map the real places people wanted.
  // Never stored for a successful trip.
  const toInt  = (v) => (v == null || v === "" || !isFinite(+v)) ? null : Math.round(+v);
  const toNum  = (v) => (v == null || v === "" || !isFinite(+v)) ? null : +v;
  const failOnly = (v) => result === "ok" ? null : v;
  const oTyped = failOnly(String(body.origin_typed || "").slice(0, 160) || null);
  const dTyped = failOnly(String(body.dest_typed   || "").slice(0, 160) || null);
  // Raw keystrokes the user actually entered (before the geocoder relabeled them)
  // — kept for failed searches only, to compare against the geocoder's label.
  const oInput = failOnly(String(body.origin_input || "").slice(0, 160) || null);
  const dInput = failOnly(String(body.dest_input   || "").slice(0, 160) || null);
  const oLat = failOnly(toNum(body.origin_lat)), oLon = failOnly(toNum(body.origin_lon));
  const dLat = failOnly(toNum(body.dest_lat)),   dLon = failOnly(toNum(body.dest_lon));
  // O'Hare terminal labels — safe to keep on any trip (they name a terminal, not
  // a home address), so we can see which terminal riders choose.
  const oTerm = String(body.origin_terminal || "").slice(0, 60) || null;
  const dTerm = String(body.dest_terminal   || "").slice(0, 60) || null;
  // How the rider reaches the stations: walk (both ends), bike_there (bike to the start, park, walk off the train) or
  // bring_bike (bike at both ends); walk25 is reserved for the planned 25-minute walk toggle. Anything else -> null.
  const accessMode = ACCESS_MODES.has(String(body.access_mode || "")) ? String(body.access_mode) : null;
  await env.DB.prepare(
    "INSERT INTO trips (created_at, origin, destination, slice, today_min, scenario_min, cid, source, result, transfers_today, transfers_scenario, x_route, ttoken, device, ref_host, utm_source, utm_medium, utm_campaign, fail_reason, origin_walk_min, dest_walk_min, origin_typed, dest_typed, origin_input, dest_input, origin_lat, origin_lon, dest_lat, dest_lon, origin_terminal, dest_terminal, access_mode) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
  ).bind(
    new Date().toISOString(), origin, dest, slice,
    toInt(body.today_min), toInt(body.scenario_min), cid, source, result,
    toInt(body.transfers_today), toInt(body.transfers_scenario), xroute,
    ttoken, device, refHost, utmSrc, utmMed, utmCamp,
    failReason, toInt(body.origin_walk_min), toInt(body.dest_walk_min),
    oTyped, dTyped, oInput, dInput, oLat, oLon, dLat, dLon, oTerm, dTerm, accessMode
  ).run();
  return json({ ok: true }, 200, cors);
}

/* ---- cab ride play events ---------------------------------------------- */
// The cab ride page (cabride/app.js) sends these with navigator.sendBeacon, as text/plain so there's no preflight; the
// browser ignores the reply. Only the allowed origins' events are kept, and only known events.
const PLAY_EVENTS = new Set(["play", "progress", "arrive360", "jump360", "continue", "end", "replay", "chapter", "stop", "platform", "erie", "wards"]);
async function handlePlay(request, env, cors) {
  const allowed = (env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim());
  if (allowed.indexOf(request.headers.get("Origin") || "") === -1) return new Response(null, { status: 204, headers: cors });
  let body;
  try { body = JSON.parse(await request.text()); } catch { return json({ error: "bad json" }, 400, cors); }
  const event = String(body.event || "");
  if (!PLAY_EVENTS.has(event)) return json({ error: "unknown event" }, 400, cors);
  const str = (v, n) => String(v == null ? "" : v).slice(0, n) || null;
  const t = body.t == null || !isFinite(+body.t) ? null : Math.round(+body.t * 100) / 100;
  await env.DB.prepare(
    "INSERT INTO cabride_events (created_at, event, detail, t, sid, cid, video, device, ref_host, utm_source, utm_medium, utm_campaign) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
  ).bind(
    new Date().toISOString(), event, str(body.detail, 80), t, str(body.sid, 64), str(body.cid, 64), str(body.video, 40),
    str(body.device, 12), str(body.ref_host, 100), str(body.utm_source, 60), str(body.utm_medium, 60), str(body.utm_campaign, 80)
  ).run();
  return new Response(null, { status: 204, headers: cors });
}

/* ---- share page (per-trip og: tags) ------------------------------------ */
function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}
function handleShare(url) {
  const p = url.searchParams;
  const ol = p.get("ol") || "Origin", dl = p.get("dl") || "Destination";
  const td = p.get("td"), xd = p.get("xd");
  const title = `${ol} → ${dl}`;
  const desc = (td && xd)
    ? `${td} min today vs. ${xd} min with the CrossTowner tunnel + Red Line Extension.`
    : "Compare a Chicago rail trip today vs. with the CrossTowner tunnel.";
  const ogImg = `${url.origin}/og?${p.toString()}`;
  const planner = `${PLANNER_URL}?${p.toString()}`;
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>${esc(title)}</title>
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${esc(ogImg)}">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${esc(ogImg)}">
<meta http-equiv="refresh" content="0; url=${esc(planner)}">
</head><body>Opening the CrossTowner trip planner&hellip;
<a href="${esc(planner)}">Continue</a></body></html>`;
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}

/* ---- generated preview image (1200x630 png) ---------------------------- */
// satori renders the markup as pseudo-HTML but does NOT decode entities, so we
// only strip angle brackets (to avoid breaking the parse) and keep &, ', "
// as literal characters.
function ogtext(s) { return String(s).replace(/[<>]/g, ""); }
function handleOg(url) {
  const p = url.searchParams;
  const ol = ogtext(p.get("ol") || "Origin"), dl = ogtext(p.get("dl") || "Destination");
  const td = p.get("td"), xd = p.get("xd");
  const saved = (td && xd) ? Math.max(0, parseInt(td, 10) - parseInt(xd, 10)) : null;
  // satori requires display:flex on any element with multiple children.
  // satori (workers-og) does NOT decode HTML entities in text nodes, so use
  // literal Unicode characters (·, →) rather than &middot;/&rarr;/&nbsp;.
  const markup = `
  <div style="display:flex;flex-direction:column;width:1200px;height:630px;padding:64px;background:#0B7285;color:#ffffff;font-family:sans-serif;justify-content:space-between">
    <div style="display:flex;font-size:30px;opacity:0.85">CrossTowner Trip Planner · Build the Tunnel</div>
    <div style="display:flex;flex-direction:column">
      <div style="display:flex;font-size:60px;font-weight:700;line-height:1.1">${ol} → ${dl}</div>
      <div style="display:flex;font-size:38px;margin-top:28px;opacity:0.95">Today ${ogtext(td || "?")} min   →   With CrossTowner ${ogtext(xd || "?")} min</div>
      ${saved != null ? `<div style="display:flex;font-size:48px;font-weight:700;margin-top:16px;color:#9BE7F5">${saved} minutes faster</div>` : ""}
    </div>
    <div style="display:flex;font-size:26px;opacity:0.8">explore.buildthetunnelchicago.org</div>
  </div>`;
  return new ImageResponse(markup, { width: 1200, height: 630 });
}
