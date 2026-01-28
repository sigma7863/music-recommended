# 🎧 Music Finder

好みに合う曲を探して、その場で再生できるWebアプリケーション

## 🎯 機能

- ✅ ジャンル、ムード、エネルギーレベルで好みを設定
- ✅ YouTube Data API で音楽を検索
- ✅ スコアリングシステムでおすすめをランキング
- ✅ YouTubeプレイヤーで直接再生
- ✅ レスポンシブデザイン

## 🛠 技術スタック

- **Frontend**: Next.js 16 (App Router), React, TypeScript
- **Styling**: Tailwind CSS
- **API**: YouTube Data API v3
- **Player**: YouTube IFrame Player API

## 🚀 セットアップ

### 1. 環境変数の設定

`.env.local` ファイルを作成し、YouTube Data API v3 のキーを設定：

```bash
YOUTUBE_API_KEY=your_youtube_api_key_here
```

### 2. 開発サーバーの起動

```bash
bun dev
```

### 3. ブラウザで確認

[http://localhost:3000](http://localhost:3000) を開いてください。

## 📁 プロジェクト構成

```
src/
 ├─ app/
 │   ├─ page.tsx              # メインページ
 │   └─ api/recommend/route.ts # レコメンドAPI
 ├─ components/
 │   ├─ PreferenceForm.tsx    # 好み設定フォーム
 │   ├─ VideoCard.tsx         # 動画カード
 │   └─ YouTubePlayer.tsx     # YouTubeプレイヤー
 └─ types/
     └─ preference.ts         # 型定義
```

## 🎨 使い方

1. **好みを設定**: 左側のパネルでジャンル、ムード、エネルギーレベルを選択
2. **おすすめ生成**: 「🎵 Generate Recommendations」ボタンをクリック
3. **音楽再生**: 動画カードをクリックして再生

## 🔧 APIキーの取得方法

1. [Google Cloud Console](https://console.cloud.google.com/) にアクセス
2. 新しいプロジェクトを作成
3. YouTube Data API v3 を有効化
4. APIキーを生成
5. `.env.local` にキーを設定

## 📝 開発メモ

- YouTube Data API の割り当てに注意（1日10,000ユニット）
- スコアリングアルゴリズムは改善可能
- エラーハンドリングを追加予定

## 🚀 デプロイ

Vercel へのデプロイを推奨：

```bash
npm i -g vercel
vercel
```

---

## Getting Started (Original)

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
