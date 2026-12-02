# Block model export guide assets

The guide in Simulation Workflow uses `guide-data.mjs`, `capture-map.mjs`,
`guide.js`, `guide.css` and `_includes/block-model-export-guide.html`.
Legacy section anchors and the four-step 2D / six-step 3D navigation are retained.

The **Export area and common issues** reference opens to an illustrated overview.
`block-model-export-overview.html` and `overview.css` provide XY intersection
examples and illustrated answers with one-line summaries and native expandable
details. The six diagrams are schematic static inline SVG, distinct from the
actual UI screenshots below; the questions work without JavaScript.
Coordinate settings remain in the existing origin and coordinate reference sections.
Regenerate the diagram include with `node tools/generate-block-export-overview.mjs`.

## Screenshot provenance

The current UI screenshots were rendered from the actual WPF Release application
on 2 December 2026. They contain the shipped controls, not redrawn interface
mockups. PNGs contain the client area; highlight rectangles are browser overlays
measured from the same controls. The 3D camera was zoomed out to show the axes.

- **Rock/soil layers:** `slr_harriet_alm2.cbf`, supplied by the user. Fresh,
  Transitional and Kaolinised, four saved sectors and their saved optimisation
  results. The saved S03 outside-sector warning is intentionally visible and
  explained; the guide does not claim that assignment is valid.
- **Envelope:** `Stress_McLaughlin.cbf`. The real SUPERFICIE_DENSIDAD_GT0 envelope,
  ten imported sector volumes and saved section results. Roles and assignments
  were set in the in-memory document for this illustration.
- **Sections-only demonstration:** uses Harriet's real section geometry and
  saved results, with an in-memory XY outline and elevations −295 to 265 m.
  S04 is deliberately unassigned to illustrate blank-angle handling. Its plan
  and 3D captures use identical dimensions, boundaries and elevations.
- **2D:** Harriet's actual New_Slice_4_RS result and saved section properties.
- **Large-export warning:** the actual warning window rendered with a count of
  11,000,000 blocks; it does not represent a generated CSV.
- **Drawing grid:** actual popup content rendered separately so its Auto and
  Manual controls remain readable. Auto is 100 m; the manual illustration is 25 m.
- The three input-data card pictures are the previously supplied full model
  images; these remain unchanged.

Both source CBF files were opened for capture and checked with SHA-256
before and after. Neither was saved or modified, and no CBF or extracted result
JSON is included in this repository.

## Refresh and validation

The frontend's local capture harness writes PNGs and `capture-map.json` for each
route. Import a new capture directory with:

```text
node tools/refresh_block_export_captures.mjs <capture directory>
node --test tools/block-model-export.test.mjs tools/block-model-export-navigation.test.mjs
node --test tools/block-model-export-overview.test.mjs
bundle exec jekyll build
```

The importer copies PNGs unchanged and generates the measured control map.
Coordinate diagrams remain editable SVGs. Regenerate only the manual copies with
`python tools/generate_block_model_3d_diagrams.py --manual-only` and
`python tools/generate_block_model_2d_coordinates.py --manual-only`.
