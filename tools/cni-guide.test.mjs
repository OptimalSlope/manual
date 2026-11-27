import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as data from '../assets/cni-guide/guide-data.mjs';
import { focusFrame } from '../assets/block-model-export/guide-data.mjs';
import { createGuideSession } from './helpers/guide-dom.mjs';

const markup = readFileSync(new URL('../_includes/cni-guide.html', import.meta.url), 'utf8');
const controller = readFileSync(new URL('../assets/cni-guide/guide.js', import.meta.url), 'utf8');
const session = (hash = '', hasGuide = true) => createGuideSession({ markup, controller, data: { ...data, focusFrame }, rootId: 'cni-guide', hash, hasGuide });

test('CNI screenshots load at their actual dimensions and all highlights stay in bounds', () => {
  for (const image of Object.values(data.images)) {
    const bytes = readFileSync(new URL('../assets/tutorials/cni/images/' + image.file, import.meta.url));
    assert.equal(bytes.toString('ascii', 1, 4), 'PNG');
    assert.equal(bytes.readUInt32BE(16), image.width, image.file);
    assert.equal(bytes.readUInt32BE(20), image.height, image.file);
  }
  for (const step of data.getSteps()) for (const control of step.controls) {
    const image = data.images[control.image];
    const [x, y, width, height] = control.rect;
    assert.ok(control.description && image);
    assert.ok(x >= 0 && y >= 0 && width > 0 && height > 0 && x + width <= image.width && y + height <= image.height, control.label);
    const frame = focusFrame(image, control.rect);
    assert.ok(frame.x <= x && frame.y <= y && frame.x + frame.width >= x + width && frame.y + frame.height >= y + height);
  }
});

test('CNI paging reaches Apply and restarts, with separate section and 3D previews', () => {
  const app = session();
  assert.equal(app.document.root.querySelector('#cg-back').disabled, true);
  for (let step = 0; step < 6; step++) {
    assert.equal(app.document.root.querySelector('#cg-step-number').textContent, `Step ${step + 1} of 6`);
    if (step === 3) assert.equal(app.document.root.querySelector('#cg-screenshots').children.length, 3);
    if (step === 4) assert.equal(app.document.root.querySelector('#cg-screenshots').children.length, 1);
    if (step === 5) assert.equal(app.document.root.querySelector('#cg-next').textContent, 'Start again ↺');
    app.click('#cg-next');
  }
  assert.equal(app.document.root.querySelector('#cg-step-number').textContent, 'Step 1 of 6');
});

test('CNI screenshot dialog toggles full window and returns to the current step', () => {
  const app = session(); app.click('[data-step="2"]'); app.click('[data-enlarge="1"]');
  assert.equal(app.document.root.querySelector('#cg-image-dialog').open, true);
  assert.equal(app.document.root.querySelector('#cg-zoom-title').textContent, '2. Probability');
  app.click('[data-view="full"]');
  assert.equal(app.document.root.querySelector('#cg-zoom-stage').style.aspectRatio, '1100 / 950');
  app.click('#cg-close-image');
  assert.equal(app.document.root.querySelector('#cg-image-dialog').open, false);
  assert.equal(app.document.root.querySelector('#cg-step-number').textContent, 'Step 3 of 6');
});

test('CNI direct links select matching steps and page changes do not duplicate handlers', () => {
  for (const [id, target] of Object.entries(data.anchorSteps)) {
    const app = session(`#${id}`);
    assert.equal(app.document.root.querySelector('#cg-step-number').textContent, `Step ${target.step + 1} of 6`);
  }
  const app = session('', false);
  app.document.root = app.createRoot(); app.pageChange(); app.pageChange();
  app.click('#cg-next');
  assert.equal(app.document.root.querySelector('#cg-step-number').textContent, 'Step 2 of 6');
  assert.equal(app.hashes.size, 1);
  app.document.root = null; app.pageChange();
  assert.equal(app.hashes.size, 0);
});
