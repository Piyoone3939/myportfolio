import type { Metadata } from "next";
import { Caveat, Yomogi, Yusei_Magic } from "next/font/google";
import "./globals.css";

import Footer from "@/components/Footer";

// 本文：鉛筆で書いたような Yomogi / 見出し：マーカーで書いたような Yusei Magic / 英字のメモ：Caveat
// 日本語フォントは文字ごとに分割されて配信されるので、使った字の分だけ読み込まれる
const yomogi = Yomogi({ weight: "400", subsets: ["latin"], variable: "--font-yomogi", preload: false });
const yusei = Yusei_Magic({ weight: "400", subsets: ["latin"], variable: "--font-yusei", preload: false });
const caveat = Caveat({ weight: ["500", "700"], subsets: ["latin"], variable: "--font-caveat" });

export const metadata: Metadata = {
  title: "Piyoone's Portfolio",
  description: "Web Developer Portfolio showcasing my projects and skills.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`scroll-smooth ${yomogi.variable} ${yusei.variable} ${caveat.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="antialiased">
        {children}
        <Footer />
      </body>
    </html>
  );
}
