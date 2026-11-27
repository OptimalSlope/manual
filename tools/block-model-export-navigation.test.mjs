import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as data from '../assets/block-model-export/guide-data.mjs';

import { createGuideSession } from './helpers/guide-dom.mjs';

const markup = readFileSync(new URL('../_includes/block-model-export-guide.html', import.meta.url), 'utf8');
const controller = readFileSync(new URL('../assets/block-model-export/guide.js', import.meta.url), 'utf8');
function session(hash = '', hasGuide = true) {
  return createGuideSession({ markup, controller, data, rootId: 'block-export-guide', hash, hasGuide });
}

test('manual guide starts at the cards and each selected workflow ends with its matching result', () => {
  const app = session();
  assert.equal(app.document.root.querySelector('#beg-step-content').hidden, true);
  assert.equal(app.document.root.querySelectorAll('[data-source]').length, 3);
  for (const [source, image] of [['rocks', 'rock3d'], ['envelope', 'imported3d'], ['plan', 'planExport']]) {
    app.click(`[data-source="${source}"]`);
    assert.equal(app.document.root.querySelector('#beg-step-number').textContent, 'Step 1 of 6');
    app.click('[data-step="5"]');
    const example = app.document.root.querySelector('#beg-export-example');
    assert.equal(example.hidden, false);
    const figure = example.children[1];
    assert.ok(figure.children[0].href.endsWith(data.images[image].file));
  }
});

test('GitBook page changes mount once and clean up the previous guide', () => {
  const app = session('', false);
  assert.equal(app.hashes.size, 0);
  app.document.root = app.createRoot(); app.pageChange();
  app.pageChange(); app.pageChange();
  app.click('[data-source="rocks"]'); app.click('#beg-next');
  assert.equal(app.document.root.querySelector('#beg-step-number').textContent, 'Step 2 of 6');
  assert.equal(app.hashes.size, 1);
  app.document.root = null; app.pageChange();
  assert.equal(app.hashes.size, 0);
  app.document.root = app.createRoot(); app.pageChange();
  assert.equal(app.document.root.querySelectorAll('[data-source]').length, 3);
  assert.equal(app.document.root.querySelector('#beg-step-content').hidden, true);
  assert.equal(app.hashes.size, 1);
});

test('legacy section links select the matching guide mode or stage', () => {
  for (const [hash, expected] of [['export-2d-section-grid', 'Step 1 of 4'], ['block-model-sectors', 'Step 2 of 6'], ['block-grid-settings', 'Step 4 of 6'], ['review-the-preview-and-angle-coverage', 'Step 5 of 6'], ['choose-output-files-and-export', 'Step 6 of 6']]) {
    const app = session(`#${hash}`);
    assert.equal(app.document.root.querySelector('#beg-step-content').hidden, false);
    assert.equal(app.document.root.querySelector('#beg-step-number').textContent, expected);
  }
});
