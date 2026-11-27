import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as data from '../assets/alm2-guide/guide-data.mjs';
import { focusFrame } from '../assets/block-model-export/guide-data.mjs';
import { createGuideSession } from './helpers/guide-dom.mjs';
import { mountDipPreview } from '../assets/alm2-guide/dip-preview.mjs';
import { mountTransitionPreview } from '../assets/alm2-guide/transition-preview.mjs';

const markup = readFileSync(new URL('../_includes/alm2-guide.html', import.meta.url), 'utf8');
const controller = readFileSync(new URL('../assets/alm2-guide/guide.js', import.meta.url), 'utf8');
const steps = [...data.getSteps('geographic'), ...data.getSteps('apparent')];
const session = (hash = '', hasGuide = true) => createGuideSession({ markup, controller, data: { ...data, focusFrame, mountDipPreview, mountTransitionPreview }, rootId: 'alm2-guide', hash, hasGuide });

test('ALM2 captures exist at their original dimensions and highlights stay within visible controls', () => {
  for (const image of Object.values(data.images)) {
    const bytes = readFileSync(new URL((image.base === 'docs' ? '../assets/docs_images/' : '../assets/alm2-guide/screenshots/') + image.file, import.meta.url));
    assert.equal(bytes.toString('ascii', 1, 4), 'PNG');
    assert.equal(bytes.readUInt32BE(16), image.width, image.file);
    assert.equal(bytes.readUInt32BE(20), image.height, image.file);
  }
  for (const step of steps) for (const control of step.controls) {
    const image = data.images[control.image]; const [x, y, width, height] = control.rect;
    assert.ok(control.label && control.description && image);
    assert.ok(x >= 0 && y >= 0 && width > 0 && height > 0 && x + width <= image.width && y + height <= image.height);
    const frame = focusFrame(image, control.rect);
    assert.ok(frame.x <= x && frame.y <= y && frame.x + frame.width >= x + width && frame.y + frame.height >= y + height);
  }
  assert.match(data.images.apparent.note, /earlier label/);
});

test('orientation choices retain their matching dip-check screenshots and Apply is the last step', () => {
  const app = session();
  assert.equal(app.document.root.querySelector('#ag-step-number').textContent, 'Step 1 of 5');
  app.click('[data-step="1"]'); app.click('[data-bedding="apparent"]');
  let gallery = app.document.root.querySelector('#ag-screenshots');
  assert.ok(gallery.children[0].children.some(node => node.className === 'beg-capture-note'));
  app.click('[data-step="3"]');
  gallery = app.document.root.querySelector('#ag-screenshots');
  assert.ok(gallery.children[0].children.at(-1).children[0].src.endsWith('apparent-dip-input.png'));
  app.click('[data-bedding="geographic"]');
  gallery = app.document.root.querySelector('#ag-screenshots');
  assert.ok(gallery.children[0].children.at(-1).children[0].src.endsWith('alm2-apparent-dip-preview.png'));
  app.click('#ag-next');
  assert.equal(app.document.root.querySelector('#ag-step-title').textContent, 'Check and Apply the Settings');
});

test('enlargement and full-window controls work without changing the selected step', () => {
  const app = session(); app.click('[data-enlarge="0"]');
  assert.equal(app.document.root.querySelector('#ag-image-dialog').open, true);
  app.click('[data-view="full"]');
  assert.equal(app.document.root.querySelector('#ag-zoom-stage').style.aspectRatio, '1082 / 714');
  app.click('#ag-close-image');
  assert.equal(app.document.root.querySelector('#ag-image-dialog').open, false);
  assert.equal(app.document.root.querySelector('#ag-step-number').textContent, 'Step 1 of 5');
});

test('ALM2 guide initializes on page changes without duplicated handlers', () => {
  const app = session('', false);
  app.document.root = app.createRoot(); app.pageChange(); app.pageChange();
  app.click('#ag-next');
  assert.equal(app.document.root.querySelector('#ag-step-number').textContent, 'Step 2 of 5');
  assert.equal(app.hashes.size, 1);
  app.document.root = null; app.pageChange();
  assert.equal(app.hashes.size, 0);
});

test('existing ALM2 links open the matching stage and orientation', () => {
  for (const [id, target] of Object.entries(data.anchorSteps)) {
    const app = session(`#${id}`);
    assert.equal(app.document.root.querySelector('#ag-step-number').textContent, `Step ${target.step + 1} of 5`);
    if (target.bedding) assert.equal(app.document.root.querySelector(`[data-bedding="${target.bedding}"]`).attributes['aria-pressed'], 'true');
  }
});
