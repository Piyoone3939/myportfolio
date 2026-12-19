import type { Metadata } from "next";
import { Host_Grotesk, Michroma, Zen_Kaku_Gothic_New } from "next/font/google";
import "./globals.css";

import Footer from "@/components/Footer";
import PageWipe from "@/components/PageWipe";

// 見出し：Michroma（細い1ウェイトだけ）/ 英字の本文：Host Grotesk / 日本語：Zen Kaku Gothic New
const michroma = Michroma({ weight: "400", subsets: ["latin"], variable: "--font-michroma" });
const host = Host_Grotesk({ subsets: ["latin"], variable: "--font-host" });
const zen = Zen_Kaku_Gothic_New({ weight: ["400", "500"], subsets: ["latin"], variable: "--font-zen", preload: false });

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
      className={`scroll-smooth ${michroma.variable} ${host.variable} ${zen.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="antialiased">
        {children}
        <Footer />
        <PageWipe />
      </body>
    </html>
  );
}
