import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('CLAUDE.md points at AGENTS.md and the rule table stays present', () => {
  const agents = readFileSync(new URL('../AGENTS.md', import.meta.url), 'utf8');
  const claude = readFileSync(new URL('../CLAUDE.md', import.meta.url), 'utf8');
  assert.match(claude, /AGENTS\.md/);
  assert.match(agents, /規則 → 由什麼強制/);
  assert.equal(agents.includes('/Users/'), false);
  assert.equal(agents.includes('C:\\'), false);
  const ignore = readFileSync(new URL('../.gitignore', import.meta.url), 'utf8');
  for (const pattern of ['node_modules/', 'dist/', 'output/', '.venv/', '__pycache__/', '*.pyc']) {
    assert.match(ignore, new RegExp(`^${pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'm'));
  }
});
