import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Default `/` — root hosting or custom domain. For GitHub Project Pages use
// `npm run build:gh-pages` (base `/PortfolioBulichbka/`) or `vite build --base=/your-repo/`.
export default defineConfig({
    plugins: [react()],
    base: '/',
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    },
});
