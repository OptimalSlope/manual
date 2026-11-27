import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { calculateApparentDip, mountDipPreview } from '../assets/alm2-guide/dip-preview.mjs';
import { createGuideSession } from './helpers/guide-dom.mjs';
import * as data from '../assets/alm2-guide/guide-data.mjs';
import { focusFrame } from '../assets/block-model-export/guide-data.mjs';
import { mountTransitionPreview } from '../assets/alm2-guide/transition-preview.mjs';

test('apparent dip matches the app example and geometric reference directions', () => {
  assert.ok(Math.abs(calculateApparentDip(30, 65, 45) - 28.4812) < .0001);
  assert.ok(Math.abs(calculateApparentDip(30, 65, 65) - 30) < 1e-10);
  assert.ok(Math.abs(calculateApparentDip(30, 65, 245) + 30) < 1e-10);
  assert.equal(calculateApparentDip(30, 65, 155), 0);
  assert.equal(calculateApparentDip(0, 65, 45), 0);
  assert.equal(calculateApparentDip(30, 0, 0), calculateApparentDip(30, 360, 360));
});

test('vertical bedding is undefined along strike and signed elsewhere', () => {
  assert.equal(calculateApparentDip(90, 65, 155), null);
  assert.equal(calculateApparentDip(90, 65, 335), null);
  assert.ok(Math.abs(calculateApparentDip(90, 65, 65) - 90) < 1e-10);
  assert.ok(Math.abs(calculateApparentDip(90, 65, 245) + 90) < 1e-10);
  assert.throws(() => calculateApparentDip(-1, 65, 45), RangeError);
  assert.throws(() => calculateApparentDip(30, 361, 45), RangeError);
  assert.throws(() => calculateApparentDip(30, 65, NaN), RangeError);
});

function app() {
  const markup = readFileSync(new URL('../_includes/alm2-guide.html', import.meta.url), 'utf8');
  const controller = readFileSync(new URL('../assets/alm2-guide/guide.js', import.meta.url), 'utf8');
  return createGuideSession({ markup, controller, data: { ...data, focusFrame, mountDipPreview, mountTransitionPreview }, rootId: 'alm2-guide', hash: '#check-the-apparent-dip-preview' });
}

test('slider, presets and graph selection update the result and all views', () => {
  const session = app(); const root = session.document.root;
  const panel = root.querySelector('#ag-live-preview');
  const slider = root.querySelector('#ag-bearing-slider');
  const result = root.querySelector('#ag-dip-result');
  assert.equal(panel.hidden, false);
  assert.equal(result.textContent, '28.4812°');
  slider.value = '65'; panel.emit('input', { target: slider });
  assert.equal(result.textContent, '30°');
  assert.ok(root.querySelector('#ag-dip-plan').innerHTML.includes('Section +X: 65°'));
  panel.emit('click', { target: root.querySelector('[data-bearing-offset="90"]') });
  assert.equal(result.textContent, '0°');
  panel.emit('click', { target: root.querySelector('[data-bearing-offset="180"]') });
  assert.equal(result.textContent, '-30°');
  assert.ok(root.querySelector('#ag-dip-vertical').innerHTML.includes('-30°'));
  const chart = root.querySelector('#ag-dip-chart');
  chart.getBoundingClientRect = () => ({ left: 0, width: 720 });
  chart.emit('pointerdown', { currentTarget: chart, clientX: 54 + 65 / 360 * 616 });
  assert.equal(result.textContent, '30°');
});

test('invalid entries clear the result, reset recovers, and section-only mode hides geographic exploration', () => {
  const session = app(); const root = session.document.root;
  const panel = root.querySelector('#ag-live-preview');
  const dip = root.querySelector('#ag-true-dip');
  dip.value = ''; panel.emit('input', { target: dip });
  assert.equal(root.querySelector('#ag-dip-result').textContent, '—');
  assert.equal(root.querySelector('#ag-dip-visuals').hidden, true);
  assert.equal(root.querySelector('#ag-dip-error').hidden, false);
  panel.emit('click', { target: root.querySelector('#ag-dip-reset') });
  assert.equal(root.querySelector('#ag-dip-result').textContent, '28.4812°');
  dip.value = '90'; panel.emit('input', { target: dip });
  panel.emit('click', { target: root.querySelector('[data-bearing-offset="90"]') });
  assert.equal(root.querySelector('#ag-dip-result').textContent, 'Undefined');
  assert.match(root.querySelector('#ag-dip-status').textContent, /parallel/);
  session.click('[data-bedding="apparent"]');
  assert.equal(panel.hidden, true);
  session.click('[data-bedding="geographic"]');
  assert.equal(panel.hidden, false);
});
