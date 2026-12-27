# rpm-under-l: the trail and plazas under the Red and Purple Lines, Lawrence Ave to Ardmore Ave

**Status: this is CTA's published design.** Construction is under way. CTA's page says it runs through the end of 2026; CTA's July 2025 release says
2026 to 2027. Notices show curbs and alley resurfacing in several blocks in November and December 2026. No source says what is finished.

## Sources

All are CTA's, already gathered in `../rpm-kit/private/` (not in git). Nothing outside MODELING.md's allowed list was used.

| File | Date | What the model took |
|---|---|---|
| pdf/PR_20251105_FinalReport_Rev03.pdf | November 2025 | Every outline and position (figures 45-79), sizes, materials, furniture, lights, plants, renderings |
| pdf/Final_Presentation_Boards.pdf | February 2025 | Board 1 viewed for the overall layout. The kit's pier positions come from these boards |
| notices/2026*.pdf | November 2026 | Which alleys are being rebuilt |

## How it was made

`refs/make-plan.py` holds positions read by eye off the report's ten plans. It fits each plan to the kit's piers, cuts the surfaces so none overlap,
leaves out what the stations draw, and writes `rpm-under-l-plan.js`. Rerun it if a station's outline or a pier moves (the command is in its header).
Bryn Mawr's outlines are in `refs/bryn-mawr-extent.json`; the other three stations' are in the script.

## The ten blocks

| Block | The plan shows | Built | Assumed |
|---|---|---|---|
| Lawrence to Ainslie | 1,800 sq ft dog park, 3 planters, 3 food trucks, 5 benches | All; dog park 1,827 sq ft | Fence height, truck details |
| Ainslie to Argyle | 2,600 sq ft playground, planter, 4 trucks, 5 benches | All; playground 2,503 sq ft | The play tower is a sketch of the Volo, not the product |
| Argyle to Winona | Open asphalt and stone, 2 groups of parking, planter, 2 benches | All; 20 stalls | Stall count, from the spacing of the lines |
| Winona to Foster | Fenced CTA facility on the east side, 2 groups of parking | All; 10 stalls | Fence 2.4 m high |
| Foster to Berwyn | Mostly crushed stone, parking on the west | All; 10 stalls | None beyond the general list |
| Berwyn to Balmoral | Market plaza, 2 planters, 2 benches | 4 tents, 10 tables, both planters and benches | Which stands are tents and which are tables |
| Balmoral to Catalpa | 1,500 sq ft fitness area, 4 planters, a bench | All; fitness area 1,450 sq ft | Equipment is sketched |
| Catalpa to Bryn Mawr | 4,000 sq ft dog park, 2 planters, a truck, 2 benches | All; dog park 3,702 sq ft | Dog blocks' colors follow figure 74 |
| Bryn Mawr to Hollywood | Crushed stone, trail, raised planter at Hollywood | All | Planter moved 1.7 m south, off the station's roadway |
| Hollywood to Ardmore | Stone plaza with market stands, raised planter | 6 tents, 6 tables, the planter | As at Berwyn |

## Notes

- **Assumed everywhere:** surface heights, cross streets' widths and crosswalks (scaled off the plans; none is on the plan at Ardmore), people, dogs,
  cars, colors of tents, 6 in curbs along the alleys. The report also speaks of curbs round the crushed stone; its plans don't show them, so they aren't drawn.
- **Levels:** paving is 0.10-0.12 above the street and ramps over 2.8 m to each station's own sidewalk (Lawrence 0.12, Argyle 0.06, Berwyn 0.14,
  Bryn Mawr 0.12).
- **Not drawn by default:** the stormwater tanks and the columns' clearance circles, which nothing marks on the ground. `clearances: true` outlines them.
- **No synthetic turf:** neither the plans nor the report's text assigns any.
- **South of Lawrence Ave** the plan has nothing, so nothing is drawn there.
- **Notices:** the six from November 2026 agree with the plan's alleys and curbs.
- Position is good to the piers' 3.5 to 5 m along the line. 149,168 triangles, 46 materials. The food trucks were rebuilt on 2026-12-26 (Steven: "needs improved"): step vans with an open hatch, a cook, an awning and made-up names; none is a real business. The planting was thinned about 20% to stay within 150,000 triangles.
