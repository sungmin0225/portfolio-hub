import Link from "next/link";
import { stages, handoffs, roadmap } from "@/content/event-ops";
import { projects } from "@/content/projects";

const notionUrl = process.env.NEXT_PUBLIC_NOTION_URL;
const flagship = projects.find((p) => p.slug === "bidops-os");
const others = projects.filter((p) => p.slug !== "event-ops" && p.slug !== "bidops-os");

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 pb-24 pt-14 sm:px-8">
      <header className="hero-glow rounded-3xl px-2 py-10 text-white sm:px-6">
        <p className="text-sm font-bold tracking-wide text-red-300">
          Event Ops · 행사 운영 시스템
        </p>
        <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-6xl">
          행사 운영,
          <br />
          하나의 흐름으로
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
          기업 정보 등록부터 심사, 1:1 상담 매칭, 네트워킹까지 — 행사
          운영의 네 단계를 따로 노는 도구가 아니라 데이터가 이어지는 하나의
          흐름으로 만들었습니다. 판정은 규칙, 설명은 AI.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-2 text-sm font-bold">
          {stages.map((s, i) => (
            <span key={s.step} className="flex items-center gap-2">
              <a
                href={`#stage-${s.step}`}
                className="rounded-full border border-white/25 bg-white/10 px-4 py-2 hover:bg-white/20"
              >
                {s.step} {s.title}
              </a>
              {i < stages.length - 1 ? <span aria-hidden>→</span> : null}
            </span>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#flow" className="btn btn-primary">
            흐름 따라가기
          </a>
          {notionUrl ? (
            <a href={notionUrl} target="_blank" rel="noreferrer" className="btn btn-ghost">
              노션 포트폴리오
            </a>
          ) : null}
        </div>
        <p className="mt-4 text-xs text-white/60">
          모든 데모는 가상·샘플 데이터로 동작하며, 단계마다 바로 체험할 수
          있습니다.
        </p>
      </header>

      {flagship ? (
        <section id="bidops-os" className="sheet mt-10 p-6 sm:p-8">
          <p className="text-xs font-bold tracking-wide text-red-700">{flagship.axis}</p>
          <h2 className="mt-2 text-2xl font-extrabold leading-tight sm:text-3xl">{flagship.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-700">{flagship.problem}</p>
          {flagship.flow ? (
            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-bold">
              {flagship.flow.map((f, i) => (
                <span key={f} className="flex items-center gap-2">
                  <span className="rounded-full bg-red-50 px-3 py-1 text-red-800 ring-1 ring-red-100">{f}</span>
                  {i < flagship.flow!.length - 1 ? <span aria-hidden>→</span> : null}
                </span>
              ))}
            </div>
          ) : null}
          <div className="mt-6 flex flex-wrap items-end gap-3">
            <span className="text-4xl font-extrabold tabular-nums">{flagship.metric}</span>
            <span className="pb-1 text-xs text-neutral-500">{flagship.metricLabel}</span>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {flagship.demos.map((d) => (
              <a key={d.url} href={d.url} target="_blank" rel="noreferrer" className="btn btn-primary">
                {d.label}
              </a>
            ))}
            <Link href={`/projects/${flagship.slug}`} className="btn btn-ghost">
              설계 판단 보기
            </Link>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-neutral-500">
            저장소는 비공개이며, 공개 데모의 리드·발주처·수치는 모두 가상 데이터입니다. LLM 자격요건 추출 1종만 실제 API에 연결되어 있고 나머지 에이전트는 Phase 2 예정입니다.
          </p>
        </section>
      ) : null}

      <section id="flow" className="mt-14">
        <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
          행사 한 번의 흐름
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/70">
          위에서 아래로 읽으면 행사 준비부터 현장, 사후 정리까지의 운영
          여정입니다. 각 단계의 출력이 다음 단계의 입력이 됩니다.
        </p>

        <div className="relative mt-10 space-y-6 before:absolute before:bottom-6 before:left-[27px] before:top-6 before:w-px before:bg-white/20 sm:before:left-[35px]">
          {stages.map((s) => (
            <article
              key={s.step}
              id={`stage-${s.step}`}
              className="relative flex gap-4 sm:gap-6"
            >
              <div className="z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-red-700 text-lg font-extrabold text-white ring-4 ring-[#14161a] sm:h-[72px] sm:w-[72px] sm:text-xl">
                {s.step}
              </div>
              <div className="sheet min-w-0 flex-1 p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold tracking-wide text-red-700">
                    {s.phase} · {s.when}
                  </p>
                  <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-[11px] font-bold text-neutral-600">
                    {s.actor}
                  </span>
                </div>
                <h3 className="mt-2 text-2xl font-extrabold leading-snug">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                  <strong>문제</strong> · {s.problem}
                </p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-neutral-800">
                  {s.does.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                <div className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
                  <div className="rounded-2xl bg-neutral-50 p-4">
                    <p className="text-xs font-extrabold text-neutral-500">규칙이 판정</p>
                    <p className="mt-1 leading-relaxed">{s.rule}</p>
                  </div>
                  <div className="rounded-2xl bg-neutral-50 p-4">
                    <p className="text-xs font-extrabold text-neutral-500">AI가 설명</p>
                    <p className="mt-1 leading-relaxed">{s.ai}</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-bold">
                  <span className="rounded-full bg-neutral-100 px-3 py-1 text-neutral-700">
                    입력 · {s.input}
                  </span>
                  <span aria-hidden>→</span>
                  <span className="rounded-full bg-red-50 px-3 py-1 text-red-800 ring-1 ring-red-100">
                    출력 · {s.output}
                  </span>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a href={s.demo} target="_blank" rel="noreferrer" className="btn btn-primary">
                    이 단계 데모 열기
                  </a>
                  {s.repo ? (
                    <a href={s.repo} target="_blank" rel="noreferrer" className="btn btn-ghost">
                      GitHub
                    </a>
                  ) : null}
                  <span className="text-xs leading-snug text-neutral-500">
                    30초 체험 · {s.tryIt}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="sheet mt-14 p-6 sm:p-8">
        <h2 className="text-2xl font-extrabold">단계 사이, 데이터가 넘어가는 방식</h2>
        <p className="mt-2 text-sm leading-relaxed text-neutral-700">
          흐름의 핵심은 화면이 아니라 데이터 인계입니다. 기업 정보는 등록에서
          한 번만 수집하고, 이후 단계는 그 표준 데이터를 재사용합니다.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {handoffs.map((h) => (
            <div key={h.data} className="rounded-2xl bg-neutral-50 p-5">
              <p className="text-sm font-extrabold">
                {h.from} <span aria-hidden>→</span> {h.to}
              </p>
              <p className="mt-1 text-xs font-bold text-red-700">{h.data}</p>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700">{h.how}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
          하나의 시스템으로 가는 길
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {roadmap.map((r) => (
            <article key={r.title} className="sheet p-6">
              <h3 className="font-extrabold leading-snug">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700">{r.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-xl font-extrabold text-white">
          같은 원칙의 다른 적용
        </h2>
        <p className="mt-2 text-sm text-white/70">
          판정은 규칙, 설명은 AI — 행사 운영 밖에서도 같은 구조로 만듭니다.
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {others.map((p) => (
            <article key={p.slug} className="sheet p-6">
              <p className="text-xs font-bold tracking-wide text-red-700">{p.axis}</p>
              <h3 className="mt-2 text-lg font-extrabold leading-snug">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700">{p.problem}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.demos.map((d) => (
                  <a key={d.url} href={d.url} target="_blank" rel="noreferrer" className="btn btn-primary">
                    {d.label}
                  </a>
                ))}
                <Link href={`/projects/${p.slug}`} className="btn btn-ghost">
                  설계 판단 보기
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="mt-14 text-center text-xs text-white/60">
        판정은 규칙, 설명은 AI — 각 데모는 가상 데이터로 동작하며 실제 운영
        데이터와 연결되어 있지 않습니다.
      </footer>
    </main>
  );
}
