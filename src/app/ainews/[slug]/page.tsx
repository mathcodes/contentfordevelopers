import { Fragment } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getArticle, getArticles, type NewsSource } from "@/lib/aiNews";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const article = getArticle((await params).slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.summary,
    alternates: { canonical: `/ainews/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.summary,
      url: `/ainews/${article.slug}`,
      publishedTime: article.date,
    },
  };
}

// Renders **bold** segments from plain JSON strings without allowing raw HTML.
function RichText({ text }: { text: string }) {
  return (
    <>
      {(text || "").split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className="font-semibold text-blue dark:text-platinum">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  );
}

function SourceLinks({ sources }: { sources?: NewsSource[] }) {
  if (!sources?.length) return null;
  return (
    <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 flex flex-wrap items-center gap-x-1 gap-y-1">
      <span className="font-semibold uppercase tracking-wider mr-1">Sources:</span>
      {sources.map((s, i) => (
        <Fragment key={s.url + i}>
          {i > 0 && <span aria-hidden="true">·</span>}
          <a href={s.url} target="_blank" rel="noreferrer" className="text-accent2 hover:text-accent underline-offset-2 hover:underline">
            {s.name}
          </a>
        </Fragment>
      ))}
    </p>
  );
}

export default async function AINewsArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const article = getArticle((await params).slug);
  if (!article) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.summary,
    datePublished: article.date,
    url: `${SITE_URL}/ainews/${article.slug}`,
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };

  return (
    <main className="flex-1">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <article>
        <header className="py-16 bg-slate-50 dark:bg-slate-800/30">
          <div className="site-container max-w-3xl">
            <Link href="/ainews" className="eyebrow gradientText no-underline">
              ← AI News
            </Link>
            <h1 className="heading-1 mt-3 mb-3">{article.title}</h1>
            <time dateTime={article.date} className="text-sm text-slate-500 dark:text-slate-400">
              {formatDate(article.date)}
            </time>
            {article.summary && (
              <p className="body-lg text-slate-600 dark:text-slate-400 mt-6 border-l-2 border-accent2 pl-4">{article.summary}</p>
            )}
          </div>
        </header>

        <div className="site-container max-w-3xl py-12 space-y-12">
          {(article.sections ?? []).map((section) => (
            <section key={section.heading}>
              <h2 className="heading-2 mb-5 flex items-center gap-2">
                {section.emoji && <span aria-hidden="true">{section.emoji}</span>}
                {section.heading}
              </h2>
              <div className="space-y-4">
                {(section.items ?? []).map((item) => (
                  <div key={item.headline} className="card p-5">
                    <h3 className="heading-3 text-base mb-2">{item.headline}</h3>
                    <p className="body text-slate-600 dark:text-slate-400">
                      <RichText text={item.body} />
                    </p>
                    <SourceLinks sources={item.sources} />
                  </div>
                ))}
              </div>
            </section>
          ))}

          {(article.sources?.length ?? 0) > 0 && (
            <section className="rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700 p-6">
              <h2 className="heading-3 mb-3">Resources</h2>
              <ul className="space-y-2">
                {article.sources!.map((s) => (
                  <li key={s.url} className="flex items-start gap-2 body text-sm">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent2 flex-shrink-0" />
                    <a href={s.url} target="_blank" rel="noreferrer" className="text-accent2 hover:text-accent underline-offset-2 hover:underline break-all">
                      {s.name}
                    </a>
                  </li>
                ))}
              </ul>
              {article.disclaimer && <p className="text-xs text-slate-500 dark:text-slate-400 mt-4">{article.disclaimer}</p>}
            </section>
          )}
        </div>
      </article>
    </main>
  );
}
