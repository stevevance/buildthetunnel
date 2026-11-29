# RLE station drop-ins for the flyover film

Three ES modules that add a station's own parts to the RLE flyover film's station group: side platforms, canopies,
towers, stairs, the stationhouse, plazas, pylons, signs, trees and people. They leave out what the flyover draws itself:
the guideway deck, the tracks, the parapets and the piers. Each one is a port of the Cab ride's full model
(`../rle-103rd.js`, `../rle-111th.js`, `../rle-michigan.js`; the sources are in each file's header).

```js
import { addRle103rdStation, RLE_103RD_PLATFORM } from "./rle-drop-in/site-103rd.js";
addRle103rdStation(group, { THREE, K, dt });   // K = rleKit({ THREE }); likewise addRle111thStation, addRleMichiganStation
```

- **Frame:** the group's origin is on the RLE centre line at the station's `c`. x runs along the line toward its south end,
  z points to the right of travel and y is up from the ground. Platforms sit on `dt` (top of rail dt + 0.35, surface
  dt + 1.40), with inner edges at |z| 3.53 and outer edges at 7.93.
- **Options:** `train` (false) adds the stopped 8-car train; `vehicles` (true) adds the CTA buses; `people` (true) adds the crowds.
  `site-111th.js` also takes `streetX` (81.5), the x of 111th St's centre line.
- **Platform ends** (x), so the wide deck can be fitted to them. Since 2026-11-28 every platform is 520 ft (158.5 m), the
  FEIS length, still two side platforms (inner edges |z| 3.53, outer 7.93, unchanged): `RLE_103RD_PLATFORM` [-83.25, 75.25]
  (was [-68, 60]), `RLE_111TH_PLATFORM` [-91.3, 67.2] (was [-88.9, 67.2]), `RLE_MICHIGAN_PLATFORM` [-84, 74.5] (was
  [-67.5, 52.5]). **The flyover must lengthen its wide station deck to these** (plus a little at each end for the end walls);
  the towers at the platform ends moved with them. Canopies are unchanged (they follow the renderings).
- **Not drawn:** streets, sidewalks and the UP tracks. The flyover's imagery has those. The one exception is Michigan's new
  street north of the plaza, which isn't built yet.
