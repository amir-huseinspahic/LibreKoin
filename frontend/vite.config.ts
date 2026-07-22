import tailwindcss from '@tailwindcss/vite';
import vue from '@vitejs/plugin-vue';
import path from 'path';
import { defineConfig } from 'vite';
import symfonyPlugin from 'vite-plugin-symfony';

// https://vite.dev/config/
export default defineConfig({
    plugins: [vue(), symfonyPlugin(), tailwindcss()],
    base: '/',
    server: {
        host: '0.0.0.0',
        port: 3000,
        origin: 'http://localhost:3000',
        strictPort: true,
    },
    build: {
        outDir: '../public/build',
        emptyOutDir: true,
        rolldownOptions: {
            input: {
                app: path.resolve(__dirname, 'src/main.ts'),
            },
            output: {
                manualChunks(id) {
                    if (id.includes('node_modules')) {
                        return 'vendor';
                    }
                },
            },
        },
    },
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    },
});
