import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { renderDiagram } from './generate-block-export-overview.mjs';

test('static diagrams and expandable answers remain available without JavaScript', () => {
  const diagrams=readFileSync(new URL('../_includes/block-model-export-diagram.html',import.meta.url),'utf8');
  for(const kind of ['intersects','outside','large-export','preview-csv','export-message','reset-keeps']) {
    assert.ok(diagrams.includes(renderDiagram(kind)),`Regenerate the ${kind} diagram`);
    assert.match(renderDiagram(kind),/role="img" aria-label="[^"]+"/);
  }
  const markup=readFileSync(new URL('../_includes/block-model-export-overview.html',import.meta.url),'utf8');
  assert.equal((markup.match(/<details class="beo-question"/g)||[]).length,4);
  assert.ok(!/<details class="beo-question"[^>]*\bopen\b/.test(markup));
  assert.match(markup,/large-export-warning-current\.png/);
});
