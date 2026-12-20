import { afterEach, describe, expect, it, vi } from 'vitest';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe('config.databaseUrl', () => {
  it('DATABASE_URL 未設定でも import は成功し、利用時に例外になる', async () => {
    vi.stubEnv('DATABASE_URL', '');
    vi.resetModules();
    const { config } = await import('./config');

    expect(() => config.databaseUrl).toThrow('DATABASE_URL');
  });

  it('DATABASE_URL が設定されていればその値を返す', async () => {
    vi.stubEnv('DATABASE_URL', 'postgres://test@localhost:5432/test');
    vi.resetModules();
    const { config } = await import('./config');

    expect(config.databaseUrl).toBe('postgres://test@localhost:5432/test');
  });
});

describe('pool', () => {
  it('DATABASE_URL 未設定でも import は成功し、初回利用時に例外になる', async () => {
    vi.stubEnv('DATABASE_URL', '');
    vi.resetModules();
    delete (globalThis as { atlasbankPool?: unknown }).atlasbankPool;
    const { pool } = await import('./db/pool');

    expect(() => pool.query('SELECT 1')).toThrow('DATABASE_URL');
  });
});
