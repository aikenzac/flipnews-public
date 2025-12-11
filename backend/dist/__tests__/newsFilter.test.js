"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const newsFilter_1 = require("../services/newsFilter");
const data = [
    {
        title: "Le Monde - Politique",
        description: "Analyse du jour",
        sourceName: "Le Monde",
    },
    {
        title: "Sports - L'Équipe",
        description: "Football et résultats",
        sourceName: "L'Équipe",
    },
];
test("filtre sur le titre", () => {
    const res = (0, newsFilter_1.filterArticles)(data, "politique");
    expect(res).toHaveLength(1);
    expect(res[0].title).toContain("Politique");
});
test("filtre sur la source", () => {
    const res = (0, newsFilter_1.filterArticles)(data, "équipe");
    expect(res).toHaveLength(1);
    expect(res[0].sourceName).toBe("L'Équipe");
});
test("query vide retourne tout", () => {
    const res = (0, newsFilter_1.filterArticles)(data, "");
    expect(res).toHaveLength(2);
});
