import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProject, projects } from "@/content/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return { title: `${p.title} | 판정은 규칙, 설명은 AI`, description: p.problem };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  return (
    <main className="mx-auto w-full max-w-4xl px-5 pb-24 pt-10 sm:px-8">
      <Link href="/" className="text-sm font-bold text-white/80 hover:text-white">
        ← Event Ops 흐름으로
      </Link>
      <article className="sheet mt-6 p-6 sm:p-10">
        <p className="text-xs font-bold tracking-wide text-red-700">{p.axis}</p>
        <h1 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">
          {p.title}
        </h1>
        <p className="mt-3 inline-block rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-800 ring-1 ring-red-100">
          가상 데이터 데모
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <section className="rounded-2xl bg-neutral-50 p-5">
            <h2 className="text-sm font-extrabold">문제</h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-700">
              {p.problem}
            </p>
          </section>
          <section className="rounded-2xl bg-neutral-50 p-5">
            <h2 className="text-sm font-extrabold">구조</h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-700">
              {p.structure}
            </p>
          </section>
        </div>

        {p.flow ? (
          <div className="mt-6 flex flex-wrap items-center gap-2 text-sm font-bold">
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

        <div className="mt-8 flex items-end gap-3">
          <span className="text-5xl font-extrabold tabular-nums">{p.metric}</span>
          <span className="pb-1 text-sm text-neutral-500">{p.metricLabel}</span>
        </div>

        {p.detail.map((d) => (
          <p key={d} className="mt-4 leading-relaxed text-neutral-800">
            {d}
          </p>
        ))}

        <h2 className="mt-10 text-xl font-extrabold">설계 판단</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-neutral-800">
          {p.decisions.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap gap-2">
          {p.demos.map((d) => (
            <span key={d.url} className="flex flex-wrap gap-2">
              <a
                href={d.url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                {d.label} 데모 열기
              </a>
              {d.repo ? (
                <a
                  href={d.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost"
                >
                  GitHub
                </a>
              ) : null}
            </span>
          ))}
        </div>
      </article>
    </main>
  );
}
