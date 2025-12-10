"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ensureSeeded = ensureSeeded;
const db_1 = require("../db");
const DEFAULT_SOURCES = [
    {
        name: "Le Monde",
        url: "https://www.lemonde.fr/rss/une.xml"
    },
    {
        name: "Le Figaro",
        url: "https://www.lefigaro.fr/rss/figaro_actualites.xml"
    },
    {
        name: "Les Echos",
        url: "https://syndication.lesechos.fr/rss/rss_une.xml"
    },
    {
        name: "20 Minutes",
        url: "https://www.20minutes.fr/feeds/rss-une.xml"
    }
];
async function ensureSeeded() {
    try {
        const count = await db_1.prisma.source.count();
        if (count === 0) {
            console.log("Seeding default sources...");
            await db_1.prisma.source.createMany({
                data: DEFAULT_SOURCES.map((s) => ({
                    name: s.name,
                    url: s.url,
                    enabled: true
                }))
            });
            console.log("Seeding completed.");
        }
    }
    catch (err) {
        console.error("Error during seeding:", err);
    }
}
