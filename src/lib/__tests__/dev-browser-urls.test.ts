import { describe, expect, it } from 'vitest';
import {
    authorizedDevHosts,
    isValidDevHost,
    resolveBrowserServiceUrls,
} from '../dev-browser-urls';

const lanHost = '192.0.2.10';
const staleHost = '192.0.2.12';

const lanConfigured = {
    apiBaseUrl: `http://${lanHost}:8000/api`,
    backendUrl: `http://${lanHost}:8000`,
    reverbHost: lanHost,
    devHost: lanHost,
    isDev: true,
};

describe('development browser URL resolution', () => {
    it('uses localhost API and Reverb when the SPA is opened on localhost', () => {
        expect(
            resolveBrowserServiceUrls({
                ...lanConfigured,
                browserHostname: 'localhost',
            })
        ).toEqual({
            apiBaseUrl: 'http://localhost:8000/api',
            backendUrl: 'http://localhost:8000',
            reverbHost: 'localhost',
        });
    });

    it('uses 127.0.0.1 API and Reverb when the SPA is opened on loopback', () => {
        expect(
            resolveBrowserServiceUrls({
                ...lanConfigured,
                browserHostname: '127.0.0.1',
            })
        ).toEqual({
            apiBaseUrl: 'http://127.0.0.1:8000/api',
            backendUrl: 'http://127.0.0.1:8000',
            reverbHost: '127.0.0.1',
        });
    });

    it('keeps the authorized LAN API and Reverb hosts', () => {
        expect(
            resolveBrowserServiceUrls({
                ...lanConfigured,
                browserHostname: lanHost,
            })
        ).toEqual({
            apiBaseUrl: `http://${lanHost}:8000/api`,
            backendUrl: `http://${lanHost}:8000`,
            reverbHost: lanHost,
        });
    });

    it('keeps localhost usable when the configured LAN address is stale', () => {
        expect(
            resolveBrowserServiceUrls({
                apiBaseUrl: `http://${staleHost}:8000/api`,
                backendUrl: `http://${staleHost}:8000`,
                reverbHost: staleHost,
                devHost: staleHost,
                isDev: true,
                browserHostname: 'localhost',
            })
        ).toEqual({
            apiBaseUrl: 'http://localhost:8000/api',
            backendUrl: 'http://localhost:8000',
            reverbHost: 'localhost',
        });
    });

    it('falls back to localhost development hosts when DEV_HOST is missing', () => {
        expect(authorizedDevHosts(undefined)).toEqual([
            'localhost',
            '127.0.0.1',
        ]);
        expect(
            resolveBrowserServiceUrls({
                apiBaseUrl: 'http://localhost:8000/api',
                backendUrl: 'http://localhost:8000',
                reverbHost: 'localhost',
                isDev: true,
                browserHostname: '127.0.0.1',
            })
        ).toEqual({
            apiBaseUrl: 'http://127.0.0.1:8000/api',
            backendUrl: 'http://127.0.0.1:8000',
            reverbHost: '127.0.0.1',
        });
    });

    it('does not construct credentialed destinations from unexpected browser hosts', () => {
        expect(
            resolveBrowserServiceUrls({
                ...lanConfigured,
                browserHostname: 'evil.example',
            })
        ).toEqual({
            apiBaseUrl: `http://${lanHost}:8000/api`,
            backendUrl: `http://${lanHost}:8000`,
            reverbHost: lanHost,
        });
    });

    it('preserves explicit non-Docker custom API endpoints', () => {
        expect(
            resolveBrowserServiceUrls({
                apiBaseUrl: 'http://api.internal.test:9000/api',
                backendUrl: 'http://api.internal.test:9000',
                reverbHost: 'reverb.internal.test',
                isDev: true,
                browserHostname: 'localhost',
            })
        ).toEqual({
            apiBaseUrl: 'http://api.internal.test:9000/api',
            backendUrl: 'http://api.internal.test:9000',
            reverbHost: 'reverb.internal.test',
        });
    });

    it('leaves production URL configuration unchanged', () => {
        expect(
            resolveBrowserServiceUrls({
                apiBaseUrl: 'https://api.example.com/api',
                backendUrl: 'https://api.example.com',
                reverbHost: 'ws.example.com',
                devHost: lanHost,
                isDev: false,
                browserHostname: 'localhost',
            })
        ).toEqual({
            apiBaseUrl: 'https://api.example.com/api',
            backendUrl: 'https://api.example.com',
            reverbHost: 'ws.example.com',
        });
    });

    it('preserves the /api prefix and service ports', () => {
        const resolved = resolveBrowserServiceUrls({
            ...lanConfigured,
            browserHostname: 'localhost',
        });

        expect(resolved.apiBaseUrl.endsWith('/api')).toBe(true);
        expect(resolved.apiBaseUrl).toContain(':8000/api');
        expect(resolved.backendUrl).toBe('http://localhost:8000');
        expect(resolved.backendUrl.endsWith('/')).toBe(false);
    });

    it('rejects malformed DEV_HOST values', () => {
        expect(isValidDevHost('localhost')).toBe(true);
        expect(isValidDevHost(lanHost)).toBe(true);
        expect(isValidDevHost('http://192.0.2.10')).toBe(false);
        expect(isValidDevHost('192.0.2.10:5173')).toBe(false);
        expect(isValidDevHost('192.0.2.10/path')).toBe(false);
        expect(authorizedDevHosts('http://192.0.2.10')).toEqual([
            'localhost',
            '127.0.0.1',
        ]);
    });
});
