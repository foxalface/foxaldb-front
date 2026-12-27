import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import {
    checkIntegrity,
    computeFingerprint,
    ensureDependencies,
    getRuntimeInfo,
    MARKER_NAME,
    nativePackageNames,
    readMarker,
    assertConfiguredDevHost,
} from './dev-start.mjs';

const tempDirs = [];

afterEach(() => {
    while (tempDirs.length > 0) {
        const directory = tempDirs.pop();
        fs.rmSync(directory, { recursive: true, force: true });
    }
});

function createTempDir() {
    const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'dev-start-'));
    tempDirs.push(directory);
    return directory;
}

function writeJson(filePath, value) {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, `${JSON.stringify(value, null, 4)}\n`);
}

function writeFixture(root, overrides = {}) {
    writeJson(path.join(root, 'package.json'), {
        name: 'fixture',
        private: true,
        version: overrides.packageVersion ?? '1.0.0',
    });
    writeJson(path.join(root, 'package-lock.json'), {
        name: 'fixture',
        lockfileVersion: 3,
        packages: {
            'node_modules/vite': {
                version: overrides.viteVersion ?? '7.3.8',
            },
        },
    });
}

function installFakeTree(root, runtime, viteVersion = '7.3.8') {
    const binDir = path.join(root, 'node_modules', '.bin');
    fs.mkdirSync(binDir, { recursive: true });
    fs.writeFileSync(path.join(binDir, 'vite'), '#!/bin/sh\n');
    writeJson(path.join(root, 'node_modules', 'vite', 'package.json'), {
        name: 'vite',
        version: viteVersion,
    });

    for (const packageName of nativePackageNames(runtime)) {
        writeJson(
            path.join(root, 'node_modules', packageName, 'package.json'),
            { name: packageName, version: '0.0.0' }
        );
    }
}

function createHarness(overrides = {}) {
    const root = createTempDir();
    writeFixture(root, overrides.fixture);
    const runtime = getRuntimeInfo({
        npmVersion: '11.21.3',
        ...overrides.runtime,
    });
    const calls = [];
    const logs = [];

    const runNpmCi = (installRoot) => {
        calls.push('npm-ci');
        if (overrides.failInstall) {
            fs.mkdirSync(path.join(installRoot, 'node_modules'), {
                recursive: true,
            });
            throw new Error('simulated npm ci failure');
        }
        if (overrides.interruptInstall) {
            fs.mkdirSync(path.join(installRoot, 'node_modules', 'vite'), {
                recursive: true,
            });
            throw new Error('simulated interrupted install');
        }
        installFakeTree(
            installRoot,
            runtime,
            overrides.installedViteVersion ?? '7.3.8'
        );
        if (overrides.mutateDuringInstall) {
            writeFixture(installRoot, { packageVersion: '1.0.1' });
        }
    };

    return {
        root,
        runtime,
        calls,
        logs,
        runNpmCi,
        log: (message) => logs.push(message),
    };
}

