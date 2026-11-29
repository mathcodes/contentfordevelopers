import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import Footer from "../components/footer/Footer";
import NavBar from "../components/navbar/Navbar";
import { useAINews, formatDate } from "../data/aiNews";

// Renders **bold** segments from plain JSON strings without allowing raw HTML.
function RichText({ text }) {
  return (text || "").split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i} className="font-semibold text-blue dark:text-platinum">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
}

function SourceLinks({ sources, label = "Sources:", className = "mt-3" }) {
  if (!sources?.length) return null;
  return (
    <p className={`text-xs text-slate-500 dark:text-slate-400 ${className} flex flex-wrap items-center gap-x-1 gap-y-1`}>
      <span className="font-semibold uppercase tracking-wider mr-1">{label}</span>
      {sources.map((s, i) => (
        <React.Fragment key={s.url + i}>
          {i > 0 && <span aria-hidden="true">·</span>}
          <a
            href={s.url}
            target="_blank"
            rel="noreferrer"
            className="text-accent2 hover:text-accent underline-offset-2 hover:underline"
          >
            {s.name}
          </a>
        </React.Fragment>
      ))}
    </p>
  );
}

export default function AINewsArticle() {
  const { slug } = useParams();
  const { articles, loading, error } = useAINews();
  const article = articles.find((a) => a.slug === slug);
  // Article-level resources; fall back to the union of section sources when a briefing cites per section.
  const resources = article
    ? article.sources?.length
      ? article.sources
      : [...new Map((article.sections || []).flatMap((s) => s.sources || []).map((s) => [s.url, s])).values()]
    : [];

  useEffect(() => {
    if (article) document.title = `${article.title} | AI News | ContentForDevelopers`;
  }, [article]);

  return (
    <div className="flex flex-col min-h-screen text-blue dark:text-white">
      <NavBar />
      <main className="flex-1">
        {loading && (
          <div className="site-container py-16">
            <p className="body text-slate-500 dark:text-slate-400">Loading article…</p>
          </div>
        )}

        {!loading && (error || !article) && (
          <div className="site-container py-24 text-center">
            <p className="eyebrow gradientText mb-3">AI News</p>
            <h1 className="heading-1 mb-4">Article Not Found</h1>
            <p className="body text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-8">
              This briefing doesn't exist or may have moved.
            </p>
            <a href="/ainews" className="btn-primary">All AI News</a>
          </div>
        )}

        {article && (
          <article>
            <header className="py-16 bg-slate-50 dark:bg-slate-800/30">
              <div className="site-container max-w-3xl">
                <a href="/ainews" className="eyebrow gradientText no-underline">← AI News</a>
                <h1 className="heading-1 mt-3 mb-3">{article.title}</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">{formatDate(article.date)}</p>
                {article.summary && (
                  <p className="body-lg text-slate-600 dark:text-slate-400 mt-6 border-l-2 border-accent2 pl-4">
                    {article.summary}
                  </p>
                )}
              </div>
            </header>

            <div className="site-container max-w-3xl py-12 space-y-12">
              {(article.sections || []).map((section) => (
                <section key={section.heading}>
                  <h2 className="heading-2 mb-5 flex items-center gap-2">
                    {section.emoji && <span aria-hidden="true">{section.emoji}</span>}
                    {section.heading}
                  </h2>
                  <div className="space-y-4">
                    {(section.items || []).map((item) => (
                      <div key={item.headline} className="card p-5">
                        <h3 className="heading-3 text-base mb-2">{item.headline}</h3>
                        <p className="body text-slate-600 dark:text-slate-400">
                          <RichText text={item.body} />
                        </p>
                        <SourceLinks sources={item.sources} />
                      </div>
                    ))}
                  </div>
                  <SourceLinks sources={section.sources} label="Section sources:" className="mt-4 px-1" />
                </section>
              ))}

              {resources.length > 0 && (
                <section className="rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700 p-6">
                  <h2 className="heading-3 mb-3">Resources</h2>
                  <ul className="space-y-2">
                    {resources.map((s) => (
                      <li key={s.url} className="flex items-start gap-2 body text-sm">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent2 flex-shrink-0" />
                        <a
                          href={s.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-accent2 hover:text-accent underline-offset-2 hover:underline break-all"
                        >
                          {s.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                  {article.disclaimer && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-4">{article.disclaimer}</p>
                  )}
                </section>
              )}
            </div>
          </article>
        )}
      </main>
      <Footer />
    </div>
  );
}
