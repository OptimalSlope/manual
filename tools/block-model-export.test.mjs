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

test('2D uses an actual 2D capture, explicitly labelled as an earlier layout', () => {
  assert.match(images.section.note, /earlier layout/);
  assert.ok(getSteps('2d').every(step => step.controls.every(control => control.image === 'section')));
});

test('plan-boundary route shows elevation controls and the coverage view explains missing angles', () => {
  const plan = getSteps('3d', 'plan');
  const grid = plan.find(step => step.label === 'Block size');
  assert.equal(grid.controls[0].label, 'Lower and upper elevations');
  assert.ok(grid.controls.every(control => control.image === 'planExport'));
  const coverage = plan.find(step => step.label === 'Slope angles');
  assert.ok(coverage.controls.some(control => /No angle count/.test(control.description)));
});

test('sections-only route uses the current plan workflow and distinguishes its elevation examples', () => {
  const plan = getSteps('3d', 'plan');
  assert.ok(plan[0].controls.some(control => control.image === 'planWorkflow'));
  assert.ok(plan.find(step => step.label === 'Export area').controls.every(control => control.image === 'plan'));
  assert.ok(plan.find(step => step.label === 'Sectors').controls.every(control => control.image === 'planSectors'));
  const preview = plan.find(step => step.label === 'Slope angles');
  assert.deepEqual([...new Set(preview.controls.map(control => control.image))], ['planPreview', 'planExport']);
  assert.match(images.planPreview.note, /600.*1000.*counts/);
  assert.ok(!preview.controls.some(control => /S01 with no section/.test(control.description)));
});

test('rock-layer route keeps the supplied model consistent from setup to export', () => {
  const rocks = getSteps('3d', 'rocks');
  const area = rocks.find(step => step.label === 'Export area');
  assert.ok(area.controls.every(control => control.image === 'rocks'));
  const sectors = rocks.find(step => step.label === 'Sectors');
  assert.ok(sectors.controls.every(control => control.image === 'rockSectors'));
  for (const label of ['Block size', 'Slope angles', 'Export']) {
    assert.ok(rocks.find(step => step.label === label).controls.every(control => control.image === 'rockExport'));
  }
  assert.ok(rocks[0].controls.some(control => control.image === 'rockWorkflow'));
  const coverage = rocks.find(step => step.label === 'Slope angles');
  assert.ok(coverage.controls.some(control => control.label === 'Colour by'));
  assert.ok(!coverage.controls.some(control => /S01 with no section/.test(control.description)));
});

test('missing-results branch explains both actual warning buttons without simulating export', () => {
  assert.ok(warningStep.controls.some(control => control.label === 'Cancel'));
  assert.ok(warningStep.controls.some(control => control.label === 'Export with blank angles' && /SlopeAng empty/.test(control.description)));
  assert.match(warningStep.check, /does not fill/);
});

test('existing sector volumes use automatic divisions and their matching current previews', () => {
  const envelope = getSteps('3d', 'envelope');
  const area = envelope.find(step => step.label === 'Export area');
  assert.ok(area.controls.every(control => control.image === 'envelope'));
  const sectors = envelope.find(step => step.label === 'Sectors');
  assert.ok(sectors.controls.every(control => control.image === 'importedSectors'));
  assert.ok(sectors.controls.some(control => control.label === 'Use imported sectors'));
  assert.ok(!sectors.controls.some(control => /Draw boundary|Import dividing/.test(control.label)));
  const preview = envelope.find(step => step.label === 'Slope angles');
  assert.deepEqual([...new Set(preview.controls.map(control => control.image))], ['importedPlan', 'imported3d']);
  assert.ok(envelope[0].controls.some(control => control.image === 'envelopeWorkflow'));
});
