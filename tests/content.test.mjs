import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const projects = readFileSync(new URL("../content/projects.ts", import.meta.url), "utf8");
const flow = readFileSync(new URL("../content/event-ops.ts", import.meta.url), "utf8");
const home = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");

test("event ops 4단계가 순서대로 있다", () => {
  const titles = ["기업 정보 등록", "심사 집계·피드백", "1:1 상담 매칭", "네트워킹 대화카드"];
  let last = -1;
  for (const t of titles) {
    const i = flow.indexOf(t);
    assert.ok(i > last, t);
    last = i;
  }
  for (const url of [
    "https://company-intake.vercel.app/",
    "https://judge-brief.vercel.app/",
    "https://one-on-one-matching.vercel.app/",
    "https://networking-cards-mu.vercel.app/",
  ]) assert.ok(flow.includes(url), url);
});

test("홈은 흐름 중심이고 집중은 제외됐다", () => {
  assert.ok(home.includes("하나의 흐름으로"));
  assert.ok(!flow.includes("jibjung") && !projects.includes("jibjung"));
});

test("대표 프로덕트 BidOps OS가 라이브 URL과 실측 증빙 링크를 포함한다", () => {
  const start = projects.indexOf('slug: "bidops-os"');
  assert.ok(start > 0, "bidops-os project entry");
  const block = projects.slice(start, projects.indexOf('slug: "ax-gonogo"'));
  for (const s of [
    "https://bidops-os.vercel.app/",
    "https://bidops-os.vercel.app/eval",
    "https://b2b-ax-gonogo-copilot.vercel.app/agent",
    "골든셋 24건",
    "Phase 2 예정",
    "담당자 지정, KPI, 마일스톤, WBS",
  ]) {
    assert.ok(block.includes(s), s);
  }
  assert.ok(!block.includes("\u00b7"), "bidops-os block has no middle dot");
});

test("대외비로 금지된 표현이 없다", () => {
  for (const banned of ["연봉", "발주처", "고객사 실명"])
    assert.ok(!flow.includes(banned) && !projects.includes(banned), banned);
});
