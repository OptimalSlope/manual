// Import unchanged WPF Release captures and their measured control rectangles.
// Usage: node tools/refresh_block_export_captures.mjs <capture directory>
import { readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = resolve(process.argv[2] || '../OptimalSlope_Frontend/tests/artifacts/manual-export-20261202');
const specs = [
  ['toolbar','rocks','main-toolbar','block-model-toolbar-current.png','Export toolbar · 3D Block model'],
  ['start','rocks','export-start','export-start-current.png','Export block model before sector setup'],
  ['rockWorkflow','rocks','rock-workflow','rock-workflow-current.png','Sector setup guide · 3D layers'],
  ['envelopeWorkflow','rocks','envelope-workflow','envelope-workflow-current.png','Sector setup guide · Block Model envelope'],
  ['planWorkflow','rocks','plan-workflow','plan-workflow-current.png','Sector setup guide · 2D sections only'],
  ['objectTypes','rocks','object-types','object-types-current.png','Object types · Rock/soil layer, Sector boundary, Use and Ignore'],
  ['rocks','rocks','rock-setup','rock-layer-setup-current.png','Model setup · Fresh, Transitional and Kaolinised'],
  ['rockSectors','rocks','rock-sectors','rock-sectors-current.png','Four sectors and their saved section assignments'],
  ['rockExport','rocks','rock-export','rock-export-current.png','Sectors, Grid and Output · combined rock/soil layers'],
  ['rockFiles','rocks','rock-export-files','rock-export-files-current.png','Output · additional DXF files and Excel report'],
  ['rockPlan','rocks','rock-export-plan','rock-export-plan-current.png','Plan preview · saved rock/soil-layer sectors'],
  ['envelope','envelope','envelope-setup','envelope-setup-current.png','Model setup · separate envelope and sector volumes'],
  ['importedSectors','envelope','envelope-sectors','imported-sectors-current.png','Imported sectors and their optimised sections'],
  ['imported3d','envelope','envelope-export','imported-export-3d-current.png','3D export · ten sectors within the envelope'],
  ['importedPlan','envelope','envelope-export-plan','imported-export-plan-current.png','Plan export · ten imported sectors'],
  ['importedFiles','envelope','envelope-export-files','imported-export-files-current.png','Additional files for the envelope export'],
  ['plan','rocks','plan-setup','plan-boundary-current.png','Model setup · closed XY outline and 100 m drawing grid'],
  ['pointDrawing','rocks','point-drawing','point-drawing-current.png','Point-by-point drawing · Undo, Finish and Cancel'],
  ['rectangleDrawing','rocks','rectangle-drawing','rectangle-drawing-current.png','Rectangle drawing · two opposite corners and live dimensions'],
  ['drawingGrid','rocks','drawing-grid','drawing-grid-current.png','Drawing grid · Auto uses 100 m spacing'],
  ['drawingGridManual','rocks','drawing-grid-manual','drawing-grid-manual-current.png','Drawing grid · optional snapping and manual metre spacing'],
  ['planSectors','rocks','plan-sectors','plan-sectors-current.png','Plan sectors · S04 deliberately left unassigned'],
  ['planExport','rocks','plan-export','plan-export-current.png','3D export · plan boundary with elevations −295 to 265 m'],
  ['planPreview','rocks','plan-export-plan','plan-export-preview-current.png','Plan export · the same boundary, elevations and block grid'],
  ['planFiles','rocks','plan-export-files','plan-export-files-current.png','Additional files for the plan-boundary export'],
  ['coordinates','rocks','coordinates','origin-coordinates-current.png','Origin and coordinates · live grid settings and first block centre'],
  ['warning','rocks','missing-results','missing-results.png','Export with blank slope angles?'],
  ['largeWarning','rocks','large-export-warning','large-export-warning-current.png','More than 10 million blocks · size warning before export'],
  ['section','section','export-2d','export-2d.png','Export 2D block model · saved New_Slice_4_RS result'],
  ['sectionCoordinates','section','section-coordinates','section-coordinates-current.png','2D origin and coordinates · X/Z settings']
];
const keep = /^(Block[A-Z0-9]|ExportProjectBlockModelButton$|DxTextBox|DyTextBox|DzTextBox|CreateBlockModel_Btn|EditBlockCoordinatesButton|GroundModelAxesRadio|AutomaticBlockOriginRadio|CustomBlockOriginRadio|ground$|sources$|sourceActions$|bulkRole$|roleHelp$|sectors$|plan$|boundaryVertices$|back$|next$|save$|draw$|undo$|redo$|restart$|importDividingLines$|boundaryGrid|showBoundaryGrid|snapBoundaryGrid|drawOuterBoundary$|drawRectangle$|importOuterBoundary$|outerDrawing|finishOuterBoundary$|undoOuterVertex$|cancelOuterBoundary$|colourBy$|showSections$|extend$|choices\.|start$|coordinates$|Done$|Cancel$|Continue export$|Export with blank angles$|Define sectors$|Edit sectors$|Update plan$)/;
const maps = {};
for (const mode of ['rocks','envelope','section']) maps[mode] = JSON.parse(readFileSync(resolve(source,mode,'capture-map.json')));
const images = {};
for (const [key,mode,name,file,caption] of specs) {
  const capture = maps[mode][name];
  if (!capture) throw new Error(`Missing capture ${mode}/${name}`);
  copyFileSync(resolve(source,mode,`${name}.png`),resolve(root,'assets/block-model-export/screenshots',file));
  images[key] = { base:'tour', file, width:capture.width, height:capture.height, caption,
    ...(capture.pixelRatio ? { pixelRatio:capture.pixelRatio } : {}),
    controls:Object.fromEntries(Object.entries(capture.controls).filter(([key])=>keep.test(key) || key === 'method')) };
}
writeFileSync(resolve(root,'assets/block-model-export/capture-map.mjs'), '// Generated from actual WPF Release controls. See tools/refresh_block_export_captures.mjs.\nexport const captureImages = '+JSON.stringify(images,null,2)+';\n');
console.log(`Imported ${specs.length} screenshots and their measured controls.`);
