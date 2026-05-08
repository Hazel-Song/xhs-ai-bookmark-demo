import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "小红书 AI 收藏助手",
  description: "让收藏从存起来变成用起来",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
