import { Router } from "express";
import { prisma } from "../db";
import { auth, AuthRequest } from "../middleware/auth";

const router = Router();

// GET ALL FAVORITES FOR CURRENT USER
router.get("/favorites", auth, async (req: AuthRequest, res) => {
  const favorites = await prisma.favorite.findMany({
    where: { userId: req.user!.id },
    orderBy: { createdAt: "desc" },
  });

  res.json(favorites);
});

// ADD FAVORITE
router.post("/favorites", auth, async (req: AuthRequest, res) => {
  const { title, url, imageUrl, sourceName, publishedAt } = req.body;

  if (!title || !url) {
    return res.status(400).json({ message: "Titre et URL requis" });
  }

  try {
    const fav = await prisma.favorite.create({
      data: {
        userId: req.user!.id,
        title,
        url,
        imageUrl,
        sourceName,
        publishedAt: publishedAt ? new Date(publishedAt) : null,
      },
    });

    res.status(201).json(fav);
  } catch (err) {
    // Déjà en favoris (contrainte unique userId+url)
    return res.status(200).json({ message: "Déjà en favoris" });
  }
});

// DELETE FAVORITE
router.delete("/favorites/:id", auth, async (req: AuthRequest, res) => {
  const id = Number(req.params.id);

  await prisma.favorite.delete({
    where: {
      id,
    },
  });

  res.status(204).end();
});

export default router;
