import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

await test('the workspace lock excludes cross-spawn releases affected by the Windows advisories', () => {
    const lock = readFileSync(new URL('../pnpm-lock.yaml', import.meta.url), 'utf8');
    assert.ok(
        !/^ {2}cross-spawn@(?:7\.0\.\d+|7\.1\.0)(?:[-:]|$)/mu.test(lock),
        'the workspace still locks an affected cross-spawn release',
    );
});
