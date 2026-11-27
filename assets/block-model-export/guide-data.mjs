export const images = {
  start: { base: 'tour', file: 'export-start-current.png', width: 1332, height: 967, caption: 'Export block model · before sector setup' },
  rockWorkflow: { base: 'tour', file: 'rock-workflow-current.png', width: 1072, height: 1092, caption: 'Export guide · 3D rock layers workflow' },
  rocks: { base: 'tour', file: 'rock-layer-setup-current.png', width: 1547, height: 1055, caption: 'Model setup · rock layers define the outer ground boundary' },
  rockSectors: { base: 'tour', file: 'rock-sectors-current.png', width: 2560, height: 1380, caption: 'Sectors and sections · four sectors within the combined rock layers' },
  rockExport: { base: 'tour', file: 'rock-export-current.png', width: 2560, height: 1380, caption: 'Block model export · combined rock layers, assigned sections and angle coverage' },
  rock3d: { base: 'tour', file: 'rock-export-3d-current.png', width: 1427, height: 1147, caption: '3D block model · combined rock layers coloured by slope angle' },
  rockLayersCard: { base: 'tour', file: 'rock-layers-card.png', width: 1112, height: 771, caption: '3D rock layers · closed geological volumes' },
  envelopeCard: { base: 'tour', file: 'envelope-card.png', width: 1207, height: 917, caption: 'Separate ground envelope · enclosing volume and existing sectors' },
  sectionsCard: { base: 'tour', file: 'sections-card.png', width: 971, height: 457, caption: '2D sections only · cross-section geometry and optimised profile' },
  envelopeWorkflow: { base: 'tour', file: 'envelope-workflow-current.png', width: 1072, height: 1092, caption: 'Export guide · separate ground envelope' },
  envelope: { base: 'tour', file: 'envelope-setup-current.png', width: 1547, height: 1055, caption: 'Model setup · separate ground envelope and imported sector volumes' },
  importedSectors: { base: 'tour', file: 'imported-sectors-current.png', width: 1547, height: 1055, caption: 'Sectors and sections · automatic divisions from imported sector volumes' },
  importedPlan: { base: 'tour', file: 'imported-export-plan-current.png', width: 1332, height: 967, caption: 'Export preview · ten imported sectors and assigned section traces' },
  imported3d: { base: 'tour', file: 'imported-export-3d-current.png', width: 1332, height: 1062, caption: 'Export preview · the same ten sectors coloured by slope angle in 3D' },
  planWorkflow: { base: 'tour', file: 'plan-workflow-current.png', width: 1072, height: 1092, caption: 'Export guide · 2D sections only' },
  plan: { base: 'tour', file: 'plan-boundary-current.png', width: 1547, height: 1055, caption: 'Model setup · plan boundary without a 3D ground model' },
  planSectors: { base: 'tour', file: 'plan-sectors-current.png', width: 1547, height: 1055, caption: 'Sectors and sections · S01 assigned, S02 without a section' },
  planPreview: { base: 'tour', file: 'plan-export-600-current.png', width: 1332, height: 967, caption: 'Plan preview · elevation range 0–600 m', note: 'This plan capture uses an upper elevation of 600 m. The 3D capture uses 1000 m, so the block counts and angle coverage differ.' },
  boundaries: { base: 'docs', file: 'block-model-define-sectors.png', width: 1667, height: 1115, caption: 'Sectors and sections · drawing a dividing boundary' },
  assignments: { base: 'tour', file: 'section-assignment.png', width: 1250, height: 850, caption: 'Sectors and sections · assigned optimised section' },
  main: { base: 'docs', file: 'block-model-sector-export.png', width: 2560, height: 1368, caption: 'Block model export · block dimensions, coverage and output files' },
  planExport: { base: 'tour', file: 'plan-export-1000-current.png', width: 2560, height: 1380, caption: '3D preview · plan boundary and elevation range 0–1000 m' },
  warning: { base: 'tour', file: 'missing-results.png', width: 600, height: 420, caption: 'Export with blank slope angles? · actual app warning' },
  section: { base: 'tour', file: 'export-2d.png', width: 1040, height: 680, caption: '2D section export · earlier app layout', note: 'This genuine 2D capture uses an earlier layout. The current mode is called “2D section grid”; coordinate options are now “Block Model coordinates (local)” and “Cross-section coordinates”.' }
};

