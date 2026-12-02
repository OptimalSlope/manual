# Screenshot provenance

**Current captures, 2 December 2026:** see
`assets/block-model-export/README.md` for the Release capture sources and
`capture-map.mjs` for measured controls. The guide now uses the supplied Harriet
CBF and Stress_McLaughlin, including the current grouped export panel,
coordinate editor, drawing controls and warnings. The notes below are historical
provenance for the superseded captures; they do not describe the current guide.

## Historical captures

All captures are genuine WPF app views. They are copied unchanged from existing
frontend development/test captures or supplied app screenshots. Annotation
rectangles are defined in `assets/block-model-export/guide-data.mjs` in
original-image pixels. Captures are stored in `assets/block-model-export/screenshots`.

The workflow cards show input data using the complete user-supplied
`rock-layers-card.png`, `envelope-card.png` and `sections-card.png`, fitted
within the cards to preserve the whole model or section.

Actual 3D export examples appear at the end of each workflow. CSS crops show
combined rock layers from `rock-export-3d-current.png` at (590, 295, 760, 475),
the separate envelope from `imported-export-3d-current.png` at (625, 315, 600, 375),
and the grid from 2D sections in `plan-export-1000-current.png` at
(1060, 320, 960, 600). Source PNG pixels are unchanged. Each example links to
the complete original export screenshot.

Paths below are relative to the sibling `OptimalSlope_Frontend` repository.

| Draft image | Source |
| --- | --- |
| `export-start-current.png` | User-supplied current app capture `codex-clipboard-1184b22b-7916-488f-96b7-b4c635fdc1cc.png`. Replaces the earlier test capture; the obsolete mode-selector callout was removed. |
| `rock-workflow-current.png` | User-supplied export guide capture `codex-clipboard-a889d9fa-9ec2-4c9b-ae82-6a39be967d00.png` (1072 × 1092). |
| `rock-layer-setup-current.png` | User-supplied Model setup capture `codex-clipboard-7ca979b8-2f21-4462-af55-92ee5907c04b.png` (1547 × 1055). Replaces the earlier rock-layer test capture. |
| `rock-sectors-current.png` | User-supplied Sectors and sections capture `codex-clipboard-c71b8b63-4bce-4b84-a47d-774b62317072.png` (2560 × 1380). Four sectors within three combined rock layers, each with an assigned Ready section. |
| `rock-export-current.png` | User-supplied export capture `codex-clipboard-b13db8a0-4ed4-43d2-8c53-3136d4373881.png` (2560 × 1380). Same four-sector rock-layer example, with the preview coloured by sector. |
| `rock-export-3d-current.png` | User-supplied 3D rock-layer export `codex-clipboard-8331edb0-15e1-442d-94d9-793f47eb74c7.png` (1427 × 1147). Four sectors within three combined rock layers, coloured by slope angle; used at the end of that workflow. |
| `rock-layers-card.png` | User-supplied geological-volume image `codex-clipboard-4dc09847-f915-4879-bca9-d00e1c3edfaa.png` (1112 × 771). Used unchanged on the 3D rock layers workflow card. |
| `envelope-card.png` | User-supplied envelope and sector image `codex-clipboard-82e292b3-7e57-42f7-82c0-6716df7f0bdb.png` (1207 × 917). Used unchanged on the Separate ground envelope workflow card. |
| `sections-card.png` | User-supplied cross-section image `codex-clipboard-38d3caa3-9607-48fe-b7e2-a24681d8595c.png` (971 × 457). Used unchanged on the 2D sections only workflow card. |
| `section-assignment.png` | `tests/artifacts/sector-coverage-tests/run-c255727a895845a38eeea7ffa1a4e003/StratigraphySectorTests/assigned-section-plan.png` |
| `missing-results.png` | `tests/artifacts/sector-coverage-tests/run-4d7fc4faec4941fb9e016e2dca3dbb6c/BlankSectorAngleTests/blank-angle-warning.png` |
| `envelope-workflow-current.png` | User-supplied export guide capture `codex-clipboard-38a81fef-55a4-476e-8eae-8f524d981d33.png` (1072 × 1092). |
| `envelope-setup-current.png` | User-supplied Model setup capture `codex-clipboard-7fb12f98-fbdd-4037-ae6f-b29e1abc8085.png` (1547 × 1055). Replaces the earlier separate-envelope test capture. |
| `imported-sectors-current.png` | User-supplied sector-assignment capture `codex-clipboard-6a560cd7-c9d7-4310-b989-c14366a0dd5b.png` (1547 × 1055). Uses imported sectors with boundary extension enabled. |
| `imported-export-plan-current.png` | User-supplied final plan preview `codex-clipboard-1af0b247-50a5-4ed8-8045-15b68914e109.png` (1332 × 967). Ten selected sectors, section traces and angle coverage. |
| `imported-export-3d-current.png` | User-supplied final 3D preview `codex-clipboard-041241c9-22e8-4f3f-ba40-21869a36deb3.png` (1332 × 1062). Same ten-sector example, coloured by slope angle. |
| `plan-workflow-current.png` | User-supplied export guide capture `codex-clipboard-66b61d0f-42eb-4bbb-8f53-32b08c3a4db7.png` (1072 × 1092), with 2D sections only selected. |
| `plan-boundary-current.png` | User-supplied Model setup capture `codex-clipboard-1656972e-def3-43d1-bc02-eded930b2b51.png` (1547 × 1055). Closed XY outline and section trace, without a 3D ground volume. |
| `plan-sectors-current.png` | User-supplied sector setup capture `codex-clipboard-6f30667d-5412-41cf-a60e-96ee91a27a82.png` (1547 × 1055). S01 uses Case3_GroundModel1 with Ready results; S02 has no assigned section. |
| `plan-export-600-current.png` | User-supplied plan preview `codex-clipboard-b6ee6fbe-7b36-49bd-896b-d5be645b149c.png` (1332 × 967). Elevations 0–600 m, 3,647,880 blocks. |
| `plan-export-1000-current.png` | User-supplied 3D preview `codex-clipboard-d88bfc94-16a4-4f81-ad14-0dd885669aad.png` (2560 × 1380). Elevations 0–1000 m, 6,079,800 blocks. |
| `export-2d.png` | `tests/artifacts/block-model-2d/run-02bba0dbec234d2795cea85f2c1e8d0a/block-export-ui.png` — earlier 2D layout, disclosed in guide. |

