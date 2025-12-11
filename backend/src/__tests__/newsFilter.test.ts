import { filterArticles, Article } from "../services/newsFilter";

const data: Article[] = [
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
  const res = filterArticles(data, "politique");
  expect(res).toHaveLength(1);
  expect(res[0].title).toContain("Politique");
});

test("filtre sur la source", () => {
  const res = filterArticles(data, "équipe");
  expect(res).toHaveLength(1);
  expect(res[0].sourceName).toBe("L'Équipe");
});

test("query vide retourne tout", () => {
  const res = filterArticles(data, "");
  expect(res).toHaveLength(2);
});