const control = (label, description, image, rect) => ({ label, description, image, rect });

export const sourceChoices = [
  { source: 'rocks', title: '3D rock layers', description: 'Closed rock-layer volumes define the ground boundary. Draw or import sector divisions.', image: 'rockLayersCard', rect: [0, 0, 1112, 771] },
  { source: 'envelope', title: 'Separate ground envelope', description: 'One closed volume defines the ground boundary. This example uses existing sector volumes.', image: 'envelopeCard', rect: [0, 0, 1207, 917] },
  { source: 'plan', title: '2D sections only', description: 'Use section results with a plan boundary and elevation range. No 3D ground volume is needed.', image: 'sectionsCard', rect: [0, 0, 971, 457] }
];

const exportExamples = {
  rocks: { image: 'rock3d', rect: [590, 295, 760, 475], description: 'The exported grid follows the combined rock-layer volume. Colours show the slope angles from the assigned section results.' },
  envelope: { image: 'imported3d', rect: [625, 315, 600, 375], description: 'The exported grid covers the separate ground envelope, using the section results assigned to its sectors.' },
  plan: { image: 'planExport', rect: [1060, 320, 960, 600], description: 'The plan boundary and elevation range define this grid. Grey blocks in the unassigned sector have no slope angle.' }
};

export function modelSetup(source) {
  if (source === 'plan') return [
    control('Export area', 'Select Plan boundary (no 3D ground model). The closed XY outline defines the horizontal export area. Closed 3D polylines are projected into plan; their Z values do not define a ground surface.', 'plan', [31, 366, 497, 41]),
    control('Import or draw the outline', 'Use Import closed boundary DXF or Draw outer boundary. Choose one method and use the section traces as references. Keep the outline in metres and the same model coordinates as your sections.', 'plan', [31, 465, 458, 42]),
    control('Boundary vertices and Update plan', 'Alternatively, enter or edit the boundary vertices as X, Y pairs in metres, then click Update plan. Check the resulting closed outline in the preview.', 'plan', [31, 653, 497, 208]),
    control('Next: define sectors', 'Review the outline and continue to divide the area into sectors and assign sections. You will set the lower and upper elevations after applying the sectors.', 'plan', [1333, 987, 179, 42])
  ];
  if (source === 'envelope') return [
    control('Export area', 'Choose Use a separate model envelope. The envelope defines the total ground volume and its outer boundary.', 'envelope', [31, 366, 476, 41]),
    control('Model envelope — closed 3D volume', 'Select the closed volume enclosing the export area, including its top, sides and base. This example uses SUPERFICIE_DENSIDAD_GT0.', 'envelope', [31, 520, 476, 42]),
    control('Sector boundary role', 'For imported 3D volumes that already represent sectors, select Sector boundary as their object role. Their plan outlines define the sectors automatically. Use this role for sector volumes; geological units use Rock layer.', 'envelope', [307, 725, 173, 230]),
    control('Included sector volumes', 'Tick the sector volumes to include. This example contains ten sector volumes, with ZONE_N1 to ZONE_N4 visible; scroll the list to review the others.', 'envelope', [31, 713, 267, 254]),
    control('Next: define sectors', 'Continue to review the automatically created sectors and assign their sections. You do not need to draw or import dividing lines for this example.', 'envelope', [1333, 987, 179, 42])
  ];
  return [
    control('Export area', 'Choose Use selected rock layers. The selected closed rock-unit models together define the total ground volume and its outer boundary. No separate ground envelope is needed.', 'rocks', [31, 366, 497, 41]),
    control('Included rock layers', 'Tick the rock layers that together cover the volume you want to export. This example includes Fresh, Transitional and Kaolinised. Use closed 3D models in the same coordinate system.', 'rocks', [31, 617, 315, 189]),
    control('Object role', 'Keep Rock layer selected for each included geological unit. Contacts between rock layers do not automatically become sector divisions.', 'rocks', [349, 628, 173, 169]),
    control('Next: define sectors', 'Check the combined outer boundary in the preview, then continue. In the next screen, draw dividing boundaries or import dividing polylines from DXF to create sectors within this boundary.', 'rocks', [1333, 987, 179, 42])
  ];
}

