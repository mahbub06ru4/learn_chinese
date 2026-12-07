/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

// Served from the root of skilldev_chinese.khoozo.com (GitHub Pages, custom domain). Hash routing is used,
// so no server-side fallback is needed.
export default defineConfig({
  base: '/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
      '@skilldev/core': path.resolve(import.meta.dirname, '../../packages/core/src/index.ts'),
    },
  },
  server: { fs: { allow: ['..'] } },
  test: { environment: 'node', include: ['tests/**/*.test.{ts,tsx}'], setupFiles: ['tests/setup.ts'] },
});
