import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "마음이음 돌봄 콘솔",
    template: "%s | 마음이음",
  },
  description: "사회복지사가 노인의 안부 변화와 위험 알림을 확인하는 돌봄 콘솔",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
