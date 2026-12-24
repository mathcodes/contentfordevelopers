// Weekly AI News articles live in /public/ai-news/articles.json.
// To publish a new week, add an object to the "articles" array and push — the
// deploy re-builds every AI News page as static HTML. No code changes needed.
import feed from "../../public/ai-news/articles.json";

export interface NewsSource {
  name: string;
  url: string;
}

export interface NewsItem {
  headline: string;
  body: string;
  sources?: NewsSource[];
}

export interface NewsSection {
  emoji?: string;
  heading: string;
  items?: NewsItem[];
}

export interface NewsArticle {
  slug: string;
  title: string;
  date: string;
  summary?: string;
  sections?: NewsSection[];
  sources?: NewsSource[];
  disclaimer?: string;
}

const articles: NewsArticle[] = [...((feed as { articles?: NewsArticle[] }).articles ?? [])].sort((a, b) =>
  (b.date || "").localeCompare(a.date || "")
);

export function getArticles(): NewsArticle[] {
  return articles;
}

export function getArticle(slug: string): NewsArticle | undefined {
  return articles.find((a) => a.slug === slug);
}

export function storyCount(article: NewsArticle) {
  return (article.sections ?? []).reduce((n, s) => n + (s.items?.length ?? 0), 0);
}

/** "2026-11-24" → "Tuesday, November 24, 2026" (parsed as a local date, never shifted by time zone). */
export function formatDate(iso: string) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