export const warningStep = {
  title: 'Sectors Without Results', intro: 'The app shows this warning when sectors have no assigned section or no current optimisation results.',
  check: 'The specified above-crest angle does not fill a sector that has no optimisation results.',
  controls: [
    control('Affected sectors', 'Read the sector names, block counts and reasons. A sector may be unassigned, not run, or have results that are out of date.', 'warning', [20, 105, 560, 150]),
    control('Cancel', 'Cancel the export. Assign the correct section, fetch results, or rerun a section whose results are out of date.', 'warning', [307, 367, 85, 34]),
    control('Export with blank angles', 'Include these blocks with their coordinates, dimensions and sector numbers, but leave SlopeAng empty. A blank value is missing data, not 0°.', 'warning', [400, 367, 180, 34])
  ]
};

export function getSteps(mode = '3d', source = 'rocks') {
  if (mode === '2d') return [
    { label: 'Section', title: 'Select the Section and Open Its Grid Export', intro: 'Select the required section, fetch its results, and open Simulation → Optimisation results → Export 2D section grid.', check: 'This entry point opens the 2D grid directly. Confirm the selected section and its results are correct. No sector setup is required.', controls: [
      control('Selected section', 'Check the section name shown in the export window.', 'section', [20, 26, 240, 43]),
      control('2D section grid', 'The current app opens the 2D grid directly. This earlier capture shows a mode selector labelled 2D (X, Z); no mode selection is needed in the current window.', 'section', [20, 80, 400, 30])
    ] },
    { label: 'Block size', title: 'Set the Block Dimensions and Origin', intro: 'Enter X/Z block dimensions in metres and choose the grid origin.', check: 'The origin is a block corner. The exported coordinates are block centres.', controls: [
      control('X/Z block dimensions', 'Enter the width in X and height in Z. Smaller dimensions produce more blocks and a larger file.', 'section', [20, 150, 235, 60]),
      control('Automatic or custom origin', 'Use Automatic for the section bounds, or Custom position to enter another X/Z origin.', 'section', [20, 248, 400, 80]),
      control('Origin coordinates', 'Check the X/Z origin. With Automatic selected, these fields show the calculated values.', 'section', [20, 341, 400, 54])
    ] },
    { label: 'Coordinates', title: 'Choose the Coordinate System', intro: 'Choose how block-centre positions will be written to the CSV.', check: 'Match the coordinate system, origin and block dimensions of any model you plan to combine with this export.', controls: [
      control('Local coordinates', 'Block Model coordinates (local) treats the grid origin as zero. The earlier label shown here is Relative to Block Model axes.', 'section', [20, 438, 400, 40]),
      control('Section coordinates', 'Cross-section coordinates retains positions in the section coordinate system. The earlier label shown here is Relative to Ground Model axes. Rotated section coordinates are not global 3D coordinates.', 'section', [20, 486, 400, 40]),
      control('First block centre', 'Use the readout to check the first exported centre. It is half a block dimension from the origin on each axis.', 'section', [20, 559, 400, 57])
    ] },
    { label: 'Check and export', title: 'Check the Grid and Export', intro: 'Review the full grid and save the CSV when the extent and coordinates are correct.', check: 'Grey cells have no slope angle. Preserve empty slope-angle values as missing data.', controls: [
      control('Fit view', 'Restore the full grid view, then pan or zoom to inspect individual cells.', 'section', [957, 32, 75, 33]),
      control('Grid and blank angles', 'The 2D grid is rectangular. Elevations outside the optimised profile have blank angles; no above-crest or below-toe angles are assigned.', 'section', [551, 258, 354, 177]),
      control('Export CSV', 'Choose a file name and save location. The CSV columns are X, Z, dX, dZ and slope_angle.', 'section', [300, 629, 120, 34])
    ] }
  ];
  const isRocks = source === 'rocks';
  const isEnvelope = source === 'envelope';
  const exportImage = isRocks ? 'rockExport' : source === 'plan' ? 'planExport' : 'main';
  const exportRects = isRocks ? {
    dimensions: [30, 714, 438, 100], origin: [29, 833, 438, 40], centre: [24, 1148, 495, 78],
    files: [29, 1000, 290, 40], optional: [29, 1050, 439, 56]
  } : source === 'plan' ? {
    dimensions: [30, 544, 438, 100], origin: [29, 661, 438, 41], centre: [24, 1063, 495, 72],
    files: [29, 828, 290, 40], optional: [29, 881, 370, 133]
  } : {
    dimensions: [30, 614, 437, 100], origin: [29, 734, 435, 40], centre: [24, 1150, 495, 79],
    files: [29, 902, 290, 40], optional: [29, 951, 370, 133]
  };
  return [
    { label: 'Start', title: 'Open the Block Model Export', intro: 'On the main toolbar, open Export → Block model. No section selection is required.', check: 'Prepare or fetch results for the sections you intend to assign to sectors.', controls: [
      control('Define sectors…', 'Open the setup window to choose the export area, define sectors and assign optimised sections.', 'start', [31, 216, 150, 42]),
      control('Export guide… (optional)', 'For help choosing a workflow, open Export guide. You can also go directly through Define sectors.', 'start', [193, 216, 140, 42]),
      ...(isRocks ? [
        control('3D rock layers', 'If you opened the export guide, choose 3D rock layers to see the workflow for closed geological volumes.', 'rockWorkflow', [27, 206, 324, 254]),
        control('Select rock layers', 'From the guide, click Select rock layers to open Model setup. This reaches the same setup window as Define sectors.', 'rockWorkflow', [755, 1024, 169, 43])
      ] : isEnvelope ? [
        control('Separate ground envelope', 'If you opened the export guide, choose Separate ground envelope. This example has one enclosing ground volume and imported volumes that already represent sectors.', 'envelopeWorkflow', [361, 206, 325, 254]),
        control('Select a ground envelope', 'Open Model setup from the guide. You can also reach this setup through Define sectors.', 'envelopeWorkflow', [695, 1024, 229, 43])
      ] : [
        control('2D sections only', 'If you opened the export guide, choose 2D sections only when you have section results but no 3D ground volume. You will supply a plan boundary and an elevation range for the block model.', 'planWorkflow', [697, 206, 334, 254]),
        control('Import or draw a plan boundary', 'Open Model setup to define the outer XY boundary. This workflow exports a 3D block model using assigned 2D section results.', 'planWorkflow', [644, 1024, 280, 43])
      ])
    ] },
    { label: 'Export area', title: 'Choose the Export Area', intro: isEnvelope ? 'This example uses a separate ground envelope and existing sector volumes. Setting their role to Sector boundary lets the app create the sectors automatically. A separate envelope can also contain geological rock layers; in that case, keep their Rock layer role and draw or import sector divisions.' : source === 'plan' ? 'Use your 2D section results to populate sectors within a plan boundary. The boundary and an elevation range define the block grid without a 3D ground model.' : 'The selected rock layers together define the ground volume. Review which units are included before dividing it into sectors.', check: 'Use metres and the same model coordinate system for the geometry, sections and elevations.', controls: modelSetup(source) },
    { label: 'Sectors', title: isEnvelope ? 'Review the Imported Sectors and Assign Sections' : 'Define Sectors and Assign Sections', intro: isRocks ? 'Divide the combined ground volume into sectors, then assign a representative optimised section to each. Each sector may contain several rock layers.' : isEnvelope ? 'The app uses the imported sector volumes to create the divisions. Review them, decide whether to extend the boundaries to the ground volume, then assign an optimised section to each sector.' : 'Create sector boundaries, assign a representative optimised section to each, then apply the setup.', check: 'Each included sector needs the intended section and current results to export slope angles.', controls: isRocks ? [
      control('Draw boundary', 'Draw dividing boundaries in plan to split the outer ground boundary into sectors. Use this or the DXF import option below; you do not need both.', 'rockSectors', [30, 407, 147, 41]),
      control('Import dividing lines DXF…', 'Alternatively, import dividing polylines from DXF. Keep them in the same model coordinate system as the rock layers and sections.', 'rockSectors', [30, 460, 231, 42]),
      control('Optimised sections', 'Assign the section supplying slope angles for each sector. The example has four sectors, all with Ready results. Check the section traces in plan to confirm the assignments and crest-to-toe directions.', 'rockSectors', [143, 726, 377, 337]),
      control('Apply sectors', 'Apply the four-sector setup and return to the export window. The selected rock layers still define the outer ground volume.', 'rockSectors', [2394, 1312, 131, 43])
    ] : isEnvelope ? [
      control('Use imported sectors', 'Check that Boundary method is Use imported sectors. The divisions come from the plan outlines of volumes assigned the Sector boundary role, so manual dividing lines are not required.', 'importedSectors', [31, 357, 476, 41]),
      control('Extend boundaries to ground volume', 'This example extends the detected dividing boundaries to the enclosing ground volume. Review the resulting sectors in plan; use Update boundaries after changing this option.', 'importedSectors', [31, 412, 466, 80]),
      control('Optimised sections', 'Assign the representative optimised section for every sector. The visible N1, N2 and N3 assignments have Ready results; scroll the list to check the remaining sectors. Use the plan traces to confirm the assigned sections and crest-to-toe directions.', 'importedSectors', [144, 638, 336, 262]),
      control('Apply sectors', 'Apply the sector divisions and section assignments, then return to the export window to set the common block grid.', 'importedSectors', [1380, 987, 132, 42])
    ] : [
      control('Draw boundary', 'Draw a dividing boundary within the outer plan outline. This example has two sectors. A single sector can also cover the entire export area.', 'planSectors', [31, 416, 147, 42]),
      control('Import dividing lines DXF…', 'Alternatively, import dividing polylines from DXF instead of drawing them. Use the same model coordinates as the plan boundary and sections.', 'planSectors', [31, 468, 231, 42]),
      control('Assign an optimised section', 'Choose the section supplying slope angles for each sector. Here S01 uses Case3_GroundModel1 with Ready results. Check its trace and crest-to-toe direction in plan.', 'planSectors', [144, 735, 356, 42]),
      control('Sector without a section', 'S02 has No section assigned. Assign a section with current results if it needs slope angles. If kept unassigned, its blocks export with blank angles after a warning.', 'planSectors', [144, 832, 356, 68]),
      control('Apply sectors', 'Apply the sectors, then set the lower and upper elevations and the block grid in the export window.', 'planSectors', [1380, 987, 132, 42])
    ] },
    { label: 'Block size', title: 'Set the Block Size and Origin', intro: source === 'plan' ? 'Set the elevation range, then a common block size and origin for all included sectors.' : 'Set a common block size and origin for all included sectors.', check: 'The block-model origin is a corner; exported positions are block centres.', controls: [
      ...(source === 'plan' ? [control('Lower and upper elevations', 'Enter the vertical limits in metres, using the same elevation reference as your sections. This 3D example uses 0–1000 m. Without a 3D ground surface, the grid may include air blocks.', 'planExport', [30, 374, 439, 98])] : []),
      control('Block dimensions', 'Enter positive X, Y and Z dimensions in metres. Smaller blocks give more detail and larger CSV files.', exportImage, exportRects.dimensions),
      control('Grid origin and coordinates', 'Expand this section to choose Automatic or Custom position and the exported coordinate system. The screenshot shows the section collapsed.', exportImage, exportRects.origin),
      control('First exported block centre', 'Check the readout after setting the origin and coordinates. Match the other block model if you will combine the files.', exportImage, exportRects.centre)
    ] },
    { label: 'Slope angles', title: 'Check the Preview and Slope Angles', intro: 'Review the selected sectors, their assigned sections and angle coverage before exporting.', check: 'Check counts as well as colours. Sectors without results have empty slope-angle values.', controls: isRocks ? [
      control('Sectors and assigned sections', 'Check the included sectors and their assigned sections. Here all four sectors are selected and have Ready results; scroll the sector list to review the remaining row.', 'rockExport', [30, 365, 439, 286]),
      control('Colour by', 'This preview is coloured by Sector to show the divisions. Sector colours identify sectors; use the Angle coverage summary below to check where the exported angles come from.', 'rockExport', [562, 182, 223, 42]),
      control('Plan / 3D and Fit view', 'Switch between the plan and 3D views to inspect the ground volume and sector boundaries. Keep Section traces visible to check the assigned sections.', 'rockExport', [2289, 129, 229, 44]),
      control('Angle coverage', 'Review the block counts for all exported sectors or select an individual sector. Optimised angles come from its section profile. Below the toe, the lowest bench angle is repeated; above the crest, the specified angle is used.', 'rockExport', [562, 1093, 1954, 134]),
      control('Above-crest angle', 'Expand Angle coverage on the left to set the angle above the crest. This does not supply angles to a sector with no optimised profile.', 'rockExport', [29, 916, 438, 40])
    ] : isEnvelope ? [
      control('Sectors and assigned sections', 'Check the selected sectors and their assigned sections. The plan capture shows all ten sectors selected, with Ready results for the visible assignments. Scroll to review the remaining sectors.', 'importedPlan', [31, 381, 439, 281]),
      control('Plan view and section traces', 'In Plan view, choose Colour by Sector and keep Section traces visible. Check the sector divisions across the ground envelope and the direction of each assigned section.', 'importedPlan', [563, 191, 383, 42]),
      control('3D view', 'Switch to 3D to inspect the extent of the exported blocks. Fit view restores the full ground volume.', 'imported3d', [1065, 140, 226, 41]),
      control('Colour by slope angle', 'Choose Slope angle to inspect the exported angle values. These colours show angles rather than sector identities; use the colour scale below the model.', 'imported3d', [637, 191, 186, 42]),
      control('Angle coverage', 'Check the block counts for Optimised, Below toe and Above crest. Below the toe, the lowest bench angle is repeated. Above the crest, the specified angle is used. To change that angle, scroll the left panel down and expand Angle coverage.', 'imported3d', [563, 709, 728, 132])
    ] : [
      control('Sectors and assigned sections', 'Check the selected sectors and assignments. S01 has Ready results and S02 has no section assigned. Both are included here; S02 will have blank slope-angle values.', 'planPreview', [31, 125, 439, 195]),
      control('Plan view and section traces', 'Use Colour by Sector in Plan view to check the two divisions and the assigned section trace. This plan capture uses elevations 0–600 m; the following 3D capture uses 0–1000 m.', 'planPreview', [563, 191, 383, 42]),
      control('Plan / 3D and Fit view', 'Switch to 3D to inspect the full grid. With Colour by Slope angle, S02 is grey because it has no assigned profile. Fit view restores the full model extent.', 'planExport', [2289, 129, 229, 44]),
      control('Angle coverage', 'Optimised values come from the section profile. Below the toe, the lowest bench angle is repeated. Above the crest, the specified angle is used. The No angle count identifies blocks with missing slope-angle values; these are grey in the 3D view and export with SlopeAng empty.', 'planExport', [562, 927, 1955, 223]),
      control('Above-crest angle', 'Expand Angle coverage on the left to set the angle above the crest. The control is collapsed here. It only applies where an optimised profile exists and does not fill S02’s missing angles.', 'planExport', [29, 747, 438, 41])
    ] },
    { label: 'Export', title: 'Choose the Files and Export', intro: 'Choose the CSV layout and optional files, then save the export.', check: 'Preserve blank slope-angle values as missing data. They do not mean 0°.', showWarning: true, example: exportExamples[source], controls: [
      control('Combined CSV / CSV per sector', 'Write all selected sectors to one CSV, or a separate CSV for each sector. All files use the same block dimensions and origin.', exportImage, exportRects.files),
      control('Optional files', isRocks ? 'Select additional files if required. The outer plan boundary DXF is visible here; scroll down within the left panel to see the sector dividing-line DXF and Excel sector report options.' : 'Add the outer plan boundary DXF, sector dividing-line DXF or Excel sector report if required.', exportImage, exportRects.optional),
      control('Export CSV', 'Choose the file name and save location. If any included sectors lack results, the app asks whether to export their blocks with blank slope angles.', isEnvelope ? 'imported3d' : exportImage, isEnvelope ? [375, 997, 151, 42] : [375, 1295, 150, 43])
    ] }
  ];
}

export function focusFrame(image, rect, focused = true) {
  if (!focused) return { x: 0, y: 0, width: image.width, height: image.height };
  const [x, y, width, height] = rect;
  let cropWidth = Math.min(image.width, Math.max(width + 100, image.width * .3, (height + 80) * 1.6));
  const cropHeight = Math.min(image.height, Math.max(height + 80, cropWidth / 1.6));
  cropWidth = Math.min(image.width, Math.max(cropWidth, cropHeight * 1.6));
  return {
    x: Math.max(0, Math.min(image.width - cropWidth, x + width / 2 - cropWidth / 2)),
    y: Math.max(0, Math.min(image.height - cropHeight, y + height / 2 - cropHeight / 2)),
    width: cropWidth, height: cropHeight
  };
}
