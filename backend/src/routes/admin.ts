import { Router } from "express";
import { prisma } from "../db";
import { auth, AuthRequest } from "../middleware/auth";

const router = Router();

// Middleware pour vérifier le rôle admin
const adminOnly = async (req: AuthRequest, res: any, next: any) => {
    const user = await prisma.user.findUnique({ where: { id: req.user!.id } });
    if (user?.role !== 'ADMIN') {
        return res.status(403).json({ message: "Accès refusé. Admin requis." });
    }
    next();
};

router.get("/users", auth, adminOnly, async (_req, res) => {
    const users = await prisma.user.findMany({
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            createdAt: true,
            _count: {
                select: { favorites: true, sources: true }
            }
        },
        orderBy: { createdAt: 'desc' }
    });
    res.json(users);
});

router.delete("/users/:id", auth, adminOnly, async (req, res) => {
    const id = Number(req.params.id);
    if (!id) return res.status(400).json({ message: "ID invalide" });

    // Empêcher de supprimer un autre admin (ou soi-même techniquement)
    const target = await prisma.user.findUnique({ where: { id } });
    if (!target) return res.status(404).json({ message: "Utilisateur non trouvé" });

    // On évite qu'un admin se supprime soi-même via cette route pour l'instant, ou supprime l'admin principal
    if (target.email === 'admin@gmail.com') {
        return res.status(403).json({ message: "Impossible de supprimer le super-admin" });
    }

    try {
        await prisma.favorite.deleteMany({ where: { userId: id } });
        await prisma.source.deleteMany({ where: { ownerId: id } });
        await prisma.user.delete({ where: { id } });
        res.status(204).end();
    } catch (e) {
        console.error(e);
        res.status(500).json({ message: "Erreur lors de la suppression" });
    }
});

// STATS
router.get("/stats", auth, adminOnly, async (_req, res) => {
    const userCount = await prisma.user.count();
    const favCount = await prisma.favorite.count();
    const sourceCount = await prisma.source.count();

    // Dernier inscrit
    const lastUser = await prisma.user.findFirst({
        orderBy: { createdAt: 'desc' },
        select: { name: true, createdAt: true }
    });

    res.json({
        userCount,
        favCount,
        sourceCount,
        lastRegistered: lastUser ? lastUser.createdAt : null,
        lastRegisteredName: lastUser ? lastUser.name : null
    });
});

// SOURCES MANAGEMENT
router.get("/sources", auth, adminOnly, async (_req, res) => {
    const sources = await prisma.source.findMany({
        include: {
            owner: {
                select: { id: true, name: true, email: true }
            }
        },
        orderBy: { createdAt: 'desc' }
    });
    res.json(sources);
});

router.delete("/sources/:id", auth, adminOnly, async (req, res) => {
    const id = Number(req.params.id);
    if (!id) return res.status(400).json({ message: "ID invalide" });

    try {
        await prisma.source.delete({ where: { id } });
        res.status(204).end();
    } catch (e) {
        console.error(e);
        res.status(500).json({ message: "Erreur lors de la suppression de la source" });
    }
});

export default router;
