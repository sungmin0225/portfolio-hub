export type Demo = { label: string; url: string; repo?: string };

export type Project = {
  slug: string;
  axis: string;
  title: string;
  problem: string;
  structure: string;
  metric: string;
  metricLabel: string;
  detail: string[];
  decisions: string[];
  demos: Demo[];
  flow?: string[];
};

export const projects: Project[] = [
  {
    slug: "bidops-os",
    axis: "진단/제안 → 수주 → 운영 | 대표 프로덕트",
    title: "BidOps OS — B2G/B2B 입찰 리드 판단 대시보드 (Phase 1 MVP)",
    problem:
      "공공입찰 공고와 기업 제안 문의가 동시에 들어오면 사전규격과 본공고의 변경점, 자격 요건, 마감 일정이 흩어져 참여 여부를 매번 사람이 다시 확인한다.",
    structure:
      "배치 수집 → notice_stage 분리와 동일 건 연결 → MAIN_BID Diff → 자격 3단계 판정과 보수적 AUTO_DROP → G1 승인 → LLM 자격요건 추출",
    metric: "97.9%",
    metricLabel: "합성 골든셋 24건 자격요건 추출 필드 정확도 (실측)",
    detail: [
      "라이브 데모: https://bidops-os.vercel.app (Phase 1 데모 | 가상 데이터, 저장소 비공개). AI 추출 실측 리포트: https://bidops-os.vercel.app/eval",
      "사전규격과 본공고를 별도 레코드로 두고 relationKey가 같을 때 자동 연결하며, Diff 변경점과 연결된 사전규격 지문까지 승인 해시(subject_hash)에 넣어 내용이 바뀌면 승인을 무효화합니다.",
      "샘플 리드 39건을 IT 구축 7, 데이터 분석 4, 전략 컨설팅 4, SaaS 도입 4, AX 교육 16, 보안/인프라 4로 구성했고, 실제 LLM 자격요건 추출 API 1종(Groq openai/gpt-oss-120b 우선, Gemini 3.5 Flash-Lite 폴백)을 연결했습니다.",
      "골든셋 24건 실측: JSON 유효 24/24, 종합 필드 정확도 97.9%, 자격요건 F1 98.6%, 인증 100.0%, 리스크 플래그 98.4%, 근거 인용 원문 일치 94/94 (100.0%), 지연 중앙값 3788ms (Gemini 24건 (모든 케이스에서 Groq 우선 호출 후 429 한도로 Gemini 폴백)). 실패 사례도 /eval에 그대로 공개합니다.",
      "검증: Vitest 단위 테스트 107/107, Playwright 라이브 E2E 159/159 (데스크톱 1440x900, 모바일 390x844, 콘솔 오류 0, 가로 넘침 0). 37개 테이블 스키마(0001)와 에이전트 런타임(0002) SQL을 저장소에 포함했습니다.",
      "운영 탭(담당자 지정, KPI, 마일스톤, WBS)은 다음 마일스톤으로 Phase 2 예정입니다. 수익성 점수는 변동비/이익률 규칙 엔진(Phase 4 예정) 연결 전까지 계산하지 않고 Phase 4 예정으로 표시합니다. 기획과 코드 초안은 Claude Pro, 리서치와 교차 검수는 Gemini Pro, 지시와 검증은 AI 비서가 맡는 AI 협업 방식으로 만들었습니다.",
    ],
    decisions: [
      "필수 자격 미달이 확정된 경우에만 자동 DROP하고 확인 필요는 검토 대기로 남겨, 낮은 적합도만으로 참여 기회를 버리지 않게 했습니다.",
      "우선협상대상자(PREFERRED_BIDDER)와 미수주(LOST)를 수주 확정(WON)과 분리해 지식 DB/RAG 참조 대상을 WON 제안서로만 제한하는 설계를 유지했습니다.",
      "판정과 계산은 규칙 엔진이 맡고 LLM은 자격요건 구조화 1개 엔드포인트에만 연결해, 근거 없는 자동 판정을 만들지 않았습니다.",
    ],
    flow: ["진단/제안 (RFP 수주 에이전트 v2)", "수주 (BidOps OS Phase 1)", "운영 탭 (Phase 2 예정: 담당자 지정, KPI, 마일스톤, WBS)"],
    demos: [
      { label: "BidOps OS 라이브 데모", url: "https://bidops-os.vercel.app/" },
      { label: "AI 추출 Eval 리포트", url: "https://bidops-os.vercel.app/eval" },
      { label: "RFP 수주 에이전트 v2", url: "https://b2b-ax-gonogo-copilot.vercel.app/agent" },
    ],
  },
  {
    slug: "ax-gonogo",
    axis: "전략 · 데이터 기반 판단",
    title: "B2B AX Go/No-Go 판단 코파일럿",
    problem: "제안 참여 여부를 감으로 판단하고 원가·리소스 충돌을 뒤늦게 발견한다.",
    structure: "공고 요건 추출 → 5축 스코어링(규칙) → 원가·마진·일정 충돌 검사 → 제안 초안(LLM)",
    metric: "5축",
    metricLabel: "가상 RFP 6건으로 검증한 규칙 스코어링",
    detail: [
      "가상 공고문을 넣으면 요건을 구조화하고, 참여 판단에 필요한 검사를 한 흐름으로 보여줍니다.",
      "판정 자체는 규칙 엔진이 맡고, AI는 근거를 사람이 읽을 제안 뼈대로 바꾸는 역할만 합니다.",
    ],
    decisions: [
      "Go / Conditional Go / No-Go 판정은 재현 가능한 규칙으로 고정해 같은 입력에 같은 결론이 나오게 했습니다.",
      "원가·마진과 리소스 충돌을 판정 전에 검사해 뒤늦은 발견을 앞단으로 끌어왔습니다.",
    ],
    demos: [
      {
        label: "라이브 데모",
        url: "https://b2b-ax-gonogo-copilot.vercel.app/",
        repo: "https://github.com/sungmin0225/b2b-ax-gonogo-copilot",
      },
    ],
  },
  {
    slug: "eval-copilot",
    axis: "설계 · RAG · 평가 루프",
    title: "eval-copilot — RAG 근거 인용·평가 체계",
    problem: "AI 답변의 환각·근거 누락을 운영자가 정량 검증하기 어렵다.",
    structure: "규정 근거 인용 → 3중 가드레일 → 30문항 평가셋 → 프롬프트 A/B 비교",
    metric: "50→90%",
    metricLabel: "정확도 (30문항 자체 평가셋 기준)",
    detail: [
      "가상 규정집을 근거로 인용이 붙은 답변을 만들고, 규정에 없는 질문은 거부합니다.",
      "환각률 26.7→0%, 가드레일 방어 8/8 — 모두 30문항 자체 평가셋 기준 수치입니다.",
    ],
    decisions: [
      "근거가 없으면 답하지 않는 거부 응답을 기본값으로 두어 환각을 구조적으로 막았습니다.",
      "프롬프트 변경은 A/B 평가로 수치 확인 후 반영하는 루프를 만들었습니다.",
    ],
    demos: [
      {
        label: "라이브 데모",
        url: "https://eval-copilot-dun.vercel.app/",
        repo: "https://github.com/sungmin0225/eval-copilot",
      },
    ],
  },
  {
    slug: "event-ops",
    axis: "실행 · 현장 운영 웹앱",
    title: "행사 운영 웹앱 4종",
    problem: "등록·심사·매칭·네트워킹이 도구마다 흩어져 현장 운영이 끊긴다.",
    structure: "기업 정보 등록 → 심사 집계·피드백 → 1:1 매칭 → 네트워킹 카드",
    metric: "4종 모듈",
    metricLabel: "하나의 운영 흐름으로 연결된 웹앱",
    detail: [
      "행사 운영의 네 단계를 각각 독립 배포 가능한 모듈로 만들고 흐름으로 연결했습니다.",
      "각 모듈은 행사별 커스터마이즈를 전제로 설계해 재사용할 수 있습니다.",
    ],
    decisions: [
      "모듈을 합치지 않고 독립 배포로 유지해 한 단계의 장애가 전체로 번지지 않게 했습니다.",
      "집계·매칭 같은 판정은 규칙으로, 피드백 문안은 AI 초안으로 분리했습니다.",
    ],
    flow: ["기업 정보 등록", "심사 집계·피드백", "1:1 매칭", "네트워킹 카드"],
    demos: [
      { label: "등록", url: "https://company-intake.vercel.app/" },
      {
        label: "심사",
        url: "https://judge-brief.vercel.app/",
        repo: "https://github.com/sungmin0225/judge-brief",
      },
      { label: "매칭", url: "https://one-on-one-matching.vercel.app/" },
      { label: "네트워킹", url: "https://networking-cards-mu.vercel.app/" },
    ],
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);
