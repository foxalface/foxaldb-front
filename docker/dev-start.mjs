import { spawn, execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const FINGERPRINT_FORMAT_VERSION = 1;
export const MARKER_NAME = '.dev-deps-fingerprint';

const VITE_ARGS = ['--host', '0.0.0.0'];

/**
 * @typedef {object} RuntimeInfo
 * @property {string} nodeVersion
 * @property {string} npmVersion
 * @property {string} platform
 * @property {string} arch
 * @property {string} abi
 * @property {string} libc
 */

/**
 * @typedef {object} EnsureOptions
 * @property {string} [root]
 * @property {RuntimeInfo} [runtime]
 * @property {(root: string) => void} [runNpmCi]
 * @property {(message: string) => void} [log]
 */

export function detectLibc(report = process.report?.getReport?.()) {
    if (process.platform !== 'linux') {
        return 'n/a';
    }

    const glibc = report?.header?.glibcVersionRuntime;
    if (typeof glibc === 'string' && glibc !== '') {
        return `glibc-${glibc}`;
    }

    return 'musl-or-unknown';
}

export function readNpmVersion() {
    return execFileSync('npm', ['-v'], {
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'pipe'],
    }).trim();
}

/**
 * @param {Partial<RuntimeInfo>} [overrides]
 * @returns {RuntimeInfo}
 */
export function getRuntimeInfo(overrides = {}) {
    return {
        nodeVersion: overrides.nodeVersion ?? process.version,
        npmVersion: overrides.npmVersion ?? readNpmVersion(),
        platform: overrides.platform ?? process.platform,
        arch: overrides.arch ?? process.arch,
        abi: overrides.abi ?? process.versions.modules,
        libc: overrides.libc ?? detectLibc(),
    };
}

/**
 * @param {RuntimeInfo} runtime
 * @returns {string[]}
 */
export function nativePackageNames(runtime) {
    if (runtime.platform === 'linux') {
        const libc = runtime.libc.startsWith('glibc-') ? 'gnu' : 'musl';
        return [
            `@esbuild/linux-${runtime.arch}`,
            `@rollup/rollup-linux-${runtime.arch}-${libc}`,
        ];
    }

    if (runtime.platform === 'darwin') {
        return [
            `@esbuild/darwin-${runtime.arch}`,
            `@rollup/rollup-darwin-${runtime.arch}`,
        ];
    }

    return [];
}

function readRequiredFile(root, name) {
    const filePath = path.join(root, name);
    if (!fs.existsSync(filePath)) {
        throw new Error(
            `Missing ${name}. Restore the file and restart the frontend.`
        );
    }

    return fs.readFileSync(filePath);
}

function addHashPart(hash, label, value) {
    const buffer = Buffer.isBuffer(value) ? value : Buffer.from(String(value));
    hash.update(label);
    hash.update('\0');
    hash.update(String(buffer.length));
    hash.update('\0');
    hash.update(buffer);
    hash.update('\0');
}

/**
 * @param {string} root
 * @param {RuntimeInfo} [runtime]
 */
export function computeFingerprint(root, runtime = getRuntimeInfo()) {
    const hash = crypto.createHash('sha256');
    addHashPart(hash, 'format', String(FINGERPRINT_FORMAT_VERSION));
    addHashPart(hash, 'package.json', readRequiredFile(root, 'package.json'));
    addHashPart(
        hash,
        'package-lock.json',
        readRequiredFile(root, 'package-lock.json')
    );

    const npmrcPath = path.join(root, '.npmrc');
    addHashPart(
        hash,
        '.npmrc',
        fs.existsSync(npmrcPath) ? fs.readFileSync(npmrcPath) : ''
    );
    addHashPart(hash, 'node', runtime.nodeVersion);
    addHashPart(hash, 'npm', runtime.npmVersion);
    addHashPart(hash, 'platform', runtime.platform);
    addHashPart(hash, 'arch', runtime.arch);
    addHashPart(hash, 'abi', runtime.abi);
    addHashPart(hash, 'libc', runtime.libc);

    return hash.digest('hex');
}

export function markerPath(root) {
    return path.join(root, 'node_modules', MARKER_NAME);
}

export function readMarker(root) {
    const filePath = markerPath(root);
    if (!fs.existsSync(filePath)) {
        return null;
    }

    return fs.readFileSync(filePath, 'utf8').trim();
}

export function removeMarker(root) {
    const filePath = markerPath(root);
    if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
    }
}

export function writeMarkerAtomic(root, fingerprint) {
    const nodeModules = path.join(root, 'node_modules');
    if (!fs.existsSync(nodeModules)) {
        throw new Error(
            'Cannot write the dependency fingerprint because node_modules is missing.'
        );
    }

    const destination = markerPath(root);
    const temporary = path.join(
        nodeModules,
        `${MARKER_NAME}.${process.pid}.${crypto.randomBytes(6).toString('hex')}.tmp`
    );

    fs.writeFileSync(temporary, `${fingerprint}\n`, { encoding: 'utf8' });
    fs.renameSync(temporary, destination);
}

export function readLockfileViteVersion(root) {
    const lockfile = JSON.parse(
        fs.readFileSync(path.join(root, 'package-lock.json'), 'utf8')
    );
    const version = lockfile?.packages?.['node_modules/vite']?.version;
    return typeof version === 'string' ? version : null;
}

