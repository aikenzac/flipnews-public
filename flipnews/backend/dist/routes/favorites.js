"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const db_1 = require("../db");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
// GET ALL FAVORITES FOR CURRENT USER
router.get("/favorites", auth_1.auth, async (req, res) => {
    const favorites = await db_1.prisma.favorite.findMany({
        where: { userId: req.user.id },
        orderBy: { createdAt: "desc" },
    });
    res.json(favorites);
});
// ADD FAVORITE
router.post("/favorites", auth_1.auth, async (req, res) => {
    const { title, url, imageUrl, sourceName, publishedAt } = req.body;
    if (!title || !url) {
        return res.status(400).json({ message: "Titre et URL requis" });
    }
    try {
        const fav = await db_1.prisma.favorite.create({
            data: {
                userId: req.user.id,
                title,
                url,
                imageUrl,
                sourceName,
                publishedAt: publishedAt ? new Date(publishedAt) : null,
            },
        });
        res.status(201).json(fav);
    }
    catch (err) {
        // Déjà en favoris (contrainte unique userId+url)
        return res.status(200).json({ message: "Déjà en favoris" });
    }
});
// DELETE FAVORITE
router.delete("/favorites/:id", auth_1.auth, async (req, res) => {
    const id = Number(req.params.id);
    await db_1.prisma.favorite.delete({
        where: {
            id,
        },
    });
    res.status(204).end();
});
exports.default = router;
