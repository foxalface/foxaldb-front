# Frontend development dependency startup

The development container starts through [`docker/dev-start.sh`](../../docker/dev-start.sh). The helper exists so a bind-mounted frontend can keep Linux dependencies in a named `node_modules` volume without running `npm ci` on every ordinary start, and without silently serving a stale install.

Host `npm` development is separate. On the host, install with `npm ci` or `npm install` as usual. The helper is the container startup contract.

## Fingerprint inputs

The helper stores a SHA-256 fingerprint in `node_modules/.dev-deps-fingerprint`. The hash includes:

- fingerprint format version
- `package.json` contents
- `package-lock.json` contents
- `.npmrc` contents when that file exists
- Node.js version
- npm version
- operating system
- CPU architecture
- Node ABI (`process.versions.modules`)
- libc/runtime identity when available

File timestamps, container IDs, and source files outside those manifests are not included. A source-only change does not reinstall dependencies.

## Startup behavior

1. If the stored fingerprint matches and essential artifacts are present, Vite starts and `npm ci` is skipped.
2. If the marker is missing, the fingerprint changed, or essential artifacts are missing, the helper removes any previous marker and runs lockfile-strict `npm ci`.
3. After a successful install, the helper rechecks the artifacts and fingerprint inputs, then writes the marker with a temporary file and rename.
4. If installation fails, is interrupted, or the manifests change during install, no success marker is written and Vite does not start. The next container start retries once per start.

Essential artifact checks are intentionally lightweight: `node_modules`, the local Vite executable, installed Vite metadata matching the lockfile, and the platform native esbuild/Rollup packages. They do not prove that every package is intact.

A matching install does not contact the npm registry.

## Restart and refresh

Synchronization happens at container startup only. After changing `package.json` or `package-lock.json`, restart the frontend container.

To force a refresh, restart the frontend after removing `node_modules/.dev-deps-fingerprint` from the dependency volume, or recreate the frontend so the helper can run `npm ci` again. Do not delete unrelated Docker volumes to refresh frontend dependencies.

## Husky

The development container sets `HUSKY=0` so `npm ci` does not try to install Git hooks. The slim Node image does not include Git. Host Git hooks are unchanged.
