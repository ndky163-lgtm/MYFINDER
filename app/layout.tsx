import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MY FINDER — 自分らしい未来を見つけに行こう。",
  description:
    "仕事も、働き方も、これからの人生も。あなたの選択肢を広げるキャリア情報メディア。",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&family=Zen+Kurenaido&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
      </head>
      <body className="bg-light-surface text-light-on-surface font-body antialiased">
        {children}
      </body>
    </html>
  );
}
