function required(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (!value) {
    throw new Error(`環境変数 ${name} が設定されていません`);
  }
  return value;
}

// DATABASE_URL を優先し、未設定なら POSTGRES_* から組み立てる。
// パスワードはコードに持たず、環境変数 / Secret からのみ読み込む。
function resolveDatabaseUrl(): string {
  const explicit = process.env.DATABASE_URL;
  if (explicit) {
    return explicit;
  }
  const url = new URL('postgres://localhost');
  url.username = process.env.POSTGRES_USER ?? 'atlasbank';
  url.password = process.env.POSTGRES_PASSWORD ?? '';
  url.hostname = process.env.POSTGRES_HOST ?? 'localhost';
  url.port = process.env.POSTGRES_PORT ?? '5432';
  url.pathname = `/${process.env.POSTGRES_DB ?? 'atlasbank'}`;
  return url.toString();
}

export const config = {
  env: process.env.NODE_ENV ?? 'development',
  databaseUrl: resolveDatabaseUrl(),
  jwtSecret: required('JWT_SECRET', 'dev-only-secret-change-me'),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '12h',
  seedDemoData: (process.env.SEED_DEMO_DATA ?? 'true') === 'true',
};
