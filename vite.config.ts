import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    // Root-relative, so no Node path helpers are needed.
    alias: { '@': '/src' },
  },
  build: {
    // Images are already WebP; keep them as separate cacheable files.
    assetsInlineLimit: 4096,
    rollupOptions: {
      output: {
        manualChunks: { react: ['react', 'react-dom', 'react-router-dom'] },
      },
    },
  },
});
