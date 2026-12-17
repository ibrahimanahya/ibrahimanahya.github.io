import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// User site: https://ibrahimanahya.github.io/ is served from the domain root.
export default defineConfig({
  base: '/',
  plugins: [react()],
  build: { sourcemap: false, assetsInlineLimit: 0 },
  test: { include: ['tests/unit/**/*.test.ts'], environment: 'node' },
});
