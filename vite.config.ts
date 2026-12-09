import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(import.meta.dirname, 'index.html'),
        coaching: path.resolve(import.meta.dirname, 'coaching/index.html'),
        quiz: path.resolve(import.meta.dirname, 'coaching/quiz/index.html'),
        offer: path.resolve(import.meta.dirname, 'coaching/tools/offer/index.html'),
        level: path.resolve(import.meta.dirname, 'coaching/tools/level/index.html'),
        promo: path.resolve(import.meta.dirname, 'coaching/tools/promo/index.html'),
        bullets: path.resolve(import.meta.dirname, 'coaching/tools/bullets/index.html'),
        negotiate: path.resolve(import.meta.dirname, 'coaching/tools/negotiate/index.html'),
        interview: path.resolve(import.meta.dirname, 'coaching/tools/interview/index.html'),
        headline: path.resolve(import.meta.dirname, 'coaching/tools/headline/index.html'),
        posts: path.resolve(import.meta.dirname, 'coaching/tools/posts/index.html'),
        match: path.resolve(import.meta.dirname, 'coaching/tools/match/index.html'),
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
      '@components': path.resolve(import.meta.dirname, './src/components'),
      '@styles': path.resolve(import.meta.dirname, './src/styles'),
      '@hooks': path.resolve(import.meta.dirname, './src/hooks'),
      '@utils': path.resolve(import.meta.dirname, './src/utils'),
      '@types': path.resolve(import.meta.dirname, './src/types'),
      '@data': path.resolve(import.meta.dirname, './src/data'),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "styles/abstracts" as *;\n`,
        loadPaths: [path.resolve(import.meta.dirname, './src')],
      },
    },
  },
});