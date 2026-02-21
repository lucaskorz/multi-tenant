import path from 'node:path';

import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    clearMocks: true,
    setupFiles: ['./vitest.setup.ts'],
    exclude: [
      'dist/**',
      'node_modules/**'
    ],
    coverage: {
      provider: 'v8',
      exclude: [
        'dist/**'
      ],
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@application': path.resolve(__dirname, 'src/application'),
      '@domain': path.resolve(__dirname, 'src/domain'),
      '@infra': path.resolve(__dirname, 'src/infra'),
      '@presentation': path.resolve(__dirname, 'src/presentation'),
      '@shared': path.resolve(__dirname, 'src/shared'),
      '@lib': path.resolve(__dirname, 'src/lib'),
      '@tests': path.resolve(__dirname, '__tests__'),
    },
  },
});