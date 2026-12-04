import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as data from '../assets/block-model-export/guide-data.mjs';

import { createGuideSession } from './helpers/guide-dom.mjs';

const markup = readFileSync(new URL('../_includes/block-model-export-guide.html', import.meta.url), 'utf8')
  .replace('{% include block-model-export-help.html %}',readFileSync(new URL('../_includes/block-model-export-help.html',import.meta.url),'utf8'));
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

test('workflow help moves to its relevant step without duplicating topics', () => {
  const app = session();
  const help = () => app.document.root.querySelector('#beg-step-help');
  const keys = () => help().children.map(topic => topic.dataset.helpTopic).join(',');
  for (const source of ['rocks','envelope','plan']) {
    app.click(`[data-source="${source}"]`);
    assert.equal(help().hidden,true);
    app.click('[data-step="1"]');
    assert.equal(keys(),source === 'plan' ? 'drawing' : 'object-types');
    app.click('[data-step="2"]');
    assert.equal(keys(),'suitability,boundaries');
    app.click('[data-step="3"]');
    assert.equal(keys(),'origin-3d');
    app.click('[data-step="5"]');
    assert.equal(keys(),'csv-3d,files');
  }
  app.click('[data-mode="2d"]');
  assert.equal(help().hidden,true);
  app.click('[data-step="2"]');
  assert.equal(keys(),'origin-2d');
  app.click('[data-step="3"]');
  assert.equal(keys(),'csv-2d');
  assert.equal(app.document.root.querySelectorAll('[data-help-topic]').length,9);
});

test('direct help links select the correct workflow and open the explanation', () => {
  for (const [hash,step,key] of [
    ['block-model-grid-reference','Step 4 of 6','origin-3d'],
    ['d-origin-and-ground-model-coordinates','Step 4 of 6','origin-3d'],
    ['d-origin-and-cross-section-coordinates','Step 3 of 4','origin-2d'],
    ['block-model-boundary-drawing','Step 2 of 6','drawing'],
    ['block-model-object-types','Step 2 of 6','object-types'],
    ['block-model-section-suitability','Step 3 of 6','suitability'],
    ['block-model-csv-columns-2d','Step 4 of 4','csv-2d'],
    ['block-model-additional-files','Step 6 of 6','files']
  ]) {
    const app = session(`#${hash}`);
    assert.equal(app.document.root.querySelector('#beg-step-number').textContent,step);
    const topic = app.document.root.querySelector(`[data-help-topic="${key}"]`);
    assert.equal(topic.parent.id,'beg-step-help');
    assert.equal(topic.open,true);
  }
});
