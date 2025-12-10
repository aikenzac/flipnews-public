import { prisma } from "../db";
import bcrypt from "bcrypt";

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

export async function ensureSeeded() {
    try {
        // Sources
        const count = await prisma.source.count();
        if (count === 0) {
            console.log("Seeding default sources...");
            await prisma.source.createMany({
                data: DEFAULT_SOURCES.map((s) => ({
                    name: s.name,
                    url: s.url,
                    enabled: true
                }))
            });
            console.log("Seeding sources completed.");
        }

        // Admin User
        const adminEmail = "admin@gmail.com";
        const admin = await prisma.user.findUnique({ where: { email: adminEmail } });
        if (!admin) {
            console.log("Creating default admin user...");
            const hashedPassword = await bcrypt.hash("admin123", 10);
            await prisma.user.create({
                data: {
                    email: adminEmail,
                    name: "Admin",
                    password: hashedPassword,
                    role: "ADMIN"
                }
            });
            console.log("Admin user created.");
        }

    } catch (err) {
        console.error("Error during seeding:", err);
    }
}
