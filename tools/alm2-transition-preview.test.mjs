import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { transitionFraction, validateTransitionAngles, mountTransitionPreview } from '../assets/alm2-guide/transition-preview.mjs';
import { mountDipPreview } from '../assets/alm2-guide/dip-preview.mjs';
import { createGuideSession } from './helpers/guide-dom.mjs';
import * as data from '../assets/alm2-guide/guide-data.mjs';
import { focusFrame } from '../assets/block-model-export/guide-data.mjs';

test('transition fraction matches bedding, rock mass and the two asymmetric midpoints', () => {
  const angles = [12, 22, 29, 46];
  for (const angle of [-12, 0, 29]) assert.equal(transitionFraction(angle, ...angles), 0);
  for (const angle of [-90, -22, 46, 90]) assert.equal(transitionFraction(angle, ...angles), 1);
  assert.equal(transitionFraction(-17, ...angles), .5);
  assert.equal(transitionFraction(37.5, ...angles), .5);
  assert.equal(transitionFraction(163, ...angles), .5);
  assert.equal(transitionFraction(-45, 0, 90, 0, 90), .5);
  assert.equal(transitionFraction(45, 0, 90, 0, 90), .5);
});

test('each transition pair must satisfy the app angle constraints', () => {
  for (const angles of [[12, 12, 29, 46], [-1, 22, 29, 46], [12, 91, 29, 46], [12, 22, 46, 29], [12, 22, 0, 0], [12, Infinity, 29, 46]]) {
    assert.throws(() => validateTransitionAngles(...angles), RangeError);
  }
  assert.throws(() => transitionFraction(NaN, 12, 22, 29, 46), RangeError);
});

function app() {
  return createGuideSession({
    markup: readFileSync(new URL('../_includes/alm2-guide.html', import.meta.url), 'utf8'),
    controller: readFileSync(new URL('../assets/alm2-guide/guide.js', import.meta.url), 'utf8'),
    data: { ...data, focusFrame, mountDipPreview, mountTransitionPreview },
    rootId: 'alm2-guide', hash: '#transition-angles'
  });
}

test('editing fields or sliders updates the shaded diagram and strength ranges', () => {
  const session = app(); const root = session.document.root;
  const panel = root.querySelector('#ag-transition-preview');
  const chart = root.querySelector('#ag-transition-chart');
  const initial = chart.innerHTML;
  assert.equal(panel.hidden, false);
  assert.equal(root.querySelector('#ag-transition-range').textContent, '-12° to +29°');
  const a1 = root.querySelector('#ag-transition-a1');
  a1.value = '8'; panel.emit('input', { target: a1 });
  assert.equal(root.querySelector('#ag-transition-a1-slider').value, '8');
  assert.equal(root.querySelector('#ag-transition-negative').textContent, '-22° to -8°');
  assert.notEqual(chart.innerHTML, initial);
  const b2 = root.querySelector('#ag-transition-b2-slider');
  b2.value = '60'; panel.emit('input', { target: b2 });
  assert.equal(root.querySelector('#ag-transition-b2').value, '60');
  assert.equal(root.querySelector('#ag-transition-positive').textContent, '+29° to +60°');
  session.click('#ag-next'); assert.equal(panel.hidden, true);
  session.click('#ag-back'); assert.equal(panel.hidden, false);
  assert.equal(root.querySelector('#ag-transition-b2').value, '60');
});

test('invalid values hide the stale graph, and reset or symmetric examples restore valid ranges', () => {
  const session = app(); const root = session.document.root;
  const panel = root.querySelector('#ag-transition-preview');
  const a1 = root.querySelector('#ag-transition-a1');
  a1.value = '22'; panel.emit('input', { target: a1 });
  assert.equal(root.querySelector('#ag-transition-visuals').hidden, true);
  assert.match(root.querySelector('#ag-transition-error').textContent, /Negative side/);
  panel.emit('click', { target: root.querySelector('#ag-transition-symmetric') });
  assert.equal(root.querySelector('#ag-transition-visuals').hidden, false);
  assert.equal(root.querySelector('#ag-transition-range').textContent, '-12° to +12°');
  root.querySelector('#ag-transition-a2').value = '';
  panel.emit('input', { target: root.querySelector('#ag-transition-a2') });
  assert.equal(root.querySelector('#ag-transition-visuals').hidden, true);
  panel.emit('click', { target: root.querySelector('#ag-transition-reset') });
  assert.equal(root.querySelector('#ag-transition-error').hidden, true);
  assert.equal(root.querySelector('#ag-transition-range').textContent, '-12° to +29°');
});
