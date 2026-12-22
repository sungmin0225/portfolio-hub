import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../content/projects.ts", import.meta.url), "utf8");

test("3개 그룹이 있고 집중은 제외됐다", () => {
  for (const slug of ["ax-gonogo", "eval-copilot", "event-ops"])
    assert.ok(src.includes(`slug: "${slug}"`), slug);
});

test("데모 링크 6개가 모두 https다", () => {
  const urls = [...src.matchAll(/url: "(https:[^"]+)"/g)].map((m) => m[1]);
  assert.equal(urls.length, 6);
  assert.ok(!src.includes('jibjung'));
});

test("대외비로 금지된 표현이 없다", () => {
  for (const banned of ["연봉", "발주처", "고객사 실명"])
    assert.ok(!src.includes(banned), banned);
});
