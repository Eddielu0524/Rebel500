import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

test('package test script stays runnable on documented Node 22', () => {
  assert.equal(pkg.engines.node, '>=22.12.0');
  assert.equal(pkg.scripts.test.includes('--test-isolation'), false);
  assert.match(pkg.scripts.test, /^node --test /);
});
