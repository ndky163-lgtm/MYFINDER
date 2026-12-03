# MY FINDER — トップページ

Stitch デザインを元に、Next.js (App Router) + Tailwind CSS + TypeScript で再現したキャリアメディアのTOPページです。

## 起動方法

```bash
npm install
npm run dev        # 開発: http://localhost:3000
# または
npm run build && npm start
```

## 構成

| ファイル | 内容 |
|---|---|
| `app/layout.tsx` | 共通レイアウト（Google Fonts: Noto Sans JP / Zen Kurenaido / Material Symbols 読み込み） |
| `app/page.tsx` | TOPページのセクション構成 |
| `app/globals.css` | Tailwind エントリ + Material Symbols 表示調整 |
| `tailwind.config.ts` | Stitch のトークンをそのまま移植（カラー / フォントサイズ / スペーシング） |
| `components/Header.tsx` | スティッキーヘッダー（ロゴ / ナビ / 検索） |
| `components/Hero.tsx` | ヒーロー。背景に `public/images/hero.png`（支給画像）を使用 |
| `components/CategorySection.tsx` | カテゴリーから探す（8カード） |
| `components/PickupSection.tsx` | あなたにおすすめの記事（4カード） |
| `components/AgeSection.tsx` | 年代から探す（20代〜50代以上） |
| `components/RankingNewSection.tsx` | 人気記事ランキング / 新着記事 |
| `components/AboutCta.tsx` | 下部CTA。背景に `public/images/footer.png`（支給画像）を使用 |
| `components/Footer.tsx` | ティアルのフッター（リンク / SNSアイコン） |

## 画像

- ヒーロー背景: `public/images/hero.png`（支給: ヒーロー画像.png）
- 下部CTA背景: `public/images/footer.png`（支給: フッター画像.png）
- 記事サムネイル等のダミー画像: Unsplash の URL（本番導入時に差し替えしてください）
