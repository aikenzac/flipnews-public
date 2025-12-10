"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const db_1 = require("../db");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
// LIST SOURCES (publiques + propres à l'utilisateur)
router.get("/sources", auth_1.auth, async (req, res) => {
    const sources = await db_1.prisma.source.findMany({
        where: {
            OR: [{ ownerId: null }, { ownerId: req.user.id }]
        },
        orderBy: { name: "asc" }
    });
    res.json(sources);
});
// CREATE SOURCE
router.post("/sources", auth_1.auth, async (req, res) => {
    const { name, url } = req.body;
    if (!name || !url) {
        return res.status(400).json({ message: "Nom et URL requis" });
    }
    const src = await db_1.prisma.source.create({
        data: {
            name,
            url,
            ownerId: req.user.id
        }
    });
    res.status(201).json(src);
});
// UPDATE SOURCE
router.put("/sources/:id", auth_1.auth, async (req, res) => {
    const id = Number(req.params.id);
    const { name, url, enabled } = req.body;
    const updated = await db_1.prisma.source.update({
        where: { id },
        data: { name, url, enabled }
    });
    res.json(updated);
});
// DELETE SOURCE
router.delete("/sources/:id", auth_1.auth, async (req, res) => {
    const id = Number(req.params.id);
    await db_1.prisma.source.delete({ where: { id } });
    res.status(204).end();
});
exports.default = router;
