import { Router } from "express";
import { prisma } from "../db";
import { auth, AuthRequest } from "../middleware/auth";

const router = Router();

// GET Themes for user
router.get("/themes", auth, async (req: AuthRequest, res) => {
    const themes = await prisma.theme.findMany({
        where: { userId: req.user!.id },
        orderBy: { createdAt: 'desc' }
    });
    res.json(themes);
});

// CREATE Theme
router.post("/themes", auth, async (req: AuthRequest, res) => {
    const { name, colors } = req.body;
    if (!name || !colors) return res.status(400).json({ message: "Nom et couleurs requis" });

    const theme = await prisma.theme.create({
        data: {
            userId: req.user!.id,
            name,
            colors: JSON.stringify(colors)
        }
    });

    res.status(201).json(theme);
});

// DELETE Theme
router.delete("/themes/:id", auth, async (req: AuthRequest, res) => {
    const id = Number(req.params.id);

    // Check ownership
    const existing = await prisma.theme.findUnique({ where: { id } });
    if (!existing || existing.userId !== req.user!.id) {
        return res.status(404).json({ message: "Thème introuvable" });
    }

    await prisma.theme.delete({ where: { id } });
    res.status(204).end();
});

export default router;
