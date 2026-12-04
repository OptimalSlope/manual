import { captureImages } from './capture-map.mjs';

export const images = {
  ...captureImages, rock3d: captureImages.rockExport, main: captureImages.imported3d,
  rockLayersCard: { base: 'tour', file: 'rock-layers-card.png', width: 1112, height: 771, caption: 'Closed rock/soil-layer volumes' },
  envelopeCard: { base: 'tour', file: 'envelope-card.png', width: 1207, height: 917, caption: 'Separate envelope and existing sectors' },
  sectionsCard: { base: 'tour', file: 'sections-card.png', width: 971, height: 457, caption: 'Cross-section geometry and optimised profile' }
};

// Measure highlights from the actual Release controls, in screenshot pixels.
function rect(image, keys) {
  const items = (Array.isArray(keys) ? keys : [keys]).map(key => {
    const value = images[image].controls[key];
    if (!value) throw new Error(`Missing screenshot control ${image}/${key}`);
    return value;
  });
  const x = Math.min(...items.map(r => r[0])), y = Math.min(...items.map(r => r[1]));
  return [x, y, Math.min(images[image].width, Math.max(...items.map(r => r[0] + r[2]))) - x,
    Math.min(images[image].height, Math.max(...items.map(r => r[1] + r[3]))) - y];
}
const c = (image, keys, label, description, markerSide) => ({ image, rect: rect(image, keys), label, description, ...(markerSide ? { markerSide } : {}) });

export const sourceChoices = [
  { source: 'rocks', title: '3D layers', description: 'Closed rock/soil layers define the export volume. Draw or import sector divisions.', image: 'rockLayersCard', rect: [0, 0, 1112, 771] },
  { source: 'envelope', title: 'Block Model envelope', description: 'One closed volume encloses the export area. This example includes existing sector volumes.', image: 'envelopeCard', rect: [0, 0, 1207, 917] },
  { source: 'plan', title: '2D sections only', description: 'Define an XY outline and elevation range to export a 3D block model without a ground volume.', image: 'sectionsCard', rect: [0, 0, 971, 457] }
];
const exportExamples = {
  rocks: { image: 'rock3d', rect: rect('rock3d', 'BlockPreview3D'), description: 'Fresh, Transitional and Kaolinised define the combined volume. Colours show slope angles. Review the saved S03 outside-sector warning before exporting.' },
  envelope: { image: 'imported3d', rect: rect('imported3d', 'BlockPreview3D'), description: 'Ten imported sectors share one grid within SUPERFICIE_DENSIDAD_GT0. Grey X, Y and Z axes are separate from the angle colour scale.' },
  plan: { image: 'planExport', rect: rect('planExport', 'BlockPreview3D'), description: 'The XY outline and −295 to 265 m elevations define this grid. S04 is deliberately unassigned to demonstrate grey blocks with blank angles.' }
};

