import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

await test('the lockfile keeps semver at the patched range-parsing baselines', () => {
    const lock = readFileSync(new URL('../pnpm-lock.yaml', import.meta.url), 'utf8');
    const [packages = ''] = lock.split('\nsnapshots:');
    const versions = Array.from(
        packages.matchAll(/^ {2}semver@(?<version>[^:\s]+):$/gmu),
        (match) => match.groups?.version ?? '',
    );
    assert.ok(versions.length > 0, 'expected semver in the lockfile');
    for (const version of versions) {
        const [major = 0, minor = 0, patch = 0] = version.split('.').map(Number);
        const patched =
            major > 7 ||
            (major === 7 && (minor > 8 || (minor === 8 && patch >= 6))) ||
            (major === 6 && (minor > 3 || (minor === 3 && patch >= 2))) ||
            (major === 5 && (minor > 7 || (minor === 7 && patch >= 3)));
        assert.ok(patched, version);
    }
});
