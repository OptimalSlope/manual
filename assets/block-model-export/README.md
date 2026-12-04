# Block model export guide assets

The guide in Simulation Workflow uses `guide-data.mjs`, `capture-map.mjs`,
`guide.js`, `guide.css` and `_includes/block-model-export-guide.html`.
Legacy section anchors and the four-step 2D / six-step 3D navigation are retained.

Each stage pairs up to two consecutive instructions with a crop of their matching
screenshot. Numbering follows the original control order, including when a later
group returns to an earlier screenshot. Only that group's numbered highlights
appear in its crop. The enlargement dialog retains the full-window view.

Expandable help is attached to the relevant workflow step through `helpTopics`
in `guide-data.mjs`. `block-model-export-help.html` holds shared explanations;
the controller moves those same elements into the active step, retaining their
expanded state and stable link targets. Without JavaScript, the help remains
available after the static workflow instructions.

`block-model-sector-suitability.html` supplies the XY diagrams for the Sectors
step. `block-model-export-overview.html` keeps illustrated common questions below
the workflow, with one-line summaries and native expandable details. The six
diagrams are schematic static inline SVG, distinct from the actual UI screenshots
below; the questions work without JavaScript.
Regenerate the diagram include with `node tools/generate-block-export-overview.mjs`.

## Screenshot provenance

The current UI screenshots were rendered from the actual WPF Release application
on 2 December 2026, following frontend commit `170d2c0b`. They contain the shipped controls, not redrawn interface
mockups. PNGs contain the client area; highlight rectangles are browser overlays
measured from the same controls. The 3D camera was zoomed out to show the axes.

- **Rock/soil layers:** `slr_harriet_alm2.cbf`, supplied by the user. Fresh,
  Transitional and Kaolinised, four saved sectors and their saved optimisation
  results. The saved S03 outside-sector warning is intentionally visible and
  explained; the guide does not claim that assignment is valid.
- **Workflow navigation:** Model setup has no Export area dropdown. The measured
  Back control returns to workflow selection; the guide explains which selections
  are retained. The source table and examples use Object type.
- **Export toolbar:** the 3D Block model group is rendered from the shipped
  MainWindow XAML and toolbar styles. Its click handler is omitted in the isolated
  capture; the visual controls are unchanged. This small capture uses 192 dpi.
- **Envelope:** `Stress_McLaughlin.cbf`. The real SUPERFICIE_DENSIDAD_GT0 envelope,
  ten imported sector volumes and saved section results. Roles and assignments
  were set in the in-memory document for this illustration.
- **Sections-only demonstration:** uses Harriet's real section geometry and
  saved results, with an in-memory XY outline and elevations −295 to 265 m.
  S04 is deliberately unassigned to illustrate blank-angle handling. Its plan
  and 3D captures use identical dimensions, boundaries and elevations.
- **2D:** Harriet's actual New_Slice_4_RS result and saved section properties.
- **3D origin and coordinates:** recaptured from the same Release controls and
  Harriet plan setup at 192 dpi (2× density), producing a 1052 × 1406 PNG.
  Control rectangles use the same physical pixel scale. The full window and
  first-block values are retained; no image sharpening or UI redrawing is used.
- **2D origin and coordinates:** also captured at 192 dpi, using the same physical
  pixel scale for numbered highlights.
- **Coordinate diagrams:** the manual and app use the same metre-based PNGs,
  rendered from the editable SVG sources. Local and model dimensions both use
  metres. The app guide has only Origin and block size and Coordinate systems.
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
