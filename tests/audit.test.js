import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

function parseVersion(version) {
  const [major, minor, patch] = version.split('.').map(Number);
  return { major, minor, patch };
}

function isPatchedVite(version) {
  const { major, minor, patch } = parseVersion(version);
  if (major > 7) return true;
  if (major < 7) return false;
  if (minor > 3) return true;
  if (minor < 3) return false;
  return patch >= 8;
}

test('lockfile Vite is outside the 7.0.0 through 7.3.7 advisory range', () => {
  const lock = JSON.parse(readFileSync(new URL('../package-lock.json', import.meta.url), 'utf8'));
  const version = lock.packages['node_modules/vite'].version;
  assert.equal(isPatchedVite(version), true, `vite ${version} is still in the audited vulnerable range`);
});
