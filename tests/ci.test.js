import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const workflow = readFileSync(new URL('../.github/workflows/ci.yml', import.meta.url), 'utf8');

test('pull requests run the same npm test and build commands as local checks', () => {
  assert.match(workflow, /pull_request:/);
  assert.match(workflow, /node-version: \['22', '24'\]/);
  assert.match(workflow, /run: npm run audit/);
  assert.match(workflow, /run: npm test/);
  assert.match(workflow, /run: npm run build/);
});
