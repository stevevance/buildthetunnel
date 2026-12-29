/*
 * The joined ride's one set of credits (Steven, 2026-12-26): the other two films' final graphic, with all three films' credit lines.
 */
export const FADE = 2, CREDITS = 9;                                // seconds: to black, then the credits, which begin just before it's full
export function createCredits({ ctx, width, height, smooth, logos, from }) {   // from: when the fade begins, in film seconds
  const DURATION = from + FADE - 0.1 + CREDITS;
  const draw = (t) => {
    const fade = smooth((t - from) / FADE), tc = t - (DURATION - CREDITS), K = width / 1280, credit = smooth(tc / 0.6); if (fade <= 0) return;
  ctx.save(); ctx.fillStyle = `rgba(0,0,0,${fade})`; ctx.fillRect(0, 0, width, height);
  // Three sections, well apart, set on a left margin rather than centred, each sliding in in turn:
  // the campaign (name, site, logos to the right), who made the planner and this film, and the
  // credits for the voice and the map. The last two hang from a label column on the left.
  const SANS = "Helvetica, Arial, sans-serif";
  const BLUE = "#a8dcff", RED = "#f72f3a";                  // the CrossTowner logo's own blue and red
  const LEFT = 96 * K, RIGHT = width - 96 * K, COL = 420 * K;   // margins, and where the content column starts
  const slide = (delay) => { const u = Math.min(Math.max((tc - delay) / 0.7, 0), 1); return 1 - (1 - u) ** 3; };   // 0..1, easing out
  const text = (str, x, y, font, color, spacing = 0) => {
    ctx.font = font; ctx.fillStyle = color; ctx.letterSpacing = `${spacing * K}px`; ctx.fillText(str, x, y); ctx.letterSpacing = "0px";
  };
  const rule = (y, delay, alpha) => {                          // a line drawn across from the left margin to the right
    const g = slide(delay), x1 = LEFT + (RIGHT - LEFT) * g;
    if (g <= 0) return;
    ctx.globalAlpha = credit * alpha * Math.min(1, g * 3);
    ctx.strokeStyle = BLUE; ctx.fillStyle = BLUE; ctx.lineWidth = 2.5 * K; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(LEFT, y * K); ctx.lineTo(x1, y * K); ctx.stroke();
  };
  // the tunnel, faintly, off to the right behind the logos: rings that keep coming, as they did all ride
  ctx.globalAlpha = credit; ctx.lineWidth = 1.5 * K;
  for (let i = 0; i < 9; i++) {
    const u = ((i + tc * 0.22) % 9) / 9, r = (30 + 900 * u * u) * K;
    ctx.strokeStyle = `rgba(159,216,255,${(0.12 * (1 - u) + 0.015) * Math.min(1, u * 4)})`;   // the smallest rings stay out of the logos' way
    ctx.beginPath(); ctx.ellipse(1062 * K, 214 * K, r, r * 0.92, 0, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.textBaseline = "middle";
  // 1. the campaign
  {
    const g = slide(0.1), dx = (g - 1) * 40 * K;
    ctx.globalAlpha = credit * g; ctx.textAlign = "left";
    text("CrossTowner", LEFT - 4 * K + dx, 172 * K, `800 ${92 * K}px ${SANS}`, "#fff");
    text("#BuildTheTunnel", LEFT - 4 * K + dx, 268 * K, `800 ${92 * K}px ${SANS}`, RED);
    // the official site, as a button
    ctx.font = `700 ${27 * K}px ${SANS}`; const url = "buildthetunnelchicago.org", wu = ctx.measureText(url).width + 56 * K, hu = 52 * K;
    ctx.fillStyle = BLUE; ctx.beginPath(); ctx.roundRect(LEFT + dx, 356 * K - hu / 2, wu, hu, hu / 2); ctx.fill();
    text(url, LEFT + 28 * K + dx, 357 * K, `700 ${27 * K}px ${SANS}`, "#06202e");
    if (logos) {                                               // the campaign's own marks, from buildthetunnelchicago.org, on the right margin
      const gl = slide(0.45), H = 104 * K, cap = `500 ${13 * K}px ${SANS}`;
      ctx.globalAlpha = credit * gl; ctx.textAlign = "right";
      [[logos.crosstowner, "CrossTowner Regional Rail", 150], [logos.starline, "Star:Line Chicago", 310]].forEach(([im, name, y]) => {
        const w = H * im.width / im.height, x = RIGHT - w + (1 - gl) * 40 * K;
        ctx.drawImage(im, x, y * K - H / 2, w, H);
        text(name, RIGHT + (1 - gl) * 40 * K, y * K + H / 2 + 16 * K, cap, "rgba(255,255,255,0.72)");
      });
    }
  }
  rule(432, 0.9, 1);
  // 2. who made the planner and the film
  {
    const g = slide(1.2), dx = (g - 1) * 30 * K;
    ctx.globalAlpha = credit * g; ctx.textAlign = "left";
    text("TRIP PLANNER + VIDEO", LEFT + dx, 474 * K, `600 ${13 * K}px ${SANS}`, "rgba(255,255,255,0.62)", 2.6);
    text("Steven Vance", COL + dx, 470 * K, `700 ${26 * K}px ${SANS}`, "#fff");
    text("explore.buildthetunnelchicago.org", COL + dx, 503 * K, `600 ${18 * K}px ${SANS}`, BLUE);
  }
  rule(542, 1.8, 0.45);
  // 3. what the film is made from: the voice, the maps and data, the software, and what its look draws on
  {
    const g = slide(2.1), dx = (g - 1) * 30 * K;
    ctx.globalAlpha = credit * g; ctx.textAlign = "left";
    text("CREDITS", LEFT + dx, 580 * K, `600 ${13 * K}px ${SANS}`, "rgba(255,255,255,0.62)", 2.6);
    const font = `400 ${13.5 * K}px ${SANS}`, dim = "rgba(255,255,255,0.7)";
    [["Announcements: Apple text to speech (macOS voice “Zoe”)",
      "Buildings, streets and maps © OpenStreetMap contributors",
      "Drawn with three.js; preview tooling: HyperFrames",
      "Trip times: CrossTowner Trip Planner (Conveyal R5)",
      "Jobs: U.S. Census LODES 2023; stops: Metra and CTA GTFS",
      "Station art: Art Institute of Chicago (public domain)"],
     ["Heights: Illinois State Geological Survey LiDAR, 2022",
      "Aerials: Cook County, 2025; street views: Mapillary",
      "Fire stadium videos: Omni, Devodare_Chicago (YouTube)",
      "Music, ccmixter.org: “Warm Vacuum Tube” by Admiral Bob",
      "(feat. starfrosch), CC BY 3.0; “This Time With Soul!”",
      "by laerlooper, CC BY 2.5"]]
      .forEach((lines, c) => lines.forEach((l, i) => text(l, (c ? 810 : COL / K) * K + dx, (578 + i * 22) * K, font, dim)));
  }
    ctx.restore();
  };
  return { draw, duration: DURATION };
}
