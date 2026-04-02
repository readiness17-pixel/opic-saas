import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OPIc AI Coach - 실전 모의고사 & AI 피드백",
  description:
    "배경설문 시뮬레이션 기반 OPIc 모의고사, AI 4축 피드백으로 IH~AL 등급 달성",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
