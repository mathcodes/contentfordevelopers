import type { Metadata } from "next";
import Link from "next/link";
import { TopicHeader } from "@/components/TopicPage";
import { topics } from "@/data/topicsData";
import { formatDate, getArticles, storyCount } from "@/lib/aiNews";

const topic = topics[6];

export const metadata: Metadata = {
  title: "AI News — Weekly AI & Tech Briefing",
  description: topic.description,
  alternates: { canonical: "/ainews" },
};

export default function AINewsPage() {
  const articles = getArticles();

  return (
    <main className="flex-1">
      <section className="py-16 bg-slate-50 dark:bg-slate-800/30">
        <div className="site-container">
          <TopicHeader topic={topic} />
        </div>
      </section>

      <section className="py-16">
        <div className="site-container">
          <h2 className="heading-2 mb-5">Weekly Briefings</h2>
          {articles.length === 0 ? (
            <div className="rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700 p-12 text-center">
              <p className="eyebrow text-slate-500 dark:text-slate-400 mb-2">In Progress</p>
              <h3 className="heading-2 text-slate-500 dark:text-slate-400">First briefing coming soon</h3>
            </div>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <li key={article.slug}>
                  <Link
                    href={`/ainews/${article.slug}`}
                    className="group card p-5 h-full flex flex-col no-underline text-inherit hover:-translate-y-1 transition-transform duration-200"
                  >
                    <time dateTime={article.date} className="eyebrow gradientText mb-3">
                      {formatDate(article.date)}
                    </time>
                    <h3 className="heading-3 text-base text-blue dark:text-platinum mb-2">{article.title}</h3>
                    {article.summary && (
                      <p className="body text-sm text-slate-600 dark:text-slate-400 flex-1">{article.summary}</p>
                    )}
                    <p className="text-xs font-semibold text-accent2 mt-4">
                      {storyCount(article)} stories · {(article.sections ?? []).length} sections
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </main>
  );
}
