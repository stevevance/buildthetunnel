- **Damen Green Line v2 (2026-12-08, droplet): heights from the LiDAR.** Re-measured the Lake St "L" from Cook County's
  2022 LiDAR (ISGS DSM less DTM, 55 sections every 6 m and both tracks every 3 m; `refs/damen-green-line/lidar-v2.py`
  and its output in the run's report): the top of rail is 6.45 m above Lake St (was 6.5), the ties 6.30 m, and the
  deep girders over Damen Ave top out at 7.3 m (was 7.5, assumed). The station (opened August 2024) isn't in the 2022
  flight. Cook County's imagery services (CookOrtho2025) timed out twice from the droplet, and Nearmap needs a login.
  So the platforms, canopies, hall, fins, bridge and north tower stay photo-scaled, now stacked on the measured rail
  (each 0.05 m lower). Still 1,876 triangles and 21 materials. GLB: `previews/damen-green-line/damen-green-line-v2.glb`.
  To do: add the v2 lines to `refs/damen-green-line/SOURCES.md`, and re-render still 3, which an exit stair blocks.
