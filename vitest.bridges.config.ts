import { defineConfig } from 'vitest/config';
// Additional suite, not a replacement for existing components/site regressions.
export default defineConfig({ test: { environment: 'jsdom', setupFiles: ['./tests/setup.ts'], include: ['tests/bridges.test.tsx'] } });
