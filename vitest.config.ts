import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
    // DB はモックするため接続先は使われない（パスワードなしのダミー URL）
    env: { JWT_SECRET: 'test-secret', DATABASE_URL: 'postgres://test@localhost:5432/test', TZ: 'Asia/Tokyo' },
    reporters: ['default', 'junit'],
    outputFile: { junit: 'reports/junit.xml' },
    coverage: {
      provider: 'v8',
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/**/*.test.ts'],
      reporter: ['text', 'lcov'],
      reportsDirectory: 'reports/coverage',
    },
  },
});
