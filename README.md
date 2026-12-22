# 통합 포트폴리오 허브

**판정은 규칙, 설명은 AI** — 흩어진 공개 데모 6종을 하나의 진입점에서
전략(데이터 기반 판단) → 설계(규칙 엔진·RAG·평가 루프) →
실행(현장 운영 웹앱) 이야기로 읽히게 묶는 허브입니다.

## 구성

- `/` 홈: 포지셔닝, 30초 체험 동선, 프로젝트 카드 3그룹
  (AX 판단 / RAG 평가 / 행사 운영 4종)
- `/projects/[slug]` 상세: 문제, 구조, 대표 숫자, 설계 판단, 데모·GitHub 링크
- 데이터는 `content/projects.ts` 정적 파일 하나로 관리합니다.
- OG 이미지, sitemap, robots 포함. 모든 데모는 가상·샘플 데이터입니다.

## 실행

```bash
npm install
npm run dev
```

## 환경변수

- `NEXT_PUBLIC_NOTION_URL` — 설정하면 홈에 노션 포트폴리오 버튼이 표시됩니다.
- `NEXT_PUBLIC_SITE_URL` — sitemap/robots 기준 URL (배포 후 실제 도메인으로 설정).

## 배포

Vercel에 이 레포를 연결하면 됩니다. 개별 데모 앱은 각자 레포·배포를 유지하고
허브는 링크만 합니다 (iframe 임베드 없음).