export function modelSetup(source) {
  if (source === 'plan') return [
    c('plan', 'importOuterBoundary', 'Import DXF', 'Import a closed outline in metres and the same model coordinates as the sections. This is an alternative to drawing.'),
    c('plan', ['drawOuterBoundary', 'drawRectangle'], 'Draw: Point by point or Rectangle', 'Use Point by point for a custom outline, or Rectangle for two opposite corners. Use section traces as references and position the outline to intersect the sections you intend to use.'),
    c('rectangleDrawing', ['plan', 'coordinates'], 'Live rectangle dimensions', 'Click the first corner and move the pointer to preview width and height in metres. Click the opposite corner to finish. Undo removes the first corner; Cancel restores the previous outline.'),
    c('plan', 'boundaryGridButton', 'Grid', 'Open Grid beside Fit view. Show grid starts on; Auto uses 100 m spacing. Snap to grid is optional and starts off. Use Fit view, wheel zoom and middle/right drag to adjust the view.'),
    c('drawingGridManual', ['boundaryGridMode', 'boundaryGridSpacing'], 'Manual grid spacing', 'Choose Manual and enter a positive spacing in metres. Snapping affects new drawn points; it does not move existing vertices or change block dimensions.'),
    c('plan', 'boundaryVertices', 'Boundary vertices', 'Alternatively, enter or edit X, Y pairs directly, then click Update plan and review the closed outline.'),
    c('plan', 'back', 'Back — change workflow', 'To use another workflow, click **Back** to return to the **Sector setup guide**. Choose your starting data again; object types, Use selections and the chosen envelope are retained.'),
    c('plan', 'next', 'Next: define sectors', 'Validate the outline and continue. Review suggested lower and upper elevations in the export window after applying sectors.', 'right')
  ];
  if (source === 'envelope') return [
    c('envelope', 'ground', 'Model envelope — closed 3D volume', 'Select the enclosing model, including its top, sides and base. Here SUPERFICIE_DENSIDAD_GT0 defines the total volume.'),
    c('envelope', 'sources', 'Imported objects and Object type', 'Include the imported sector volumes with **Object type** set to **Sector boundary**. This is the default for a new guided envelope setup; saved choices are retained. Geological units use **Rock/soil layer** instead, and their contacts are not automatically sector divisions.'),
    c('envelope', 'roleHelp', 'Type examples', 'Open the illustrated explanation of **Rock/soil layer**, **Sector boundary**, **Use** and **Ignore**.'),
    c('envelope', 'back', 'Back — change workflow', 'To use another workflow, click **Back** to return to the **Sector setup guide**. Object types, Use selections and the chosen envelope are retained.'),
    c('envelope', 'next', 'Next: define sectors', 'Review the detected sectors and assign sections. Existing sector volumes supply the divisions in this example.', 'right')
  ];
  return [
    c('rocks', 'sources', 'Included rock/soil layers and Object type', 'Include Fresh, Transitional and Kaolinised with **Object type** set to **Rock/soil layer**. Their closed volumes together define the export volume. Use the same model coordinates as the sections. A sector may contain several layers.'),
    c('rocks', 'roleHelp', 'Type examples', 'Open the illustrated explanation of **Rock/soil layer**, **Sector boundary**, **Use** and **Ignore**.'),
    c('rocks', 'back', 'Back — change workflow', 'To use another workflow, click **Back** to return to the **Sector setup guide**. Object types, Use selections and the chosen envelope are retained.'),
    c('rocks', 'next', 'Next: define sectors', 'Review the combined outline, then draw sector divisions or import dividing lines from DXF.', 'right')
  ];
}

export const warningStep = {
  title: 'Exporting Sectors without Results',
  intro: 'A sector without an assigned, current optimised profile can still be exported. The app asks before including its blocks with blank angles.',
  check: 'The above-crest setting does not fill a sector whose entire profile is missing.',
  controls: [
    c('warning', 'Cancel', 'Cancel', 'Return to review assignments, fetch results or rerun a section whose results are out of date.'),
    c('warning', 'Export with blank angles', 'Export with blank angles', 'Retain the blocks, coordinates, dimensions and sector IDs, but leave SlopeAng empty and set AngSrc to 3. Blank means missing data, not 0°.')
  ]
};

