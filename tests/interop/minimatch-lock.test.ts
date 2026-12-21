// @vitest-environment node
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vite-plus/test';

function readMinimatchVersions(lockfile: string): Array<Array<number>> {
    const prefix = '  minimatch@';
    return lockfile
        .split('\n')
        .filter((line) => line.startsWith(prefix) && line.endsWith(':'))
        .map((line) => line.slice(prefix.length, -1).split('.').map(Number));
}

function isPatched([major = 0, minor = 0, patch = 0]: Array<number>): boolean {
    return major > 11 || (major === 11 && (minor > 0 || patch >= 12));
}

describe('minimatch dependency', () => {
    it('uses a patched release for every minimatch lockfile entry', { timeout: 5000 }, () => {
        expect.assertions(2);
        const lockfile = readFileSync(new URL('../../pnpm-lock.yaml', import.meta.url), 'utf8');
        const versions = readMinimatchVersions(lockfile);
        expect(versions.length).toBeGreaterThan(0);
        expect(versions.every((version) => isPatched(version))).toBe(true);
    });
});