The plan-boundary, sector-boundary and full 3D export views reuse the app captures
already stored in the manual's `assets/docs_images` directory.

The 3D rock-layer route uses the four current captures above from workflow choice
through final export. The selected rock layers together supply the outer ground
boundary; sector divisions are drawn or imported separately, and each sector may
contain several rock layers. The optional file list is partly scrolled in the
export capture, so only visible controls are highlighted and the text explains
where to find the remaining options. Other data routes retain their own captures.

The separate-envelope example uses the five current captures above. Here the
imported volumes represent sectors, and their Sector boundary role supplies the
sector divisions automatically through Use imported sectors. This is distinct
from geological volumes with the Rock layer role, where users draw or import
dividing lines. The existing `block-model-sector-export.png` shows the same
SUPERFICIE_DENSIDAD_GT0 example with ten sectors and 760,990 blocks; it remains
the reference for grid and output controls hidden by scrolling in the new
captures. Every highlight refers to a control visible in its source screenshot.

The 2D-sections-only workflow uses the five current plan-boundary captures above.
It creates a 3D block grid from a plan boundary, elevation range and section
assignments; it is separate from the single-section X/Z grid export. S02 is
unassigned throughout this example and therefore has blank angles. The 600 m
and 1000 m upper elevations are explicitly labelled because they change block
counts and angle coverage. Source pixels are preserved unchanged.

The main manual's `assets/docs_images/block-model-plan-export.png` is extracted at its original
2560 × 1380 resolution from page 8, Figure 6, of the user-supplied
`Dainius_Jenkus_Individual_Activity_Report_20_November_2026.pdf`. It shows the
plan-only export's elevation range, grey unassigned sector and No angle coverage.
The draft now uses the newer user-supplied captures, with highlights remapped to
their visible controls. The main manual asset is unchanged.

The report's main export, plan-boundary setup, boundary-editing and ALM2 input
images were compared by pixel hash with the existing manual assets. They match
those assets, so no replacement or recompression was needed. The sector-setup
image on page 3 shows unassigned sectors; it does not replace the existing
Ready-section capture used for assignment instructions.
