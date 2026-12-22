import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "판정은 규칙, 설명은 AI — 통합 포트폴리오";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column",
          justifyContent: "center", padding: 72, color: "#fff",
          background: "linear-gradient(125deg, #0b0d11, #2a1216 58%, #0e1117)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, color: "#fca5a5", fontWeight: 700 }}>통합 포트폴리오</div>
        <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.15, marginTop: 24 }}>
          판정은 규칙, 설명은 AI
        </div>
        <div style={{ fontSize: 32, color: "rgba(255,255,255,0.8)", marginTop: 28 }}>
          전략 → 설계 → 실행 · 라이브 데모로 확인하는 업무 코파일럿
        </div>
      </div>
    ),
    size,
  );
}
