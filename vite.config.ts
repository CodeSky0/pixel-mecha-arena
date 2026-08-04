import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    target: 'esnext',
    minify: false,
    sourcemap: false,
  },
  server: {
    port: 3000,
    open: true,
  },
});
