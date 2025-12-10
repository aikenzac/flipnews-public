export interface Article {
  title: string;
  description: string;
  sourceName: string;
}

export function filterArticles(articles: Article[], query: string): Article[] {
  const q = query.trim().toLowerCase();
  if (!q) return articles;

  return articles.filter((a) => {
    const t = a.title?.toLowerCase() || "";
    const d = a.description?.toLowerCase() || "";
    const s = a.sourceName?.toLowerCase() || "";

    return t.includes(q) || d.includes(q) || s.includes(q);
  });
}
