import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import seoPlugin from './scripts/seo-plugin.mjs';

export default defineConfig({
    plugins: [react(), seoPlugin()],
    envPrefix: ['VITE_', 'REACT_APP_'],
    test: {
        environment: 'jsdom',
        globals: true,
        setupFiles: './src/setupTests.js',
    },
});
