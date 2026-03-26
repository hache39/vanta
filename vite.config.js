import { defineConfig } from 'vite';

export default defineConfig({
  root: '.',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
  publicDir: 'public',
  css: {
    preprocessorOptions: {
      scss: {
        // silence deprecation warnings de Sass moderno
        quietDeps: true,
      },
    },
  },
});
