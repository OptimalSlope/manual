# ALM2 visual guide

The Properties page includes `_includes/alm2-guide.html`. Its controller and
data are in `assets/alm2-guide`, with the block-model guide's existing styles
and screenshot framing reused for consistency.

Five stages cover strengths, bedding orientation, transition angles, apparent
dip and Apply. The orientation choices show either geographic inputs or an
apparent dip entered for the section; the choice is retained in the dip-check
stage. Main-page screenshots remain fixed full captures, with numbered
highlights matching the instructions. Enlargement offers focused or full-window
views without editing the source images. Detailed definitions, the strength
table, section overrides and references remain below the guide.

The controller initializes on direct loads and GitBook page changes. Existing
ALM2 stage anchors select the matching stage, including the 3D/2D orientation
links. Plain instructions remain available without JavaScript.

## Screenshot sources

| Image | Source |
| --- | --- |
| `assets/docs_images/alm2-strength-orientation.png` | Existing manual app capture, also present on page 13 of the supplied 20 November 2026 activity report. |
| `assets/docs_images/alm2-transition-angles.png` | Existing manual app capture, also present on page 14 of that report. |
| `assets/docs_images/alm2-apparent-dip-preview.png` | Existing manual app capture, also present on page 15 of that report. |
| `assets/alm2-guide/screenshots/apparent-dip-input.png` | Copied unchanged from sibling frontend repository `tests/artifacts/alm2-build/alm2-checks-42e2703ec4bd4f738211bf66118c0222/alm2-inputs-local.png`. This capture uses the earlier Section dip label; the guide explicitly identifies the current Apparent dip label and explains that screenshot values are examples. |

Run `node --test tools/alm2-guide.test.mjs tools/block-model-export.test.mjs tools/block-model-export-navigation.test.mjs`.
The navigation checks use an in-memory DOM fixture; they do not verify visual
rendering in a browser. Build with `bundle exec jekyll build`.

The Check dip stage includes a live geographic apparent-dip preview with editable
true dip, bedding dip direction and section bearing, a bearing slider, direction
presets, and curve picking. The curve, plan and vertical views share the same
values. It follows `Alm2JsonExport.CalculateApparentDip`, including its vertical
bedding/parallel-section undefined case. The preview is for exploration; it does
not read or modify a project. Run `node --test tools/alm2-dip-preview.test.mjs`
for calculation and interaction checks.

The Transition angles stage also includes editable A1/B1 and A2/B2 fields and
sliders, shaded angular ranges, a symmetric comparison example and reset to the
screenshot values. Its normalized curve matches `Alm2JsonExport.TransitionFraction`.
Invalid or incomplete pairs hide the stale diagram and show the relevant
constraint. No stress-dependent shear strength or factor of safety is inferred
by the diagram. Run `node --test tools/alm2-transition-preview.test.mjs`.
