import { Router } from "express";
import { prisma } from "../db";
import { auth, AuthRequest } from "../middleware/auth";

const router = Router();

// LIST SOURCES (publiques + propres à l'utilisateur)
router.get("/sources", auth, async (req: AuthRequest, res) => {
  const sources = await prisma.source.findMany({
    where: {
      OR: [{ ownerId: null }, { ownerId: req.user!.id }]
    },
    orderBy: { name: "asc" }
  });

  res.json(sources);
});

// CREATE SOURCE
router.post("/sources", auth, async (req: AuthRequest, res) => {
  const { name, url, category } = req.body;

  if (!name || !url) {
    return res.status(400).json({ message: "Nom et URL requis" });
  }

  const src = await prisma.source.create({
    data: {
      name,
      url,
      category: category || "Général",
      ownerId: req.user!.id
    }
  });

  res.status(201).json(src);
});

// UPDATE SOURCE
router.put("/sources/:id", auth, async (req: AuthRequest, res) => {
  const id = Number(req.params.id);
  const { name, url, enabled, category } = req.body;

  const updated = await prisma.source.update({
    where: { id },
    data: { name, url, enabled, category }
  });

  res.json(updated);
});

// DELETE SOURCE
router.delete("/sources/:id", auth, async (req: AuthRequest, res) => {
  const id = Number(req.params.id);
  await prisma.source.delete({ where: { id } });
  res.status(204).end();
});

export default router;
