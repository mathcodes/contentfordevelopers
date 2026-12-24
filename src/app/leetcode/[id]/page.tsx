import { existsSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CodeBlock from "@/components/leetcode/CodeBlock";
import VideoFacade from "@/components/leetcode/VideoFacade";
import { LeetCodeSolutions } from "@/data/solutionLC";

// Only problems with a written solution get a page; any other id is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return LeetCodeSolutions.map((s) => ({ id: String(s.id) }));
}

function findSolution(id: string) {
  return LeetCodeSolutions.find((s) => String(s.id) === id);
}

function firstSentence(text: string) {
  const clean = text.replace(/\s+/g, " ").trim();
  const end = clean.search(/[.?!](\s|$)/);
  return (end > 0 ? clean.slice(0, end + 1) : clean).slice(0, 160);
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const solution = findSolution((await params).id);
  if (!solution) return {};
  const title = `${solution.id}. ${solution.title} — LeetCode Solution`;
  return {
    title,
    description: `${firstSentence(solution.content)} Explained JavaScript solution${
      solution.Time_Complexity ? ` (time ${solution.Time_Complexity}, space ${solution.Space_Complexity})` : ""
    }.`,
    alternates: { canonical: `/leetcode/${solution.id}` },
  };
}

export default async function SolutionPage({ params }: { params: Promise<{ id: string }> }) {
  const solution = findSolution((await params).id);
  if (!solution) notFound();
  // Skip the embed when the referenced animation file has not been committed to /public yet.
  const animation =
    solution.animation && existsSync(path.join(process.cwd(), "public", solution.animation)) ? solution.animation : null;

  return (
    <main className="flex-1">
      <section className="py-12 bg-slate-50 dark:bg-slate-800/30">
        <div className="site-container">
          <Link href="/leetcode" className="eyebrow gradientText no-underline">
            ← All LeetCode problems
          </Link>
          <h1 className="heading-1 mt-3">
            {solution.id}. {solution.title}
          </h1>
          {(solution.Time_Complexity || solution.Space_Complexity) && (
            <dl className="mt-4 flex flex-wrap gap-3 text-sm">
              {solution.Time_Complexity && (
                <div className="card px-4 py-2">
                  <dt className="eyebrow text-slate-500 dark:text-slate-400">Time</dt>
                  <dd className="font-semibold">{solution.Time_Complexity}</dd>
                </div>
              )}
              {solution.Space_Complexity && (
                <div className="card px-4 py-2">
                  <dt className="eyebrow text-slate-500 dark:text-slate-400">Space</dt>
                  <dd className="font-semibold">{solution.Space_Complexity}</dd>
                </div>
              )}
            </dl>
          )}
        </div>
      </section>

      <div className="site-container py-10 grid gap-10 md:grid-cols-2">
        <section>
          <h2 className="heading-2 mb-3">Description</h2>
          <p className="body whitespace-pre-line text-slate-700 dark:text-platinum">
            {solution.content.replace(/\r\n?/g, "\n").replace(/\n[ \t]+/g, "\n")}
          </p>
        </section>

        {solution.javascript && (
          <section>
            <h2 className="heading-2 mb-3">JavaScript Solution</h2>
            <CodeBlock code={solution.javascript} />
          </section>
        )}

        {solution.video && (
          <section>
            <h2 className="heading-2 mb-3">Video Solution</h2>
            <VideoFacade url={solution.video} title={`${solution.title} walkthrough`} />
          </section>
        )}

        {solution.image && (
          <section>
            <details open>
              <summary className="heading-2 mb-3 cursor-pointer">Diagram</summary>
              <a href={solution.image}>
                <img
                  src={solution.image}
                  alt={`Solution diagram for ${solution.title}`}
                  loading="lazy"
                  className="max-w-full rounded-lg"
                />
              </a>
            </details>
          </section>
        )}

        {animation && (
          <section className="md:col-span-2">
            <h2 className="heading-2 mb-3">Animation</h2>
            <iframe
              title={`${solution.title} solution animation`}
              src={`/${animation}`}
              width="100%"
              height="500"
              className="rounded-lg border-0"
              loading="lazy"
            />
          </section>
        )}
      </div>
    </main>
  );
}
