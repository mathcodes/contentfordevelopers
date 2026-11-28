import React from "react";
import { FaExternalLinkAlt } from "react-icons/fa";
import Footer from "../components/footer/Footer";
import NavBar from "../components/navbar/Navbar";
import { useAINews, formatDate } from "../data/aiNews";

function ArticleButton({ article }) {
  const itemCount = (article.sections || []).reduce((n, s) => n + (s.items?.length || 0), 0);
  return (
    <a
      href={`/ainews/${article.slug}`}
      target="_blank"
      rel="noreferrer"
      className="group card p-5 h-full flex flex-col no-underline text-inherit hover:-translate-y-1 transition-transform duration-200"
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="eyebrow gradientText">{formatDate(article.date)}</span>
        <FaExternalLinkAlt
          aria-hidden="true"
          className="w-3 h-3 text-slate-500 dark:text-slate-400 ml-auto flex-shrink-0 group-hover:text-accent transition-colors duration-150"
        />
      </div>
      <h2 className="heading-3 text-base text-blue dark:text-platinum mb-2">{article.title}</h2>
      {article.summary && (
        <p className="body text-sm text-slate-600 dark:text-slate-400 flex-1">{article.summary}</p>
      )}
      <p className="text-xs font-semibold text-accent2 mt-4">
        {itemCount} stories · {(article.sections || []).length} sections
      </p>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export default function AINews({ topic }) {
  const { title, description, point1, point2, point3, icon: Icon } = topic || {};
  const { articles, loading, error } = useAINews();

  return (
    <div className="flex flex-col min-h-screen text-blue dark:text-white">
      <NavBar />
      <main className="flex-1">
        <section className="py-16 bg-slate-50 dark:bg-slate-800/30">
          <div className="site-container">
            <div className="flex items-center gap-3 mb-4">
              {Icon && <Icon aria-hidden="true" className="w-8 h-8 text-accent2" />}
              <h1 className="heading-1">{title}</h1>
            </div>
            <p className="body-lg text-slate-600 dark:text-slate-400 max-w-2xl mb-6">{description}</p>
            <ul className="space-y-2">
              {[point1, point2, point3].filter(Boolean).map((point, i) => (
                <li key={i} className="flex items-start gap-2 body text-slate-600 dark:text-slate-400">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-accent2 flex-shrink-0" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-16">
          <div className="site-container">
            <h2 className="heading-2 mb-5">Weekly Briefings</h2>
            {loading && <p className="body text-slate-500 dark:text-slate-400">Loading articles…</p>}
            {error && (
              <p className="body text-slate-500 dark:text-slate-400">
                Couldn't load AI News right now. Please try again later.
              </p>
            )}
            {!loading && !error && articles.length === 0 && (
              <div className="rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700 p-12 text-center">
                <p className="eyebrow text-slate-500 dark:text-slate-400 mb-2">In Progress</p>
                <h3 className="heading-2 text-slate-500 dark:text-slate-400">First briefing coming soon</h3>
              </div>
            )}
            {articles.length > 0 && (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {articles.map((article) => (
                  <ArticleButton key={article.slug} article={article} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
