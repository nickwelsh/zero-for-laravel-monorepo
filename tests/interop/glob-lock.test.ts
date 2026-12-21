// @vitest-environment node
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vite-plus/test';

function readGlobVersions(lockfile: string): Array<Array<number>> {
    const prefix = '  glob@';
    return lockfile
        .split('\n')
        .filter((line) => line.startsWith(prefix) && line.endsWith(':'))
        .map((line) => line.slice(prefix.length, -1).split('.').map(Number));
}

function isPatched([major = 0, minor = 0, patch = 0]: Array<number>): boolean {
    return major > 15 || (major === 15 && (minor > 0 || patch >= 1)) || (major === 14 && (minor > 0 || patch >= 8));
}

describe('glob dependency', () => {
    it('uses a patched release for every glob lockfile entry', { timeout: 5000 }, () => {
        expect.assertions(2);
        const lockfile = readFileSync(new URL('../../pnpm-lock.yaml', import.meta.url), 'utf8');
        const versions = readGlobVersions(lockfile);
        expect(versions.length).toBeGreaterThan(0);
        expect(versions.every((version) => isPatched(version))).toBe(true);
    });
});
