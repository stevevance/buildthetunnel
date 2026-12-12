# Division/Orleans walkthrough: notes

The walkthrough is drawn in the cab-ride film's own scene (`../2026-11-24-cab-ride-hyde-rogers`), so the city, the L,
the station and tower (`assets/division-orleans.js`) and the buildings round it (`assets/division-orleans-area.js`) are
the film's. `walkthrough.mjs` holds the camera path, the extra people and the captions.

v2 (2026-12-11): 75 s (Steven: "speed up video to 1:15"; v1 ran 92.5 s), the whole path sped up evenly (`--length`).

| Shot | Seconds (v2) | Path |
|---|---|---|
| Partial orbit | 0-8 | 270 m out, 230 m up, a third of a turn clockwise, ending from the south-west |
| Down to the street | 8-20 | In over Division St from the west, landing by the north curb |
| Division St | 20-33 | Up onto the north sidewalk, under the L (a look up at the deck), past the blade sign to the CTA door |
| The station house | 33-40 | Past the coffee bar and the Ventra machines, through the fare gates, across the paid side |
| Under the L | 40-49 | The level passage west to the hall at the stair's foot |
| Up to the platform | 49-64 | The U stair (turning round on the landing toward the L), across the upper landing |
| Southbound | 64-75 | North up the west platform, then a turn round to look south along it |

## Render

```
cd brag-output/2026-12-11-division-orleans
node walkthrough.mjs ../2026-11-24-cab-ride-hyde-rogers <frames-dir>                 # 720p, 30 fps, 75 s
node walkthrough.mjs ../2026-11-24-cab-ride-hyde-rogers <stills-dir> --at 40,61,92    # stills at those seconds
node walkthrough.mjs ../2026-11-24-cab-ride-hyde-rogers x --keys                      # the keys' times
ffmpeg -framerate 30 -i <frames-dir>/f%05d.jpg -i ~/Music/CCmixter/airtone_-_reNovation_1.mp3 \
  -filter_complex "[0:v]drawtext=fontfile=/System/Library/Fonts/Helvetica.ttc:text='Music\: \"reNovation\" by airtone (ccmixter.org), CC BY 3.0':fontsize=16:fontcolor=white@0.85:box=1:boxcolor=black@0.45:boxborderw=6:x=w-tw-24:y=h-th-20:enable='gte(t,68)',format=yuv420p[v];[1:a]atrim=0:75.03,afade=t=in:d=1.5,afade=t=out:st=71.5:d=3.5,volume=0.8[a]" \
  -map "[v]" -map "[a]" -c:v libx264 -crf 19 -preset slow -c:a aac -b:a 160k -shortest -movflags +faststart division-orleans-walkthrough-v2-720.mp4
```

The 720p frames take about 70 s on the Mac (GPU Chrome). For 1080p, add `--size 1920x1080` and double the credit's
`fontsize`. For another length, pass `--length` and update `atrim`, the fades and the credit's start.

## Choices

- The station house stays in the tower (Steven, 2026-12-11), not on PD 136's easement south of Division.
- The people stand: `assets/people.js` has no walk cycle, and sliding figures look worse than still ones.
- Captions are drawn into each frame by `walkthrough.mjs` (the `CAPS` list); the music credit by ffmpeg.
- Music: "reNovation" by airtone, https://ccmixter.org/files/airtone/60674, CC BY 3.0 (in `~/Music/CCmixter/CREDITS.txt`).
- "L", not "el", in anything the viewer sees (Steven, 2026-12-11).

## Checking the model

From the film's folder: `node tools/scene-lint.mjs --station Division/Orleans --query walkthrough --confirm-flicker
[--shots <dir>]` (about 90 s). It reads the check area the model declares (division-orleans.js, `root.userData.lintArea`),
and `--query walkthrough` loads this video's people too. Issues there are given in the model's own frame.
