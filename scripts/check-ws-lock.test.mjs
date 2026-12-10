import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

await test('the workspace lock excludes ws 8 releases affected by GHSA-37g9-w4hg-h9qr', () => {
    const lock = readFileSync(new URL('../pnpm-lock.yaml', import.meta.url), 'utf8');
    const versions = [...lock.matchAll(/^  ws@(8\.\d+\.\d+):/gm)].map(([, version]) => version);
    for (const version of new Set(versions)) {
        const [, minor] = version.split('.').map(Number);
        assert.ok(minor >= 23, `ws ${version} is still resolved`);
    }
});
