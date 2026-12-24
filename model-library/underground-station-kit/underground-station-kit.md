# Underground station kit

Textured side walls and platform benches, one model repeated in the film's four underground stations: Roosevelt,
Taylor/Clinton, Union Station and Randolph/Clinton. McCormick Place has its own design and doesn't use it.

**All assumed.** Nothing here comes from a plan of these stations: it's designed to go with the station boxes already in
`assets/cab-ride.js` (which are assumed too). No outside sources, photos or downloads were used.

## What it is

- **Walls**, in 15 m bays that count from the station's name boards:
  - a ribbed pier behind each name board: 11 vertical ribs, 24 cm wide, 50 cm apart, 8 cm deep, in the station's accent;
  - a field between piers: smooth where a painting hangs (nothing in relief within 45 cm of its frame), otherwise raised
    panels 1.5 m wide with 5 cm joints;
  - a dark stone base course (7.5 cm out) with a shadow gap over it, and a cornice at 5.5 m with a line of light under it;
  - pale terrazzo throughout. The strip from 2.12 to 2.90 m stays flat for the film's teal band, name boards and exit signs.
- **Bench groups** against the walls (second design, 2026-12-24; Steven on the first: the benches "look like ones that belong
  outdoors", the bins were too close and boring). After the Paris Metro's shell seats and Budapest M3's sculpted benches (`refs/SOURCES.md`):
  - a terrazzo ledge 34 cm high, its front leaning out to a rounded lip, with four molded shell seats in the station's color and three steel arms;
  - a backless terrazzo seat 45 cm high at one end, and a wheelchair space beside it marked only by a paler patch of floor;
  - 1.5 m from the ledge, two round bins, one in the seats' color and one charcoal, fluted like the walls' ribs, under floating steel caps.
  Nothing but the patch comes more than 0.70 m from the wall.
- No words, logos or signs.

## Using it

```js
import { buildStationWalls, buildStationBenches, benchSpots, KIT_ACCENTS } from "../model-library/underground-station-kit/underground-station-kit.js";
scene.add(buildStationWalls({ THREE, at, from, to, wall: 8.6, floor: 1.1, top: 6.0, boards, paintings, accent: KIT_ACCENTS[name] }));
scene.add(buildStationBenches({ THREE, at, spots: benchSpots({ first, before, also, keepOut }), wall: 8.6, floor: 1.1, accent: KIT_ACCENTS[name] }));
```

| Option | Meaning |
|---|---|
| `at(d, side, up)` | The film's placing function, returning `{ p, tan, right }`: the kit follows its curve and cant |
| `from`, `to`, `step` | The walls' ends along the track, and the longest straight piece (3 m, as the film's own walls) |
| `boards` | `d` of any one name board: the bays count from it |
| `paintings` | `[{ sg, d, w }]`: which wall (-1 left, 1 right), the centre, and the frame's width |
| `accent` | The ribs, armrests and one bin lid. `KIT_ACCENTS`: sage, terracotta, brass, slate blue |
| `first`, `before`, `every`, `also` | Benches under every `every`th board from `first` to `before`, and at each `d` in `also` |
| `keepOut` | `[{ sg, d, r }]`: people or things near the wall. A group moves up to 40 cm to clear them, or is left out |
| `bin`, `patch` | `false` leaves out the bins, or the wheelchair space's floor patch |

The kit draws the wall itself from `floor` to `top`, so the film's plain side wall is left out below 6.0 m when it's on. Build the benches
after the waiting crowd, so `keepOut` can hold it. It's on in the film; `?nokit` leaves it out.

## Counts

Bench groups are 2,814 triangles each since the second design. The table is the first design's (270 a group); the walls are unchanged.
A name board's group is left out where another is less than 7 m away, so there are fewer groups than below.

| | Walls | Benches | Station |
|---|---|---|---|
| Triangles | 9,910 (Randolph/Clinton 10,180) | 270 a group, 4,320 for 16 | 14,230 (14,500) |
| Meshes | 2 | 1 (instanced) | 3 |
| Materials | 1, shared | the same one | 1, with one 512 px texture |

## Checked and not checked (2026-12-24)

- Checked by calculation on the straight track: no relief on a painting or its label, none in the flat strip, all faces turned
  outward from the wall, at most 8.5 cm out, and every bench group at least 0.9 m from a painting's frame.
- Seen in the film (second design): stills at all four stations, from the platform's middle and from the cab. On the right wall the bins stand
  just in front of the painting's label.
- Not seen: the second design in motion.