/**
 * @param {string} root
 * @param {RuntimeInfo} [runtime]
 * @returns {string[]}
 */
export function checkIntegrity(root, runtime = getRuntimeInfo()) {
    const reasons = [];
    const nodeModules = path.join(root, 'node_modules');

    if (
        !fs.existsSync(nodeModules) ||
        !fs.statSync(nodeModules).isDirectory()
    ) {
        reasons.push('node_modules is missing');
        return reasons;
    }

    const viteBin = path.join(nodeModules, '.bin', 'vite');
    if (!fs.existsSync(viteBin)) {
        reasons.push('local Vite executable is missing');
    }

    const vitePackagePath = path.join(nodeModules, 'vite', 'package.json');
    if (!fs.existsSync(vitePackagePath)) {
        reasons.push('installed Vite package metadata is missing');
    } else {
        const installed = JSON.parse(
            fs.readFileSync(vitePackagePath, 'utf8')
        ).version;
        const expected = readLockfileViteVersion(root);
        if (expected === null) {
            reasons.push('package-lock.json does not declare Vite');
        } else if (installed !== expected) {
            reasons.push(
                `installed Vite ${installed} does not match lockfile ${expected}`
            );
        }
    }

    for (const packageName of nativePackageNames(runtime)) {
        const packageJson = path.join(nodeModules, packageName, 'package.json');
        if (!fs.existsSync(packageJson)) {
            reasons.push(`native package ${packageName} is missing`);
        }
    }

    return reasons;
}

export function defaultRunNpmCi(root) {
    execFileSync('npm', ['ci'], {
        cwd: root,
        stdio: 'inherit',
        env: process.env,
    });
}

/**
 * @param {EnsureOptions} [options]
 */
export function ensureDependencies(options = {}) {
    const root = options.root ?? process.cwd();
    const runtime = options.runtime ?? getRuntimeInfo();
    const runNpmCi = options.runNpmCi ?? defaultRunNpmCi;
    const log = options.log ?? console.log;

    const fingerprint = computeFingerprint(root, runtime);
    const stored = readMarker(root);
    const integrityProblems = checkIntegrity(root, runtime);

    if (stored === fingerprint && integrityProblems.length === 0) {
        log('Dependencies are current. Skipping npm ci.');
        return { installed: false, fingerprint };
    }

    if (stored === null) {
        log('Dependency fingerprint is missing. Running npm ci.');
    } else if (stored !== fingerprint) {
        log('Dependency fingerprint changed. Running npm ci.');
    } else {
        log(
            `Installed dependencies are incomplete (${integrityProblems.join('; ')}). Running npm ci.`
        );
    }

    fs.mkdirSync(path.join(root, 'node_modules'), { recursive: true });
    removeMarker(root);

    try {
        runNpmCi(root);
    } catch (error) {
        removeMarker(root);
        const detail = error instanceof Error ? error.message : String(error);
        throw new Error(
            `npm ci failed. Vite will not start with a partial install. Fix the error and restart the frontend. ${detail}`
        );
    }

    const postInstallProblems = checkIntegrity(root, runtime);
    if (postInstallProblems.length > 0) {
        removeMarker(root);
        throw new Error(
            `npm ci finished but essential dependencies are still missing (${postInstallProblems.join('; ')}). Restart the frontend to retry.`
        );
    }

    const fingerprintAfter = computeFingerprint(root, runtime);
    if (fingerprintAfter !== fingerprint) {
        removeMarker(root);
        throw new Error(
            'Dependency files changed during npm ci. Restart the frontend to install from the current lockfile.'
        );
    }

    writeMarkerAtomic(root, fingerprintAfter);
    log('Dependency installation completed.');
    return { installed: true, fingerprint: fingerprintAfter };
}

export function startVite(root = process.cwd()) {
    const viteBin = path.join(root, 'node_modules', '.bin', 'vite');
    const child = spawn(viteBin, VITE_ARGS, {
        cwd: root,
        stdio: 'inherit',
        env: process.env,
    });

    const forward = (signal) => {
        if (!child.killed) {
            child.kill(signal);
        }
    };

    process.on('SIGINT', () => forward('SIGINT'));
    process.on('SIGTERM', () => forward('SIGTERM'));

    child.on('exit', (code, signal) => {
        if (signal) {
            process.kill(process.pid, signal);
            return;
        }

        process.exit(code ?? 1);
    });

    child.on('error', (error) => {
        console.error(`Failed to start Vite: ${error.message}`);
        process.exit(1);
    });
}

export function assertConfiguredDevHost(
    value = process.env.VITE_DEV_HOST || process.env.DEV_HOST || ''
) {
    if (value === '') {
        return;
    }

    if (
        value.includes('://') ||
        value.includes('/') ||
        value.includes(':') ||
        value.includes(' ') ||
        value.includes(',')
    ) {
        throw new Error(
            'DEV_HOST must be a hostname or IPv4 address without a scheme, path, or port.'
        );
    }
}

export function main(root = process.cwd()) {
    try {
        assertConfiguredDevHost();
        ensureDependencies({ root });
        startVite(root);
    } catch (error) {
        const detail = error instanceof Error ? error.message : String(error);
        console.error(detail);
        process.exit(1);
    }
}

const invokedDirectly =
    process.argv[1] !== undefined &&
    path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (invokedDirectly) {
    main();
}
