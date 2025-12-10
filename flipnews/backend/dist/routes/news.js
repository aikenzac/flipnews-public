"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const rss_parser_1 = __importDefault(require("rss-parser"));
const db_1 = require("../db");
const newsFilter_1 = require("../services/newsFilter");
const router = (0, express_1.Router)();
const parser = new rss_parser_1.default({
    customFields: {
        item: [
            ['media:content', 'media:content'],
            ['enclosure', 'enclosure'],
        ],
    },
    headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
    }
});
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes
const feedCache = new Map();
function getFromCache(url) {
    const entry = feedCache.get(url);
    if (!entry)
        return null;
    if (Date.now() - entry.timestamp > CACHE_TTL_MS) {
        feedCache.delete(url);
        return null;
    }
    return entry.items;
}
function setCache(url, items) {
    feedCache.set(url, {
        timestamp: Date.now(),
        items,
    });
}
const DEFAULT_SOURCES = [
    {
        name: "Le Monde",
        url: "https://www.lemonde.fr/rss/une.xml",
    },
    {
        name: "Le Figaro",
        url: "https://www.lefigaro.fr/rss/figaro_actualites.xml",
    },
    {
        name: "20 Minutes",
        url: "https://www.20minutes.fr/feeds/rss-une.xml",
    },
];
const manualArticles = [];
// Ajout manuel de news (non persisté, en mémoire)
router.post("/", async (req, res) => {
    const { title, description, url, urlToImage, source } = req.body;
    if (!title || !url) {
        return res.status(400).json({ message: "Titre et URL obligatoires" });
    }
    const article = {
        title,
        description: description || "",
        link: url,
        sourceName: source || "Ajout manuel",
        publishedAt: new Date().toISOString(),
        imageUrl: urlToImage || null,
    };
    manualArticles.unshift(article);
    return res.status(201).json({ article });
});
// Liste des news (+ recherche + pagination)
router.get("/", async (req, res) => {
    const rawQ = req.query.q || req.query.search || "";
    const search = rawQ || "";
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    try {
        // 1. Récupération des sources depuis la DB
        let sources = await db_1.prisma.source.findMany({
            where: { enabled: true },
            orderBy: { name: "asc" },
        });
        if (sources.length === 0) {
            sources = DEFAULT_SOURCES;
        }
        // 2. Récupération parallèle avec cache
        const fetchPromises = sources.map(async (src) => {
            try {
                const cached = getFromCache(src.url);
                if (cached) {
                    return cached.map((item) => ({ ...item, sourceName: src.name }));
                }
                const feed = await parser.parseURL(src.url);
                // Helper pour extraire l'image
                const getImageUrl = (item) => {
                    var _a;
                    // 1. Enclosure (standard RSS)
                    if (item.enclosure && item.enclosure.url && ((_a = item.enclosure.type) === null || _a === void 0 ? void 0 : _a.startsWith('image'))) {
                        return item.enclosure.url;
                    }
                    // 2. Media Content (Yahoo/others)
                    if (item['media:content'] && item['media:content'].$ && item['media:content'].$.url) {
                        return item['media:content'].$.url;
                    }
                    if (item['media:content'] && item['media:content'].url) {
                        return item['media:content'].url;
                    }
                    // 3. Fallback regex sur le contenu
                    const imgRegex = /<img[^>]+src="([^">]+)"/;
                    const match = (item.content || item.contentSnippet || '').match(imgRegex);
                    if (match)
                        return match[1];
                    return null;
                };
                // Normalisation des items
                const mappedItems = feed.items.map((item) => ({
                    title: item.title || "",
                    description: item.contentSnippet || item.content || "",
                    link: item.link || "",
                    sourceName: src.name,
                    publishedAt: item.isoDate || new Date().toISOString(),
                    imageUrl: getImageUrl(item),
                }));
                setCache(src.url, mappedItems);
                return mappedItems;
            }
            catch (err) {
                console.error(`Erreur RSS pour ${src.name} (${src.url}):`, err);
                // On retourne un tableau vide pour ne pas faire échouer toute la requête
                return [];
            }
        });
        const results = await Promise.all(fetchPromises);
        const allArticles = results.flat();
        let items = [...manualArticles, ...allArticles];
        // 3. Filtrage (Recherche)
        if (search.trim()) {
            const filteredMeta = (0, newsFilter_1.filterArticles)(items.map((a) => ({
                title: a.title,
                description: a.description,
                sourceName: a.sourceName,
            })), search);
            const titles = new Set(filteredMeta.map((a) => a.title));
            items = items.filter((a) => titles.has(a.title));
        }
        // 4. Pagination
        const mapped = items.map((a) => ({
            title: a.title,
            description: a.description,
            url: a.link,
            source: a.sourceName,
            publishedAt: a.publishedAt,
            urlToImage: a.imageUrl,
        }));
        // Tri par date (plus récent d'abord) par défaut avant pagination
        mapped.sort((a, b) => {
            return (new Date(b.publishedAt || 0).getTime()) - (new Date(a.publishedAt || 0).getTime());
        });
        const total = mapped.length;
        const totalPages = Math.max(1, Math.ceil(total / limit));
        const start = (page - 1) * limit;
        const paged = mapped.slice(start, start + limit);
        return res.json({
            articles: paged,
            total,
            page,
            totalPages,
        });
    }
    catch (err) {
        console.error(err);
        res
            .status(500)
            .json({ message: "Erreur lors de la récupération des news" });
    }
});
exports.default = router;
