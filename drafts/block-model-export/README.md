# Block-model export visual guide

Manual: `/manual/pages/Tutorials/Workflow/#exporting-the-section-block-model`.
Standalone preview: `/manual/drafts/block-model-export/`.

The manual and preview share `_includes/block-model-export-guide.html`. The
controller, data, styles and screenshots live in `assets/block-model-export`.
This guide replaces the previous export task instructions in Simulation
Workflow; the origin, coordinate, CSV and other reference details remain below
it. Legacy export-section anchors remain available. The controller initializes
on direct page loads and GitBook page changes, without duplicate listeners.

Each stage shows all its instructions as one numbered list, followed by full
app screenshots with the same numbered highlights. No instructions are hidden
behind control buttons, and screenshots do not automatically change crops while
reading. Previous/Next moves between stages. Optional enlargement provides a
closer view of a highlighted control or the full window. Original image pixels
are retained unchanged; highlights and framing are browser overlays.

The guide begins with three picture cards for the available model data, before
the numbered steps. No 3D workflow is preselected; choosing a card reveals that
workflow from its first step and focuses the step heading. Cards remain above
the steps so users can change workflows, which restarts at step one. They use
input-data pictures, short descriptions and a visible selected badge.
Cards appear side by side on wider screens and stack on narrow screens. The
separate 2D Block Model mode opens its single-section instructions directly.

All three workflow cards use the supplied input-model images, fitted in full
within each card. The actual exported block-model screenshots appear at the end of
each 3D workflow's Export step, with a link to the full screenshot. CSS framing
makes the model prominent while preserving the original PNG pixels.

The 3D guide includes model-setup routes, section assignments, block dimensions,
angle coverage, output files and actual export warnings. All UI captures now use
the current Release, including the 2D export and separate coordinate editor.
See `assets/block-model-export/README.md` for current provenance.

The 3D rock-layer route now uses the supplied current screenshots throughout.
It explains how selected rock layers form the outer ground volume, how drawn or
DXF dividing lines create sectors within it, and how each sector receives an
optimised section. The same four-sector example continues into grid settings,
coverage checks and export. Define sectors opens the setup guide for a new
setup; Edit sectors opens the existing editor directly. The saved S03
outside-sector warning is visible and explained.

The separate-envelope example shows existing sector volumes assigned the Sector
boundary role. The app creates sectors from their plan outlines; this route uses
Use imported sectors and reviews boundary extension and section assignments,
without asking users to draw new divisions. Current plan and 3D export captures
show the same ten-sector example. Grid and output controls use the new Sectors,
Grid and Output grouping; origin settings open through Edit, and Additional
files starts collapsed.

The 2D-sections-only route uses the supplied current plan-boundary, sector and
export views. It explains that a plan boundary and elevation range define a 3D
block grid without a ground volume, so air blocks may be included. This example
uses Harriet's section geometry and results, with S04 deliberately unassigned.
Plan and 3D use the same −295 to 265 m range and block grid. Drawing illustrations
show two-corner rectangles, Undo/Finish/Cancel and adjustable drawing-grid
settings. The separate 2D Block Model mode covers one X/Z grid.

This guide does not edit a project or simulate exports. The illustrative grid,
sector drawings and example CSV from the first draft have been removed.

`tools/block-model-export.test.mjs` checks screenshot/control mappings, focused crop bounds,
full-window framing and the current workflow and warnings. Run with
`node --test tools/block-model-export.test.mjs`. The former draft test command
still works through a compatibility wrapper.

`tools/block-model-export-navigation.test.mjs` exercises workflow selection,
final examples, legacy anchors and GitBook navigation lifecycle using an
in-memory DOM fixture. Run both with
`node --test tools/block-model-export.test.mjs tools/block-model-export-navigation.test.mjs`.
