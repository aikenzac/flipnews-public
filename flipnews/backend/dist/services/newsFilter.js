"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.filterArticles = filterArticles;
function filterArticles(articles, query) {
    const q = query.trim().toLowerCase();
    if (!q)
        return articles;
    return articles.filter((a) => {
        var _a, _b, _c;
        const t = ((_a = a.title) === null || _a === void 0 ? void 0 : _a.toLowerCase()) || "";
        const d = ((_b = a.description) === null || _b === void 0 ? void 0 : _b.toLowerCase()) || "";
        const s = ((_c = a.sourceName) === null || _c === void 0 ? void 0 : _c.toLowerCase()) || "";
        return t.includes(q) || d.includes(q) || s.includes(q);
    });
}
