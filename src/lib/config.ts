// ブラウザ側の設定。NEXT_PUBLIC_ 付きの環境変数はビルド時に埋め込まれる
export const clientConfig = {
  // localStorage のキー名の名前空間（同一オリジンで複数アプリを動かす場合に変更する）
  storageNamespace: process.env.NEXT_PUBLIC_STORAGE_NAMESPACE ?? 'atlasbank',
};
