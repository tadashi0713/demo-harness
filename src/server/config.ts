function required(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (!value) {
    throw new Error(`環境変数 ${name} が設定されていません`);
  }
  return value;
}

export const config = {
  env: process.env.NODE_ENV ?? 'development',
  // DATABASE_URL は実際に使うとき (接続プール生成時) に検証する。
  // import 時に評価すると、環境変数のない `next build` のページデータ収集で失敗するため getter にする。
  // 未設定のまま使えば従来どおり例外になる (fail closed)。既定値・ダミー URL は持たない。
  get databaseUrl(): string {
    return required('DATABASE_URL');
  },
  jwtSecret: required('JWT_SECRET', 'dev-only-secret-change-me'),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '12h',
  seedDemoData: (process.env.SEED_DEMO_DATA ?? 'true') === 'true',
};
