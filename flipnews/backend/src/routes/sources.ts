import { Router } from "express";
import {
  getSources,
  addSource,
  updateSource,
  deleteSource
} from "../store/sourcesStore";

const router = Router();

// GET /api/sources
router.get("/", (_req, res) => {
  res.json({ sources: getSources() });
});

// POST /api/sources
router.post("/", (req, res) => {
  const { name, rssUrl, enabled } = req.body as {
    name?: string;
    rssUrl?: string;
    enabled?: boolean;
  };

  if (!name || !rssUrl) {
    return res
      .status(400)
      .json({ message: "name et rssUrl sont obligatoires" });
  }

  const src = addSource({ name, rssUrl, enabled });
  return res.status(201).json({ source: src });
});

// PUT /api/sources/:id
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const changes = req.body as {
    name?: string;
    rssUrl?: string;
    enabled?: boolean;
  };

  const updated = updateSource(id, changes);
  if (!updated) {
    return res.status(404).json({ message: "Source introuvable" });
  }

  return res.json({ source: updated });
});

// DELETE /api/sources/:id
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const ok = deleteSource(id);
  if (!ok) {
    return res.status(404).json({ message: "Source introuvable" });
  }
  return res.status(204).send();
});

export default router;
