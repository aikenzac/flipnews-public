import { useEffect, useState } from "react";
import { searchNews, getFavorites, addFavorite, deleteFavorite } from "../api";

type SortMode = "date_desc" | "date_asc" | "title_asc" | "title_desc";

interface Props {
  query: string;
}

export default function NewsList({ query }: Props) {
  const [news, setNews] = useState<any[]>([]);
  const [favorites, setFavorites] = useState<any[]>([]);
  const [sortMode, setSortMode] = useState<SortMode>("date_desc");
  const [sourceFilter, setSourceFilter] = useState<string>("ALL");
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [limit] = useState<number>(12);

  async function load(q: string, pageArg: number) {
    const data = await searchNews(q, pageArg, limit);
    setNews(data.articles || []);
    setPage(data.page || pageArg);
    setTotalPages(data.totalPages || 1);
  }

  async function loadFavorites() {
    try {
      const favs = await getFavorites();
      setFavorites(favs || []);
    } catch (e) {
      console.error("Failed to load favorites", e);
    }
  }

  // recharge dès que la query ou la page change
  useEffect(() => {
    load(query, page);
  }, [query, page]);

  // Load favorites on mount
  useEffect(() => {
    loadFavorites();
  }, []);

  function goToPage(p: number) {
    if (p < 1 || p > totalPages) return;
    setPage(p);
  }

  async function toggleFavorite(n: any) {
    const existing = favorites.find((f) => f.url === n.url);
    if (existing) {
      // Remove
      if (confirm("Retirer des favoris ?")) {
        await deleteFavorite(existing.id);
        setFavorites((prev) => prev.filter((f) => f.id !== existing.id));
      }
    } else {
      // Add
      try {
        const newFav = await addFavorite({
          title: n.title,
          url: n.url,
          imageUrl: n.urlToImage,
          sourceName: n.source,
          publishedAt: n.publishedAt
        });
        if (newFav.message === "Déjà en favoris") {
          alert("Déjà dans vos favoris !");
        } else {
          setFavorites((prev) => [...prev, newFav]);
          alert("Ajouté aux favoris !");
        }
      } catch (err) {
        console.error(err);
      }
    }
  }

  function getSortedAndFilteredNews() {
    let filtered = [...news];

    if (sourceFilter !== "ALL") {
      filtered = filtered.filter(
        (n) =>
          (n.source || "").toLowerCase() ===
          sourceFilter.toLowerCase()
      );
    }

    filtered.sort((a, b) => {
      const da = new Date(a.publishedAt).getTime();
      const db = new Date(b.publishedAt).getTime();

      if (sortMode === "date_desc") return db - da;
      if (sortMode === "date_asc") return da - db;

      const ta = (a.title || "").toLowerCase();
      const tb = (b.title || "").toLowerCase();

      if (sortMode === "title_asc") return ta.localeCompare(tb);
      if (sortMode === "title_desc") return tb.localeCompare(ta);

      return 0;
    });

    return filtered;
  }

  const sortedNews = getSortedAndFilteredNews();

  const sources = Array.from(
    new Set(
      news
        .map((n) => n.source)
        .filter((s) => typeof s === "string" && s.trim().length > 0)
    )
  ) as string[];

  return (
    <>
      <div className="news-toolbar">
        <div>
          <label>Tri : </label>
          <select
            value={sortMode}
            onChange={(e) =>
              setSortMode(e.target.value as SortMode)
            }
          >
            <option value="date_desc">
              Date (plus récentes d'abord)
            </option>
            <option value="date_asc">
              Date (plus anciennes d'abord)
            </option>
            <option value="title_asc">Titre (A → Z)</option>
            <option value="title_desc">Titre (Z → A)</option>
          </select>
        </div>

        <div>
          <label>Source : </label>
          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value)}
          >
            <option value="ALL">Toutes</option>
            {sources.map((src) => (
              <option key={src} value={src}>
                {src}
              </option>
            ))}
          </select>
        </div>
      </div>

      {sortedNews.length === 0 ? (
        <p>Aucune actualité trouvée.</p>
      ) : (
        <div className="news-list">
          {sortedNews.map((n) => {
            const isFav = favorites.some((f) => f.url === n.url);
            return (
              <article key={n.url} className="news-card">
                {n.urlToImage && (
                  <img
                    src={n.urlToImage}
                    alt={n.title}
                    loading="lazy"
                  />
                )}
                <h3>{n.title}</h3>
                {n.description && <p>{n.description}</p>}
                <div className="news-meta">
                  <span>{n.source}</span>{" "}
                  {n.publishedAt && (
                    <>
                      ·{" "}
                      <span>
                        {new Date(
                          n.publishedAt
                        ).toLocaleString("fr-FR")}
                      </span>
                    </>
                  )}
                </div>
                <div className="news-actions" style={{ marginTop: "0.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <a
                    href={n.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Lire l’article
                  </a>
                  <button
                    onClick={() => toggleFavorite(n)}
                    style={{
                      background: "transparent",
                      border: "none",
                      cursor: "pointer",
                      fontSize: "1.5rem",
                      color: isFav ? "#e11d48" : "#ccc",
                      padding: "0 0.5rem"
                    }}
                    title={isFav ? "Retirer des favoris" : "Ajouter aux favoris"}
                  >
                    ♥
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      )}

      {totalPages > 1 && (
        <div
          style={{
            marginTop: "1rem",
            display: "flex",
            gap: "0.5rem",
            alignItems: "center"
          }}
        >
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => goToPage(page - 1)}
          >
            Précédent
          </button>
          <span
            style={{ fontSize: "0.85rem" }}
          >{`Page ${page} / ${totalPages}`}</span>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => goToPage(page + 1)}
          >
            Suivant
          </button>
        </div>
      )}
    </>
  );
}
