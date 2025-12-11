import { useEffect, useState } from "react";
import { searchNews, getFavorites, addFavorite, deleteFavorite, getSources } from "../api";

type SortMode = "date_desc" | "date_asc" | "title_asc" | "title_desc";

interface Props {
  query: string;
}

export default function NewsList({ query }: Props) {
  const [news, setNews] = useState<any[]>([]);
  const [favorites, setFavorites] = useState<any[]>([]);
  const [sortMode, setSortMode] = useState<SortMode>("date_desc");
  const [sourceFilter, setSourceFilter] = useState<string>("ALL");
  const [categoryFilter, setCategoryFilter] = useState<string>("ALL");
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [limit, setLimit] = useState<number>(12);
  const [columns, setColumns] = useState<number>(4);

  const [categories, setCategories] = useState<string[]>([]);
  const [availableSources, setAvailableSources] = useState<string[]>([]);

  // Load categories and existing sources on mount
  useEffect(() => {
    loadFavorites();
    loadCategoriesAndSources();
  }, []);

  async function loadCategoriesAndSources() {
    try {
      const data = await getSources(); // Assuming getSources returns all sources with categories
      // Extract unique categories
      const uniqueCats = Array.from(new Set(data.sources.map((s: any) => s.category || "Général"))).sort();
      setCategories(uniqueCats as string[]);

      const uniqueSources = Array.from(new Set(data.sources.map((s: any) => s.name))).sort();
      setAvailableSources(uniqueSources as string[]);
    } catch (e) { console.error(e); }
  }

  async function load(q: string, pageArg: number, cat: string, lim: number) {
    // API call with category and limit
    const data = await searchNews(q, pageArg, lim, cat);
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

  useEffect(() => {
    load(query, page, categoryFilter, limit);
  }, [query, page, categoryFilter, limit]);

  // Reset page to 1 when search query changes
  useEffect(() => {
    setPage(1);
  }, [query]);

  function goToPage(p: number) {
    if (p < 1 || p > totalPages) return;
    setPage(p);
  }

  async function toggleFavorite(n: any) {
    const existing = favorites.find((f) => f.url === n.url);
    if (existing) {
      if (confirm("Retirer des favoris ?")) {
        await deleteFavorite(existing.id);
        setFavorites((prev) => prev.filter((f) => f.id !== existing.id));
      }
    } else {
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

  // Client-side filtering (Source only, as Category is backend-side)
  function getSortedAndFilteredNews() {
    let filtered = [...news];

    // Source filter is client-side because backend returns mixed sources for a category
    if (sourceFilter !== "ALL") {
      filtered = filtered.filter(
        (n) => (n.source || "").toLowerCase() === sourceFilter.toLowerCase()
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

  const limits = [2, 4, 6, 8, 10, 12, 14, 20];
  const possibleColumns = [1, 2, 3, 4, 5, 6, 7, 8];

  // Dynamic image height based on columns
  // Fewer columns = larger cards = larger images
  const imageHeight = columns <= 2 ? "400px"
    : columns <= 4 ? "250px"
      : "150px";

  return (
    <>
      <div className="news-toolbar" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '1rem' }}>
        <div>
          <label>Tri : </label>
          <select
            value={sortMode}
            onChange={(e) => setSortMode(e.target.value as SortMode)}
          >
            <option value="date_desc">Date (plus récentes d'abord)</option>
            <option value="date_asc">Date (plus anciennes d'abord)</option>
            <option value="title_asc">Titre (A → Z)</option>
            <option value="title_desc">Titre (Z → A)</option>
          </select>
        </div>

        <div>
          <label>Catégorie : </label>
          <select
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setPage(1); // Reset page on filter change
            }}
          >
            <option value="ALL">Toutes</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label>Source : </label>
          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value)}
          >
            <option value="ALL">Toutes</option>
            {availableSources.map((src) => (
              <option key={src} value={src}>{src}</option>
            ))}
          </select>
        </div>

        <div>
          <label>Par page : </label>
          <select
            value={limit}
            onChange={(e) => {
              setLimit(Number(e.target.value));
              setPage(1);
            }}
          >
            {limits.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </div>

        <div>
          <label>Par ligne : </label>
          <select
            value={columns}
            onChange={(e) => setColumns(Number(e.target.value))}
          >
            {possibleColumns.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      {sortedNews.length === 0 ? (
        <p>Aucune actualité trouvée.</p>
      ) : (
        <div className="news-list" style={{
          "--columns": columns
        } as React.CSSProperties}>
          {sortedNews.map((n) => {
            const isFav = favorites.some((f) => f.url === n.url);
            return (
              <article key={n.url} className="news-card">
                {n.urlToImage && (
                  <img
                    src={n.urlToImage}
                    alt={n.title}
                    loading="lazy"
                    style={{ width: "100%", height: imageHeight, objectFit: "cover", borderRadius: "4px" }}
                  />
                )}
                <div style={{ padding: "0.5rem" }}>
                  <h3 style={{ fontSize: "1.1rem", margin: "0.5rem 0" }}>{n.title}</h3>
                  {n.description && <p style={{ fontSize: "0.9rem", color: "#666", display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{n.description}</p>}
                  <div className="news-meta" style={{ fontSize: "0.8rem", color: "#888", marginTop: "0.5rem" }}>
                    <span>{n.source}</span>
                    {n.publishedAt && (
                      <> · <span>{new Date(n.publishedAt).toLocaleString("fr-FR")}</span></>
                    )}
                  </div>
                  <div className="news-actions" style={{ marginTop: "1rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <a href={n.url} target="_blank" rel="noreferrer" style={{ fontSize: "0.9rem", textDecoration: "none", color: "var(--primary)" }}>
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
                </div>
              </article>
            )
          })}
        </div>
      )}

      {totalPages > 1 && (
        <div style={{ marginTop: "2rem", display: "flex", gap: "0.5rem", alignItems: "center", justifyContent: "center" }}>
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => goToPage(page - 1)}
            style={{ padding: "0.5rem 1rem" }}
          >
            Précédent
          </button>
          <span style={{ fontSize: "0.9rem" }}>{`Page ${page} / ${totalPages}`}</span>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => goToPage(page + 1)}
            style={{ padding: "0.5rem 1rem" }}
          >
            Suivant
          </button>
        </div>
      )}
    </>
  );
}
