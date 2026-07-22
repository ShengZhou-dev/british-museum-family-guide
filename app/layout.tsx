import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "大英博物馆亲子讲解",
  description: "爸爸看、现场讲：为9岁和13岁孩子设计的60件代表展品中文亲子路线。",
  applicationName: "大英博物馆亲子讲解",
  manifest: "./manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "亲子讲解",
  },
  formatDetection: { telephone: false },
  icons: {
    icon: "./favicon.svg",
    apple: "./favicon.svg",
  },
  openGraph: {
    title: "大英博物馆亲子讲解",
    description: "爸爸看 · 现场讲 · 60件代表展品",
    type: "website",
    locale: "zh_CN",
    images: [{ url: "./og-v2.png", width: 1536, height: 1024, alt: "大英博物馆亲子讲解" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "大英博物馆亲子讲解",
    description: "爸爸看 · 现场讲 · 60件代表展品",
    images: ["./og-v2.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f3efe6",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
