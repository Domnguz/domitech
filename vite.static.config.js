import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { cpSync, existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

function copyDomitechAssets() {
    return {
        name: 'copy-domitech-static-assets',
        closeBundle() {
            const srcImages = resolve(__dirname, 'public/images/services');
            const destImages = resolve(__dirname, 'dist/images/services');
            if (existsSync(srcImages)) {
                mkdirSync(destImages, { recursive: true });
                cpSync(srcImages, destImages, { recursive: true });
            }

            const srcRobots = resolve(__dirname, 'public/robots.txt');
            const destRobots = resolve(__dirname, 'dist/robots.txt');
            if (existsSync(srcRobots)) {
                cpSync(srcRobots, destRobots);
            }
        },
    };
}

export default defineConfig({
    plugins: [
        react(),
        tailwindcss(),
        copyDomitechAssets(),
    ],
    publicDir: false,
    build: {
        outDir: 'dist',
        emptyOutDir: true,
        rollupOptions: {
            output: {
                manualChunks: {
                    react: ['react', 'react-dom'],
                    motion: ['framer-motion'],
                    icons: ['lucide-react'],
                },
            },
        },
    },
});
