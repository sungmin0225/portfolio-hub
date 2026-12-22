import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-hub.vercel.app",
  ),
  title: "행사 운영, 하나의 흐름으로 | Event Ops",
  description:
    "기업 정보 등록 → 심사 집계·피드백 → 1:1 상담 매칭 → 네트워킹. 행사 운영 네 단계를 데이터가 이어지는 하나의 흐름으로 보여주는 Event Ops 허브입니다.",
  keywords: ["AX", "RAG", "규칙 엔진", "평가", "코파일럿", "포트폴리오"],
  authors: [{ name: "sungmin0225" }],
  openGraph: {
    title: "행사 운영, 하나의 흐름으로 | Event Ops",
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
