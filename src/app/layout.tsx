import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "성수 코스 — 취향대로 걷는 쇼핑",
    template: "%s | 성수 코스",
  },
  description: "편집자가 직접 고른 성수동 패션·편집숍 쇼핑 코스를 취향과 시간에 맞춰 추천합니다.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
