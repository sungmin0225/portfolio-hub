import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-hub.vercel.app",
  ),
  title: "판정은 규칙, 설명은 AI | 통합 포트폴리오",
  description:
    "전략(데이터 기반 판단) → 설계(규칙 엔진·RAG·평가 루프) → 실행(현장 운영 웹앱). 문제·구조·결과를 라이브 데모로 확인하는 통합 포트폴리오 허브입니다.",
  keywords: ["AX", "RAG", "규칙 엔진", "평가", "코파일럿", "포트폴리오"],
  authors: [{ name: "sungmin0225" }],
  openGraph: {
    title: "판정은 규칙, 설명은 AI | 통합 포트폴리오",
    description: "근거 있는 업무 코파일럿 — 문제·구조·결과와 라이브 데모",
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body className="min-h-screen font-sans">
        {children}
      </body>
    </html>
  );
}
