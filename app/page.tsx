import Link from "next/link";
import { projects } from "@/content/projects";

const notionUrl = process.env.NEXT_PUBLIC_NOTION_URL;

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 pb-24 pt-14 sm:px-8">
      <header className="hero-glow rounded-3xl px-2 py-10 text-white sm:px-6">
        <p className="text-sm font-bold tracking-wide text-red-300">
          통합 포트폴리오
        </p>
        <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-6xl">
          판정은 규칙,
          <br />
          설명은 AI
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
          근거 있는 업무 코파일럿을 만듭니다. 전략(데이터 기반 판단) →
          설계(규칙 엔진·RAG·평가 루프) → 실행(현장 운영 웹앱)
          순서로, 문제·구조·결과를 라이브 데모로 바로 확인할 수 있습니다.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-primary">
            30초 체험 시작
          </a>
          {notionUrl ? (
            <a
              href={notionUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
            >
              노션 포트폴리오
            </a>
          ) : null}
        </div>
        <ol className="mt-10 grid gap-3 text-sm text-white/85 sm:grid-cols-3">
          {[
            "1. 아래 카드에서 문제와 대표 숫자를 확인",
            "2. 데모 버튼으로 샘플 데이터 체험",
            "3. 상세 페이지에서 설계 판단 확인",
          ].map((step) => (
            <li
              key={step}
              className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3"
            >
              {step}
            </li>
          ))}
        </ol>
        <p className="mt-4 text-xs text-white/60">
          모든 데모는 가상·샘플 데이터로 동작합니다.
        </p>
      </header>

      <section id="projects" className="mt-12 grid gap-5 md:grid-cols-2">
        {projects.map((p) => (
          <article key={p.slug} className={`sheet flex flex-col p-6 ${p.slug === "event-ops" ? "md:col-span-2" : ""}`}>
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-bold tracking-wide text-red-700">{p.axis}</p>
              <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-[11px] font-bold text-neutral-600">가상 데이터 데모</span>
            </div>
            <h2 className="mt-2 text-2xl font-extrabold leading-snug">
              {p.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-700">
              <strong>문제</strong> · {p.problem}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-neutral-700">
              <strong>구조</strong> · {p.structure}
            </p>
            {p.flow ? (
              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-bold">
                {p.flow.map((f, i) => (
                  <span key={f} className="flex items-center gap-2">
                    <span className="rounded-full bg-red-50 px-3 py-1 text-red-800 ring-1 ring-red-100">
                      {f}
                    </span>
                    {i < p.flow!.length - 1 ? <span aria-hidden>→</span> : null}
                  </span>
                ))}
              </div>
            ) : null}
            <div className="mt-5 flex items-end gap-3">
              <span className="text-4xl font-extrabold tabular-nums">
                {p.metric}
              </span>
              <span className="pb-1 text-xs leading-snug text-neutral-500">
                {p.metricLabel}
              </span>
            </div>
            <div className="mt-6 flex flex-wrap gap-2 pt-1 mt-auto">
              {p.demos.map((d) => (
                <a
                  key={d.url}
                  href={d.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  {d.label} 데모
                </a>
              ))}
              <Link href={`/projects/${p.slug}`} className="btn btn-ghost">
                설계 판단 보기
              </Link>
            </div>
          </article>
        ))}
      </section>

      <footer className="mt-14 text-center text-xs text-white/60">
        판정은 규칙, 설명은 AI — 각 데모는 가상 데이터로 동작하며 실제 운영
        데이터와 연결되어 있지 않습니다.
      </footer>
    </main>
  );
}
