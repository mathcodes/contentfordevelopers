import { useEffect, useState } from "react";

// Weekly AI News articles live in /public/ai-news/articles.json.
// To publish a new week, add an object to the "articles" array — no code changes needed.
const ARTICLES_URL = `${process.env.PUBLIC_URL || ""}/ai-news/articles.json`;

let cache = null;

function loadArticles() {
  if (!cache) {
    cache = fetch(ARTICLES_URL, { cache: "no-cache" })
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load AI News (${res.status})`);
        return res.json();
      })
      .then((data) =>
        [...(data.articles || [])].sort((a, b) => (b.date || "").localeCompare(a.date || ""))
      )
      .catch((err) => {
        cache = null;
        throw err;
      });
  }
  return cache;
}

export function useAINews() {
  const [state, setState] = useState({ articles: [], loading: true, error: null });

  useEffect(() => {
    let active = true;
    loadArticles()
      .then((articles) => active && setState({ articles, loading: false, error: null }))
      .catch((error) => active && setState({ articles: [], loading: false, error }));
    return () => {
      active = false;
    };
  }, []);

  return state;
}

export function formatDate(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
