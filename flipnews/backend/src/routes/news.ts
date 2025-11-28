import { Router } from "express";
import Parser from "rss-parser";
import { NewsArticle } from "../types/news";
import { getSources } from "../store/sourcesStore";

// on utilise require pour éviter les soucis de types/config TS
// eslint-disable-next-line @typescript-eslint/no-var-requires
const fetch = require("node-fetch") as any;
// eslint-disable-next-line @typescript-eslint/no-var-requires
const cheerio = require("cheerio") as any;

const router = Router();
const parser = new Parser<any>();

let userArticles: NewsArticle[] = [];

// Fallbacks par source si rien n'est trouvable
const imageFallbacks: Record<string, string> = {
  "Le Monde": "https://images.pexels.com/photos/261949/pexels-photo-261949.jpeg",
  "20 Minutes": "https://images.pexels.com/photos/210607/pexels-photo-210607.jpeg",
  "Les Échos": "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg",
  "Le Figaro": "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg",
  Default: "https://images.pexels.com/photos/1558691/pexels-photo-1558691.jpeg"
};

function getFallbackImage(sourceName: string): string {
  return imageFallbacks[sourceName] || imageFallbacks.Default;
}

// Essaie de récupérer og:image / twitter:image depuis la page de l'article
async function fetchOgImage(articleUrl: string): Promise<string | null> {
  try {
    const res = await fetch(articleUrl, {
      headers: {
        "User-Agent": "FlipNewsStudent/1.0 (Epitech project)",
        "Accept-Language": "fr-FR,fr;q=0.9"
      }
    });

    if (!res.ok) {
      console.warn("OG image: HTTP", res.status, "pour", articleUrl);
      return null;
    }

    const html = await res.text();
    const $ = cheerio.load(html);

    const ogImage =
      $('meta[property="og:image"]').attr("content") ||
      $('meta[name="twitter:image"]').attr("content");

    if (!ogImage) return null;

    // URL absolue propre
    return ogImage.startsWith("http")
      ? ogImage
      : null;
  } catch (err: any) {
    console.warn("Erreur fetchOgImage pour", articleUrl, ":", err.message || err);
    return null;
  }
}

// Récupère les articles d'un flux RSS + enrichit avec og:image si besoin
async function fetchFeed(
  name: string,
  url: string
): Promise<NewsArticle[]> {
  try {
    const feed = await parser.parseURL(url);

    const items: any[] = (feed.items || []).slice(0, 20); // on limite pour pas spammer les sites

    const articles = await Promise.all(
      items.map(async (item: any) => {
        const published =
          item.isoDate ||
          item.pubDate ||
          new Date().toISOString();

        const description =
          item.contentSnippet ||
          item.summary ||
          null;

        const link: string = item.link || url;

        let image: string | null =
          (item.enclosure && item.enclosure.url) ||
          null;

        // certains flux mettent l'image dans media:content
        if (!image && item["media:content"] && item["media:content"]["$"]?.url) {
          image = item["media:content"]["$"].url;
        }

        // si toujours rien -> on va chercher og:image sur la page
        if (!image && link) {
          image = await fetchOgImage(link);
        }

        // si on n'a VRAIMENT rien -> fallback
        if (!image) {
          image = getFallbackImage(name);
        }

        return {
          title: item.title || "Sans titre",
          description,
          url: link,
          urlToImage: image,
          source: name,
          publishedAt: published
        } as NewsArticle;
      })
    );

    return articles;
  } catch (err: any) {
    console.error(
      `Erreur RSS pour ${name} (${url}) :`,
      err.message || err
    );
    return [];
  }
}

// GET /api/news?q=&page=&limit=
router.get("/", async (req, res) => {
  const q = ((req.query.q as string) || "").toLowerCase();
  const page = parseInt((req.query.page as string) || "1", 10) || 1;
  const limit = parseInt((req.query.limit as string) || "12", 10) || 12;

  try {
    const activeSources = getSources().filter((s) => s.enabled);

    const results = await Promise.all(
      activeSources.map((s) => fetchFeed(s.name, s.rssUrl))
    );

    let articles: NewsArticle[] = results.flat();

    // articles ajoutés manuellement par l'utilisateur
    articles = [...articles, ...userArticles];

    // recherche plein texte simple
    if (q) {
      articles = articles.filter((a) => {
        const title = a.title.toLowerCase();
        const desc = (a.description || "").toLowerCase();
        const src = a.source.toLowerCase();
        return (
          title.includes(q) ||
          desc.includes(q) ||
          src.includes(q)
        );
      });
    }

    // tri par date desc
    articles.sort((a, b) => {
      const da = new Date(a.publishedAt).getTime();
      const db = new Date(b.publishedAt).getTime();
      return db - da;
    });

    const total = articles.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const currentPage = Math.min(Math.max(page, 1), totalPages);

    const start = (currentPage - 1) * limit;
    const end = start + limit;
    const pagedArticles = articles.slice(start, end);

    return res.json({
      articles: pagedArticles,
      total,
      page: currentPage,
      totalPages
    });
  } catch (err: any) {
    console.error(
      "Erreur globale /api/news :",
      err.message || err
    );
    return res
      .status(500)
      .json({ message: "Erreur lors de la récupération des news" });
  }
});

// POST /api/news
router.post("/", (req, res) => {
  const { title, description, url, urlToImage, source } = req.body;

  if (!title || !url) {
    return res
      .status(400)
      .json({ message: "title et url obligatoires" });
  }

  const article: NewsArticle = {
    title,
    description: description || null,
    url,
    urlToImage: urlToImage || null,
    source: source || "Custom",
    publishedAt: new Date().toISOString()
  };

  userArticles.push(article);

  return res.status(201).json({ article });
});

export default router;
