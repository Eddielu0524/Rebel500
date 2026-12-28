import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { REFERENCES } from '../src/references.js';

test('public reference photos match the gallery list and stay out of unused Pages assets', () => {
  const published = readdirSync(new URL('../public/references', import.meta.url)).sort();
  const gallery = REFERENCES.map(reference => reference.file).sort();
  assert.deepEqual(published, gallery);
});