export function getSteps(mode = '3d', source = 'rocks') {
  if (mode === '2d') return [
    { label: 'Section', title: 'Open the Section Export', intro: 'Select the section, fetch its results and open Simulation → Optimisation results → Export 2D block model.', check: 'This exports one rectangular X/Z grid. No sector setup or 3D ground model is required.', controls: [
      c('section', 'BlockExportSectionName', 'Current section', 'Check the section name. The example uses the saved New_Slice_4_RS result.'),
      c('section', 'BlockModelPreviewPlot', '2D block preview', 'The grid uses the section’s X/Z frame. Grey cells lie outside the optimised profile’s elevation intervals and have blank angles.')
    ] },
    { label: 'Block size', title: 'Set the X/Z Block Dimensions', intro: 'Keep Grid visible while choosing block dimensions in metres.', check: 'Smaller blocks produce more CSV rows.', controls: [
      c('section', ['DxTextBox', 'DzTextBox'], 'Block dimensions', 'Set the width in X and height in Z. There is no Y dimension for this export.'),
      c('section', 'EditBlockCoordinatesButton', 'Origin and coordinates — Edit', 'Open the editor to choose the origin and exported positions. The summary remains visible under Grid.')
    ] },
    { label: 'Coordinates', title: 'Choose the Origin and Coordinates', intro: 'Detailed settings open separately from the main panel.', check: 'The origin is a block corner; exported positions are block centres. A rotated section’s X/Z coordinates are not global 3D positions.', helpTopics: ['origin-2d'], controls: [
      c('sectionCoordinates', ['AutomaticBlockOriginRadio', 'CustomBlockOriginRadio'], 'Automatic or Custom position', 'Automatic uses the cross-section bounds. Custom position lets you enter another origin.'),
      c('sectionCoordinates', ['BlockStartXTextBox', 'BlockStartZTextBox'], 'Origin coordinates', 'Check the calculated X/Z origin or enter finite coordinates after choosing Custom position.'),
      c('sectionCoordinates', ['BlockModelAxesRadio', 'GroundModelAxesRadio'], 'Local grid or Cross-section coordinates', 'Local grid coordinates treats the origin as zero. Cross-section coordinates retains positions in the section’s X/Z frame.'),
      c('sectionCoordinates', 'BlockFirstCellText', 'First exported block centre', 'Check the readout against the downstream model, then click **Done**. **Origin and coordinates guide** opens the two illustrated tabs: **Origin and block size** and **Coordinate systems**.')
    ] },
    { label: 'Check and export', title: 'Review and Export the 2D Grid', intro: 'Inspect the grid, then save the CSV.', check: 'Preserve blank slope_angle values as missing data.', helpTopics: ['csv-2d'], controls: [
      c('section', 'BlockPreviewFitButton', 'Fit view', 'Restore the full grid view. Zoom in to inspect cell boundaries and angle bands.'),
      c('section', 'CreateBlockModel_Btn', 'Export CSV', 'Choose a name and location. The columns are X, Z, dX, dZ and slope_angle.')
    ] }
  ];
  const envelope = source === 'envelope', plan = source === 'plan';
  const workflow = envelope ? 'envelopeWorkflow' : plan ? 'planWorkflow' : 'rockWorkflow';
  const editor = envelope ? 'importedSectors' : plan ? 'planSectors' : 'rockSectors';
  const exportImage = envelope ? 'imported3d' : plan ? 'planExport' : 'rockExport';
  const planImage = envelope ? 'importedPlan' : plan ? 'planPreview' : 'rockPlan';
  const filesImage = envelope ? 'importedFiles' : plan ? 'planFiles' : 'rockFiles';
  return [
    { label: 'Start', title: 'Open Block Model Export', intro: 'Open **Export → 3D Block model** on the main toolbar. A section does not need to be selected.', check: 'Fetch results for sections that will supply slope angles. Setup can also be prepared before results are available.', controls: [
      c('toolbar', 'ExportProjectBlockModelButton', '3D Block model', 'Open **3D Block model** in the main toolbar’s **Export** group.'),
      c('start', 'Define sectors', 'Define sectors', 'For a new setup this opens the Sector setup guide. For an existing setup, Edit sectors opens the editor directly.'),
      c(workflow, `choices.${envelope ? 1 : plan ? 2 : 0}`, sourceChoices.find(s => s.source === source).title, 'Choose the option matching your available data. The guide shows its workflow.'),
      c(workflow, 'start', 'Continue to Model setup', 'Use the highlighted action at the bottom of the guide. To choose another workflow later, click **Back** on **Model setup** to return here.')
    ] },
    { label: 'Model setup', title: 'Review the Model Setup', intro: envelope ? 'Use one enclosing volume and review the Object type of the objects inside it.' : plan ? 'Define an XY outline to create a 3D block model from section results. Without a 3D ground volume, the grid may include air blocks above topography.' : 'The selected rock/soil layers define the outer boundary and vertical extent.', check: 'Use metres and the same model coordinates and elevation datum for geometry and sections.', helpTopics: plan ? ['drawing'] : ['object-types'], controls: modelSetup(source) },
    { label: 'Sectors', title: 'Define Sectors and Assign Sections', intro: envelope ? 'Review divisions detected from the imported sector volumes.' : 'Draw or import dividing boundaries, then assign the section supplying slope angles to each sector. One sector can cover the whole area.', check: 'An assigned section should at least intersect its sector in XY plan. The check uses the finite trace; it does not require full enclosure or matching Z elevations.', helpTopics: ['suitability','boundaries'], controls: [
      ...(envelope ? [
        c(editor, 'method', 'Use imported sectors', 'Keep **Use imported sectors** to derive the divisions from volumes with **Object type** set to **Sector boundary**.'),
        c(editor, 'extend', 'Extend boundaries to ground volume', 'Decide whether to extend the detected divisions to the enclosing volume. Click Update boundaries after changing this setting.')
      ] : [
        c(editor, ['draw', 'undo', 'redo', 'restart'], 'Drawing controls above the plan', 'Draw boundary splits sectors; Undo, Redo and Reset edit the divisions. On splitting an assigned sector, its ID and assignment stay with the child intersecting its trace; the new sector starts unassigned.'),
        c(editor, 'importDividingLines', 'Import dividing lines DXF', 'Alternatively, import divisions from the left panel, using the same model coordinates. In the sections-only route, the fixed Boundary method selector is hidden.')
      ]),
      c(editor, 'sectors', 'Optimised section assignments', envelope ? 'Select the representative section for every sector and inspect its trace. Scroll the list to check all ten sectors.' : plan ? 'S04 is deliberately unassigned here. Assign a suitable section if it needs slope angles; otherwise those blocks export with blank values.' : 'The saved example has four assignments. S03 shows Warning: section outside sector. Review that assignment or its boundary before exporting.'),
      c(editor, 'plan', 'Check the section traces', 'Compare each assigned trace with its actual sector. Partial intersections and boundary contact are accepted. An entirely outside trace gives a nonblocking warning; its angles are still used if you keep the assignment.'),
      c(editor, 'save', 'Apply sectors', 'Return to the export window. Save the project normally to keep this setup in the CBF.')
    ] },
    { label: 'Block size', title: 'Set the Grid and Coordinates', intro: 'The panel groups the essentials under Sectors, Grid and Output. Detailed origin settings open through Edit.', check: 'Selected sectors share one origin and block size. Changing coordinate display does not move the physical grid.', helpTopics: ['origin-3d'], controls: [
      ...(plan ? [c(exportImage, 'BlockExportElevationFields', 'Lower and upper elevations', 'Review the suggested limits or enter your own. This example uses −295 to 265 m.')] : []),
      c(exportImage, ['DxTextBox', 'DyTextBox', 'DzTextBox'], 'Block dimensions', 'Enter positive X, Y and Z sizes in metres. Smaller blocks increase file size and export time.'),
      c(exportImage, 'EditBlockCoordinatesButton', 'Origin and coordinates — Edit', 'Open the live editor. Its settings update the grid and the summary in the export panel.'),
      c('coordinates', ['AutomaticBlockOriginRadio', 'CustomBlockOriginRadio'], 'Automatic or Custom position', 'Automatic uses the minimum model corner, or the plan boundary and lower elevation. Choose Custom position to enter another origin.'),
      c('coordinates', ['BlockModelAxesRadio', 'GroundModelAxesRadio'], 'Export coordinate system', 'Local grid coordinates treats the shared origin as (0, 0, 0). Model coordinates keeps the original model positions.'),
      c('coordinates', 'BlockFirstCellText', 'First exported block centre', 'Check the actual first included centre here, then click **Done**. Model clipping may exclude the first possible cell of the bounding grid. **Origin and coordinates guide** opens the two illustrated tabs: **Origin and block size** and **Coordinate systems**.')
    ] },
    { label: 'Slope angles', title: 'Review the Preview and Angle Coverage', intro: 'The preview opens in 3D. Use Plan to check assignments and 3D to inspect the exported volume.', check: 'Review counts as well as colours. Grey blocks have no angle; grey X/Y/Z axes identify model directions.', controls: [
      c(exportImage, 'BlockSectorChecklist', 'Sectors to export', 'Tick the sectors to include and check assignments and warnings. Unassigned sectors can be included with blank angles or unticked.'),
      c(planImage, 'BlockPreviewViewSwitch', 'Plan / 3D', 'Use Plan to inspect divisions and assigned traces. The plan and 3D captures use the same grid and elevation range.'),
      c(exportImage, 'Block3DColourByComboBox', 'Colour by', 'Choose Slope angle to read values against the scale, or Sector to identify divisions. Grey axes do not belong to the angle scale.'),
      c(exportImage, 'BlockCoverageReviewPanel', 'Angle coverage', 'Optimised angles come from saved profile intervals. Below toe repeats the lowest bench angle; Above crest uses the specified fallback. The No angle count identifies blocks without a profile; their SlopeAng values are blank.'),
      c(exportImage, 'BlockSectorAngleOptions', 'Above-crest angle', 'Expand Angle coverage under Grid to change the above-crest fallback. It does not replace a missing optimised profile.'),
      c(exportImage, 'BlockPreviewFitButton', 'Fit view', 'Restore the model view. Drag to rotate and use the mouse wheel to zoom.')
    ] },
    { label: 'Export', title: 'Choose Output Files and Export', intro: 'Choose the output and check the warnings beside Export CSV.', check: 'More than 10 million blocks is a warning, not a hard export limit. Check disk space and expected file size before continuing.', helpTopics: ['csv-3d','files'], showWarning: true, example: exportExamples[source], controls: [
      c(exportImage, 'BlockCsvLayoutOptions', 'Combined CSV / CSV per sector', 'Export one combined file or a separate file for each selected sector, retaining the shared origin.'),
      c(filesImage, 'BlockOptionalFilesExpander', 'Additional files', 'Expand to select the outer boundary DXF, dividing-line DXF or Excel sector report. The group starts collapsed and shows the number selected.'),
      c(exportImage, 'BlockExportFooter', 'Warnings and export actions', 'Any warnings remain visible here while the settings scroll. Use Edit sectors to correct assignments. Reset export clears the current setup and export choices after confirmation.'),
      c(exportImage, 'CreateBlockModel_Btn', 'Export CSV', 'Choose the output location. Missing profiles trigger the blank-angle confirmation below. Preparation runs in the background and can be cancelled.'),
      c('largeWarning', 'Continue export', 'Large export confirmation', 'Over 10 million included blocks, the app warns about size and writing time. Cancel to increase block dimensions or reduce the extent, or Continue export. Automatic preview may pause for very large grids; the CSV retains the full chosen resolution.')
    ] }
  ];
}

export function focusFrame(image, rect, focused = true) {
  if (!focused) return { x: 0, y: 0, width: image.width, height: image.height };
  const [x, y, width, height] = rect;
  let cropWidth = Math.min(image.width, Math.max(width + 100, image.width * .3, (height + 80) * 1.6));
  const cropHeight = Math.min(image.height, Math.max(height + 80, cropWidth / 1.6));
  cropWidth = Math.min(image.width, Math.max(cropWidth, cropHeight * 1.6));
  return { x: Math.max(0, Math.min(image.width - cropWidth, x + width / 2 - cropWidth / 2)),
    y: Math.max(0, Math.min(image.height - cropHeight, y + height / 2 - cropHeight / 2)), width: cropWidth, height: cropHeight };
}
