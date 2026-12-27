import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { parse } from 'yaml';

await test('the workspace lockfile keeps Axios at the patched baseline', () => {
    const lock = parse(readFileSync(new URL('../pnpm-lock.yaml', import.meta.url), 'utf8'));
    const versions = Object.keys(lock.packages).filter((name) => name.startsWith('axios@'));
    assert.ok(versions.length > 0, 'expected Axios in the lockfile');
    for (const name of versions) {
        const version = name.slice('axios@'.length);
        assert.match(version, /^\d+\.\d+\.\d+$/u);
        const [major, minor] = version.split('.').map(Number);
        assert.ok(major > 1 || (major === 1 && minor >= 23), name);
    }
});
