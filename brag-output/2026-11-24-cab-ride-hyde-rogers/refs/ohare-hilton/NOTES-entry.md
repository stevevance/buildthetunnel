## Hilton Chicago O'Hare Airport (`ohare-hilton`, Dev Map, droplet, 2026-12-13)

- `assets/ohare-hilton.js`: the 10-storey crescent hotel in the terminal core, built along its own curved centreline from
  OSM way 163500121 (223 m long, 17.6-19 m deep). 3,516 triangles, 9 materials, one 256 px canvas.
- y = 0 is the grade round the hotel, 197.6 m NAVD88. The roof is at 31.5 m (2022 DSM median 229.1 m), measured; the
  penthouse position comes from the DSM; the storeys, canopy sizes and grid are assumed from Commons photos.
- Drawn: the dark grid curtain wall, the lobby set back behind cream columns, the entrance canopy facing the terminals,
  the low garage-side canopy, stair towers, the parapet, the penthouse with red HILTON letters, rooftop units and masts.
- Not drawn: the parking garage, the ATS, the CTA station below, the roadways, the forecourt lot, people and cars.
- Options: `canopies`, `rooftop`. Lint: 0 issues. The stills come from a Node software renderer (no Chrome needed).
