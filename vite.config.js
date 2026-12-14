import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer';

export default defineConfig({
  base: './',
  plugins: [tailwindcss(), ViteImageOptimizer({ jpg: { quality: 78 }, jpeg: { quality: 78 } })],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        taylor: resolve(import.meta.dirname, 'taylor-imoveis/index.html'),
      },
    },
  },
});
