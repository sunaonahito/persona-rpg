import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://persona-rpg.vercel.app";

export const metadata: Metadata = {
  title: "ペルソナRPG — ポテンシャル適性検査",
  description:
    "異世界転生RPGでゲームプレイするだけで、あなたの本来のポテンシャルがわかる。",
  metadataBase: new URL(APP_URL),
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "ペルソナRPG",
    title: "ペルソナRPG — ポテンシャル適性検査",
    description: "今の自分ではなく、本来の自分を測る適性検査",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "ペルソナRPG" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ペルソナRPG — ポテンシャル適性検査",
    description: "今の自分ではなく、本来の自分を測る適性検査",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
