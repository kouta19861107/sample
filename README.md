# タスク管理アプリ

シンプルなタスク管理アプリです。Next.js + Tailwind CSS で構築されています。

## 機能

- タスクの追加（Enterキーまたは「追加」ボタン）
- 完了チェック（丸ボタンをクリック）
- 削除（タスクにホバーして×ボタンをクリック）
- フィルター（すべて / 未完了 / 完了済み）
- 完了済みの一括削除

## 開発環境のセットアップ

```bash
npm install
npm run dev
```

http://localhost:3000 で確認できます。

## Vercel へのデプロイ

### 方法1: Vercel CLI

```bash
npm install -g vercel
vercel
```

### 方法2: GitHub 連携

1. このリポジトリを GitHub にプッシュ
2. [vercel.com](https://vercel.com) でプロジェクトをインポート
3. フレームワークプリセット: **Next.js** を選択
4. デプロイ

## 技術スタック

- [Next.js 14](https://nextjs.org/) (App Router)
- [React 18](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- TypeScript
