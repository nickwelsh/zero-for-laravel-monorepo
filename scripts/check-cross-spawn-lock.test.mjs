import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

await test('the workspace lock excludes cross-spawn 7.0 releases affected by GHSA-ghv9-86vm-4v8m', () => {
    const lock = readFileSync(new URL('../pnpm-lock.yaml', import.meta.url), 'utf8');
    assert.ok(!lock.includes('  cross-spawn@7.0.'), 'the workspace still locks an affected cross-spawn release');
});
