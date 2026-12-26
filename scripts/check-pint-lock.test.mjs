import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

for (const path of ['packages/laravel/composer.lock', 'examples/todos/composer.lock']) {
    await test(`${path} keeps Pint at the patched baseline`, () => {
        const lock = JSON.parse(readFileSync(new URL(`../${path}`, import.meta.url), 'utf8'));
        const pint = [...lock.packages, ...lock['packages-dev']].find((pkg) => pkg.name === 'laravel/pint');
        assert.ok(pint, 'expected Pint in the lockfile');
        assert.match(pint.version, /^v?\d+\.\d+\.\d+$/u);
        const [major, minor, patch] = pint.version.replace(/^v/u, '').split('.').map(Number);
        assert.ok(major > 1 || (major === 1 && (minor > 32 || (minor === 32 && patch >= 2))), pint.version);
    });
}
