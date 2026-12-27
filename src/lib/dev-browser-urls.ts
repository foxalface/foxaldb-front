const LOOPBACK_HOSTS = ['localhost', '127.0.0.1'] as const;

const DEFAULT_API_BASE_URL = 'http://localhost:8000/api';
const DEFAULT_BACKEND_URL = 'http://localhost:8000';
const DEFAULT_REVERB_HOST = 'localhost';

export interface BrowserServiceUrlInput {
    apiBaseUrl: string;
    backendUrl: string;
    reverbHost: string;
    devHost?: string;
    isDev: boolean;
    browserHostname?: string;
}

export interface BrowserServiceUrls {
    apiBaseUrl: string;
    backendUrl: string;
    reverbHost: string;
}

export function isValidDevHost(value: string): boolean {
    if (
        value === '' ||
        value.includes('://') ||
        value.includes('/') ||
        value.includes(':') ||
        value.includes(' ') ||
        value.includes(',')
    ) {
        return false;
    }

    if (/^(?:\d{1,3}\.){3}\d{1,3}$/.test(value)) {
        return value.split('.').every((octet) => {
            const parsed = Number(octet);
            return parsed >= 0 && parsed <= 255 && String(parsed) === octet;
        });
    }

    return /^(localhost|[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)*$/.test(
        value
    );
}

export function authorizedDevHosts(devHost?: string): string[] {
    const hosts: string[] = [...LOOPBACK_HOSTS];
    if (
        typeof devHost === 'string' &&
        isValidDevHost(devHost) &&
        !hosts.includes(devHost)
    ) {
        hosts.push(devHost);
    }

    return hosts;
}

function hostnameFromUrl(url: string): string | null {
    try {
        return new URL(url).hostname;
    } catch {
        return null;
    }
}

function replaceUrlHostname(url: string, hostname: string): string {
    return url.replace(/^(https?:\/\/)(\[[^\]]+\]|[^/:?#]+)/, `$1${hostname}`);
}

function isAuthorizedDevelopmentHost(
    hostname: string | null,
    allowedHosts: string[]
): boolean {
    return hostname !== null && allowedHosts.includes(hostname);
}

export function resolveBrowserServiceUrls(
    input: BrowserServiceUrlInput
): BrowserServiceUrls {
    const configured: BrowserServiceUrls = {
        apiBaseUrl: input.apiBaseUrl || DEFAULT_API_BASE_URL,
        backendUrl: input.backendUrl || DEFAULT_BACKEND_URL,
        reverbHost: input.reverbHost || DEFAULT_REVERB_HOST,
    };

    if (!input.isDev) {
        return configured;
    }

    const allowedHosts = authorizedDevHosts(input.devHost);
    const browserHostname = input.browserHostname;
    if (
        browserHostname === undefined ||
        !allowedHosts.includes(browserHostname)
    ) {
        return configured;
    }

    const apiHost = hostnameFromUrl(configured.apiBaseUrl);
    const backendHost = hostnameFromUrl(configured.backendUrl);
    const reverbIsAuthorized = allowedHosts.includes(configured.reverbHost);

    return {
        apiBaseUrl: isAuthorizedDevelopmentHost(apiHost, allowedHosts)
            ? replaceUrlHostname(configured.apiBaseUrl, browserHostname)
            : configured.apiBaseUrl,
        backendUrl: isAuthorizedDevelopmentHost(backendHost, allowedHosts)
            ? replaceUrlHostname(configured.backendUrl, browserHostname)
            : configured.backendUrl,
        reverbHost: reverbIsAuthorized
            ? browserHostname
            : configured.reverbHost,
    };
}

export function resolveRuntimeBrowserServiceUrls(): BrowserServiceUrls {
    return resolveBrowserServiceUrls({
        apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? DEFAULT_API_BASE_URL,
        backendUrl: import.meta.env.VITE_BACKEND_URL ?? DEFAULT_BACKEND_URL,
        reverbHost: import.meta.env.VITE_REVERB_HOST ?? DEFAULT_REVERB_HOST,
        devHost: import.meta.env.VITE_DEV_HOST,
        isDev: import.meta.env.DEV,
        browserHostname:
            typeof window === 'undefined'
                ? undefined
                : window.location.hostname,
    });
}
