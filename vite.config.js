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
        taylor_imoveis: resolve(import.meta.dirname, 'taylor-imoveis/imoveis.html'),
        taylor_imovel: resolve(import.meta.dirname, 'taylor-imoveis/imovel.html'),
        taylor_sobre: resolve(import.meta.dirname, 'taylor-imoveis/sobre.html'),
        taylor_contato: resolve(import.meta.dirname, 'taylor-imoveis/contato.html'),
        taylor_anuncie: resolve(import.meta.dirname, 'taylor-imoveis/anuncie.html'),
      },
    },
  },
});
