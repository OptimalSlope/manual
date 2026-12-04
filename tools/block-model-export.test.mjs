import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { images, getSteps, warningStep, focusFrame } from '../assets/block-model-export/guide-data.mjs';

const allSteps = [...getSteps('3d', 'rocks'), ...getSteps('3d', 'envelope'), ...getSteps('3d', 'plan'), ...getSteps('2d'), warningStep];

test('all screenshot files exist and match their original pixel dimensions', () => {
  for (const image of Object.values(images)) {
    const file = new URL((image.base === 'docs' ? '../assets/docs_images/' : '../assets/block-model-export/screenshots/') + image.file, import.meta.url);
    const bytes = readFileSync(file);
    assert.equal(bytes.toString('ascii', 1, 4), 'PNG');
    assert.equal(bytes.readUInt32BE(16), image.width, image.file);
    assert.equal(bytes.readUInt32BE(20), image.height, image.file);
  }
});

test('every control has instructions and a rectangle inside its genuine screenshot', () => {
  for (const step of allSteps) for (const control of step.controls) {
    const image = images[control.image];
    assert.ok(image && control.label && control.description, step.title);
    const [x, y, width, height] = control.rect;
    assert.ok(x >= 0 && y >= 0 && width > 0 && height > 0, control.label);
    assert.ok(x + width <= image.width && y + height <= image.height, control.label);
  }
});

test('focused framing contains the active control and stays within the screenshot', () => {
  for (const step of allSteps) for (const control of step.controls) {
    const image = images[control.image];
    const frame = focusFrame(image, control.rect);
    const [x, y, width, height] = control.rect;
    assert.ok(frame.x >= 0 && frame.y >= 0);
    assert.ok(frame.x + frame.width <= image.width + 1e-8);
    assert.ok(frame.y + frame.height <= image.height + 1e-8);
    assert.ok(frame.x <= x && frame.y <= y);
    assert.ok(frame.x + frame.width >= x + width && frame.y + frame.height >= y + height);
  }
});

test('full-window view preserves the complete original screenshot', () => {
  for (const image of Object.values(images)) assert.deepEqual(focusFrame(image, [10, 10, 20, 20], false), { x: 0, y: 0, width: image.width, height: image.height });
});

test('2D guide uses the current export and separate coordinate editor', () => {
  const steps = getSteps('2d');
  assert.match(steps[0].intro, /Export 2D block model/);
  assert.equal(images.section.note, undefined);
  assert.ok(steps.find(s => s.label === 'Coordinates').controls.every(c => c.image === 'sectionCoordinates'));
  assert.ok(steps.find(s => s.label === 'Block size').controls.some(c => /Edit/.test(c.label)));
});

test('plan route explains drawing, grid spacing, matching elevations and missing angles', () => {
  const steps = getSteps('3d', 'plan');
  const area = steps.find(s => s.label === 'Model setup');
  assert.ok(area.controls.some(c => /100 m/.test(c.description)));
  assert.ok(area.controls.some(c => c.image === 'rectangleDrawing' && /opposite corner/.test(c.description)));
  assert.ok(area.controls.some(c => c.image === 'drawingGridManual' && /does not move/.test(c.description)));
  const grid = steps.find(s => s.label === 'Block size');
  assert.equal(grid.controls[0].label, 'Lower and upper elevations');
  assert.ok(grid.controls.some(c => c.image === 'coordinates'));
  assert.ok(steps.find(s => s.label === 'Slope angles').controls.some(c => /same grid and elevation/.test(c.description)));
  assert.ok(steps.find(s => s.label === 'Sectors').controls.some(c => /S04 is deliberately unassigned/.test(c.description)));
});

test('rock-layer route preserves the supplied example and explains its real warning', () => {
  const steps = getSteps('3d', 'rocks');
  assert.ok(steps.find(s => s.label === 'Model setup').controls.every(c => c.image === 'rocks'));
  assert.ok(steps.find(s => s.label === 'Sectors').controls.every(c => c.image === 'rockSectors'));
  assert.ok(steps.find(s => s.label === 'Sectors').controls.some(c => /S03.*outside sector/.test(c.description)));
  assert.ok(steps[0].controls.some(c => c.image === 'rockWorkflow'));
  assert.ok(steps.find(s => s.label === 'Export').controls.some(c => c.image === 'rockFiles'));
});

test('envelope route uses imported divisions and its own matching export captures', () => {
  const steps = getSteps('3d', 'envelope');
  assert.ok(steps.find(s => s.label === 'Model setup').controls.every(c => c.image === 'envelope'));
  const sectors = steps.find(s => s.label === 'Sectors');
  assert.ok(sectors.controls.every(c => c.image === 'importedSectors'));
  assert.ok(sectors.controls.some(c => c.label === 'Use imported sectors'));
  assert.ok(!sectors.controls.some(c => /Draw boundary|Import dividing/.test(c.label)));
  assert.ok(steps.find(s => s.label === 'Slope angles').controls.some(c => c.image === 'importedPlan'));
});

test('all 3D routes cover new setup, grouped settings and large-export confirmation', () => {
  for (const route of ['rocks', 'envelope', 'plan']) {
    const steps = getSteps('3d', route);
    assert.match(steps[0].controls.find(c => c.label === 'Define sectors').description, /guide.*Edit sectors/s);
    assert.ok(steps[0].controls.some(c => c.image === 'toolbar' && c.label === '3D Block model'));
    assert.ok(steps.find(s => s.label === 'Model setup').controls.some(c => c.label === 'Back — change workflow'));
    assert.ok(!JSON.stringify(steps).includes('dropdown'));
    assert.match(steps.find(s => s.label === 'Block size').intro, /Sectors, Grid and Output/);
    const output = steps.find(s => s.label === 'Export');
    assert.ok(output.controls.some(c => c.label === 'Additional files' && /starts collapsed/.test(c.description)));
    assert.ok(output.controls.some(c => c.image === 'largeWarning' && /Continue export/.test(c.description)));
    assert.match(output.check, /not a hard export limit/);
  }
});

test('missing-results branch explains both warning choices without simulating export', () => {
  assert.ok(warningStep.controls.some(c => c.label === 'Cancel'));
  assert.ok(warningStep.controls.some(c => c.label === 'Export with blank angles' && /SlopeAng empty/.test(c.description)));
  assert.match(warningStep.check, /does not fill/);
});
