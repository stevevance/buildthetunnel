# Mapillary images: license notes

Read 2026-12-02. Not used for any model so far. Steven wants these notes for possible future use; this is not approval.
Mapillary stays under "Ask Steven first" in `MODELING.md`. Not legal advice.

| Topic | What the terms say |
|---|---|
| Image license | CC BY-SA for other users' images "unless we indicate otherwise"; CC BY-NC-SA is possible, so check each image (section 3(b)). No version given; the OSM wiki says 4.0 |
| Commercial use | Allowed for developing products, services, maps, algorithms and datasets, and for client work, with safeguards against re-identifying or unblurring people (section 12) |
| Attribution | Images shown from our own servers, or data extracted by API or vector tiles: show the Mapillary logo and link back (section 11) |
| Access | Published interfaces only; API apps need a client ID; no unapproved scraping or extraction (sections 5, 11) |
| Privacy | No unblurring or re-identifying faces or plates (section 5) |
| OpenStreetMap, Overture | Using the images to contribute to either is expressly permitted (section 13) |
| 3D models, AI | No explicit ban. Section 5 bars derivative works of the "Mapillary Services"; how that applies to modeling from an image isn't stated |

## If Steven approves it for a model (our reading)

- Look at the images to model facts (doors, windows, materials) by hand. Don't use photo pixels as textures: that would
  make an adaptation, to be attributed and shared under CC BY-SA.
- Check each image's license. Don't commit images; any saved copy goes in the model's gitignored `private/`.
- In that model's `SOURCES.md`, give each image's link, creator, date and license, and credit "Street-level reference:
  Mapillary contributors (CC BY-SA)". If images come through the API, also decide on the section 11 logo and link.
- First check coverage and image dates at the site.

## Sources

- https://www.mapillary.com/terms (effective February 15, 2024). Re-read it before use.
- https://wiki.openstreetmap.org/wiki/Mapillary (secondary; last edited May 2, 2026).
- Not read (HTTP 403): https://help.mapillary.com/hc/en-us/articles/115001770409-Licenses. Confirm the version there.
