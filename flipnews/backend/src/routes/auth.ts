import { Router } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import path from "path";
import fs from "fs";
import multer from "multer";
import { prisma } from "../db";
import { auth, AuthRequest } from "../middleware/auth";

const router = Router();

const makeToken = (userId: number) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET as string, {
    expiresIn: "7d",
  });
};

// ====== CONFIG UPLOAD AVATAR ======
const uploadDir = path.join(__dirname, "..", "..", "uploads", "avatars");

// On s'assure que le dossier existe (sinon multer plante en 500)
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadDir);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || "");
    const base = "avatar_" + Date.now().toString();
    cb(null, base + ext);
  },
});

const upload = multer({ storage });

// ====== REGISTER ======
router.post("/register", async (req, res) => {
  const { email, password, name } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email et mot de passe requis" });
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return res.status(400).json({ message: "Email déjà utilisé" });
  }

  const hash = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      email,
      password: hash,
      name,
    },
  });

  const token = makeToken(user.id);

  return res.status(201).json({
    token,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      avatarUrl: user.avatarUrl,
      theme: user.theme,
      role: user.role,
    },
  });
});

// ====== LOGIN ======
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    return res.status(401).json({ message: "Identifiants incorrects" });
  }

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) {
    return res.status(401).json({ message: "Identifiants incorrects" });
  }

  const token = makeToken(user.id);

  return res.json({
    token,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      avatarUrl: user.avatarUrl,
      theme: user.theme,
      role: user.role,
    },
  });
});

// ====== ME ======
router.get("/me", auth, async (req: AuthRequest, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.user!.id },
  });

  if (!user) {
    return res.status(404).json({ message: "Utilisateur introuvable" });
  }

  return res.json({
    id: user.id,
    email: user.email,
    name: user.name,
    avatarUrl: user.avatarUrl,
    theme: user.theme,
    role: user.role,
  });
});

// ====== UPDATE PROFILE (nom / email / theme) ======
router.put("/profile", auth, async (req: AuthRequest, res) => {
  const { email, name, theme } = req.body;

  const user = await prisma.user.update({
    where: { id: req.user!.id },
    data: {
      email,
      name,
      theme,
    },
  });

  return res.json({
    id: user.id,
    email: user.email,
    name: user.name,
    avatarUrl: user.avatarUrl,
    theme: user.theme,
    role: user.role,
  });
});

// ====== AVATAR UPLOAD ======
router.post(
  "/avatar",
  auth,
  upload.single("avatar"),
  async (req: AuthRequest, res) => {
    if (!req.file) {
      return res.status(400).json({ message: "Aucun fichier envoyé" });
    }

    // URL absolue utilisable directement par le front
    const fileName = req.file.filename;
    const publicUrl = `${req.protocol}://${req.get(
      "host"
    )}/uploads/avatars/${fileName}`;

    try {
      const user = await prisma.user.update({
        where: { id: req.user!.id },
        data: { avatarUrl: publicUrl },
      });

      return res.json({
        message: "Avatar mis à jour",
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          avatarUrl: user.avatarUrl,
          theme: user.theme,
        },
      });
    } catch (error: any) {
      if (error.code === 'P2025') {
        return res.status(404).json({ message: "Utilisateur introuvable" });
      }
      throw error;
    }
  }
);

// ====== DELETE ACCOUNT ======
router.delete("/delete", auth, async (req: AuthRequest, res) => {
  await prisma.favorite.deleteMany({ where: { userId: req.user!.id } });
  await prisma.source.deleteMany({ where: { ownerId: req.user!.id } });
  await prisma.user.delete({ where: { id: req.user!.id } });

  return res.status(204).end();
});

export default router;