describe('frontend docker dependency startup', () => {
    it('installs on first startup', () => {
        const harness = createHarness();

        const result = ensureDependencies(harness);

        expect(result.installed).toBe(true);
        expect(harness.calls).toEqual(['npm-ci']);
        expect(readMarker(harness.root)).toBe(result.fingerprint);
    });

    it('skips installation on a matching second startup', () => {
        const harness = createHarness();
        ensureDependencies(harness);
        harness.calls.length = 0;

        const result = ensureDependencies(harness);

        expect(result.installed).toBe(false);
        expect(harness.calls).toEqual([]);
        expect(harness.logs.at(-1)).toContain('Skipping npm ci');
    });

    it('skips installation when only timestamps change', () => {
        const harness = createHarness();
        ensureDependencies(harness);
        harness.calls.length = 0;

        const past = new Date('2020-01-01T00:00:00Z');
        fs.utimesSync(path.join(harness.root, 'package.json'), past, past);
        fs.utimesSync(path.join(harness.root, 'package-lock.json'), past, past);

        const result = ensureDependencies(harness);

        expect(result.installed).toBe(false);
        expect(harness.calls).toEqual([]);
    });

    it('reinstalls when package.json changes', () => {
        const harness = createHarness();
        ensureDependencies(harness);
        harness.calls.length = 0;
        writeFixture(harness.root, { packageVersion: '1.0.1' });

        const result = ensureDependencies(harness);

        expect(result.installed).toBe(true);
        expect(harness.calls).toEqual(['npm-ci']);
    });

    it('reinstalls when package-lock.json changes', () => {
        const harness = createHarness();
        ensureDependencies(harness);
        harness.calls.length = 0;
        writeFixture(harness.root, { viteVersion: '7.3.8' });
        const lockPath = path.join(harness.root, 'package-lock.json');
        const lockfile = JSON.parse(fs.readFileSync(lockPath, 'utf8'));
        lockfile.packages['node_modules/vite'].integrity = 'changed';
        writeJson(lockPath, lockfile);

        const result = ensureDependencies(harness);

        expect(result.installed).toBe(true);
        expect(harness.calls).toEqual(['npm-ci']);
    });

    it('reinstalls when the runtime fingerprint changes', () => {
        const harness = createHarness();
        ensureDependencies(harness);
        harness.calls.length = 0;

        const result = ensureDependencies({
            ...harness,
            runtime: { ...harness.runtime, nodeVersion: 'v24.0.0' },
        });

        expect(result.installed).toBe(true);
        expect(harness.calls).toEqual(['npm-ci']);
    });

    it('reinstalls when the success marker is missing', () => {
        const harness = createHarness();
        ensureDependencies(harness);
        harness.calls.length = 0;
        fs.unlinkSync(path.join(harness.root, 'node_modules', MARKER_NAME));

        const result = ensureDependencies(harness);

        expect(result.installed).toBe(true);
        expect(harness.calls).toEqual(['npm-ci']);
    });

    it('reinstalls when an essential dependency is missing', () => {
        const harness = createHarness();
        ensureDependencies(harness);
        harness.calls.length = 0;
        fs.rmSync(path.join(harness.root, 'node_modules', 'vite'), {
            recursive: true,
            force: true,
        });

        const result = ensureDependencies(harness);

        expect(result.installed).toBe(true);
        expect(harness.calls).toEqual(['npm-ci']);
        expect(checkIntegrity(harness.root, harness.runtime)).toEqual([]);
    });

    it('does not publish a marker or succeed when npm ci fails', () => {
        const harness = createHarness({ failInstall: true });

        expect(() => ensureDependencies(harness)).toThrow(/npm ci failed/);
        expect(readMarker(harness.root)).toBeNull();
        expect(harness.calls).toEqual(['npm-ci']);
    });

    it('does not treat an interrupted install as successful', () => {
        const harness = createHarness({ interruptInstall: true });

        expect(() => ensureDependencies(harness)).toThrow(/npm ci failed/);
        expect(readMarker(harness.root)).toBeNull();
    });

    it('does not publish a stale marker when manifests change during install', () => {
        const harness = createHarness({ mutateDuringInstall: true });

        expect(() => ensureDependencies(harness)).toThrow(
            /changed during npm ci/
        );
        expect(readMarker(harness.root)).toBeNull();
    });

    it('retries installation after a previous failure', () => {
        const failing = createHarness({ failInstall: true });
        expect(() => ensureDependencies(failing)).toThrow(/npm ci failed/);

        const recovered = {
            ...failing,
            runNpmCi: (installRoot) => {
                failing.calls.push('npm-ci-retry');
                installFakeTree(installRoot, failing.runtime);
            },
        };

        const result = ensureDependencies(recovered);

        expect(result.installed).toBe(true);
        expect(readMarker(failing.root)).toBe(result.fingerprint);
        expect(failing.calls).toEqual(['npm-ci', 'npm-ci-retry']);
    });

    it('does not invoke npm ci when the installation already matches', () => {
        const harness = createHarness();
        ensureDependencies(harness);
        harness.calls.length = 0;

        const result = ensureDependencies({
            ...harness,
            runNpmCi: () => {
                throw new Error('network should not be required');
            },
        });

        expect(result.installed).toBe(false);
        expect(harness.calls).toEqual([]);
    });

    it('does not change the fingerprint when source files change', () => {
        const harness = createHarness();
        const before = computeFingerprint(harness.root, harness.runtime);
        fs.writeFileSync(path.join(harness.root, 'app.ts'), 'export {};\n');
        const after = computeFingerprint(harness.root, harness.runtime);

        expect(after).toBe(before);
    });

    it('rejects a DEV_HOST value that includes a scheme, path, or port', () => {
        expect(() => assertConfiguredDevHost('http://192.0.2.10')).toThrow(
            /DEV_HOST must be a hostname/
        );
        expect(() => assertConfiguredDevHost('192.0.2.10:5173')).toThrow(
            /DEV_HOST must be a hostname/
        );
        expect(() => assertConfiguredDevHost('192.0.2.10')).not.toThrow();
        expect(() => assertConfiguredDevHost('')).not.toThrow();
    });

    it('keeps the helper executable through the shell wrapper', () => {
        const wrapper = path.join(
            path.dirname(new URL(import.meta.url).pathname),
            'dev-start.sh'
        );
        expect(fs.existsSync(wrapper)).toBe(true);
        execFileSync('sh', ['-n', wrapper]);
    });
});
