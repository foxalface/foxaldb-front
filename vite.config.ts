import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';
import path from 'path';
import UnpluginInjectPreload from 'unplugin-inject-preload/vite';

function isValidDevHost(value: string): boolean {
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

const configuredDevHost: string =
    process.env.VITE_DEV_HOST || process.env.DEV_HOST || '';

if (configuredDevHost !== '' && !isValidDevHost(configuredDevHost)) {
    throw new Error(
        'DEV_HOST must be a hostname or IPv4 address without a scheme, path, or port.'
    );
}

// Allow only loopback plus the explicitly configured development host.
// HMR follows the browser page host so localhost and LAN can coexist.
const allowedHosts = ['localhost', '127.0.0.1'];
if (configuredDevHost !== '' && !allowedHosts.includes(configuredDevHost)) {
    allowedHosts.push(configuredDevHost);
}

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        react(),
        visualizer({
            filename: './stats/stats.html',
            open: false,
        }),
        UnpluginInjectPreload({
            files: [
                {
                    entryMatch: /logo-light.png$/,
                    outputMatch: /logo-light-.*.png$/,
                },
                {
                    entryMatch: /logo-dark.png$/,
                    outputMatch: /logo-dark-.*.png$/,
                },
            ],
        }),
    ],
    server: {
        host: true,
        allowedHosts,
    },
    optimizeDeps: {
        include: ['frimousse'],
    },
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    },
    build: {
        rollupOptions: {
            external: (id) => /__test__/.test(id),
            output: {
                manualChunks(id) {
                    if (id.includes('node_modules')) {
                        if (
                            id.includes('@xyflow/react') ||
                            id.includes('@xyflow/system') ||
                            id.includes('/@xyflow/')
                        ) {
                            return 'react-flow';
                        }
                        if (
                            id.includes('monaco-editor') ||
                            id.includes('@monaco-editor')
                        ) {
                            return 'monaco';
                        }
                        if (
                            id.includes('/react/') ||
                            id.includes('/react-dom/') ||
                            id.includes('react-router') ||
                            id.includes('/scheduler/')
                        ) {
                            return 'vendor';
                        }
                    }

                    if (
                        id.includes('/src/templates-data/templates/') ||
                        id.includes('/src/templates-data/templates-data.ts')
                    ) {
                        return 'templates';
                    }
                },
                assetFileNames: (assetInfo) => {
                    if (
                        assetInfo.names &&
                        assetInfo.originalFileNames.some((name) =>
                            name.startsWith('src/assets/templates/')
                        )
                    ) {
                        return 'assets/[name][extname]';
                    }
                    return 'assets/[name]-[hash][extname]';
                },
            },
        },
    },
});
