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
