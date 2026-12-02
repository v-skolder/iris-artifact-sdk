import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    lib: {
      entry: 'src/index.ts',
      name: 'IrisArtifactSDK',
      formats: ['iife'],
      fileName: () => 'index.js',
    },
  },
});