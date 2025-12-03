import { Router } from "express";
import {
  addUser,
  findUserByEmail,
  findUserById,
  updateUser,
  deleteUser,
  getUsers
} from "../store/usersStore";
import { PublicUser, toPublicUser } from "../types/user";

// eslint-disable-next-line @typescript-eslint/no-var-requires
const multer = require("multer") as any;

const upload = multer({ dest: "uploads" });
const router = Router();

function makeToken(): string {
  return (
    "token_" +
    Date.now().toString(36) +
    Math.random().toString(36).substring(2, 10)
  );
}

function isValidEmail(email: string): boolean {
  return email.includes("@") && email.endsWith(".com");
}

// POST /api/auth/register
router.post("/register", (req, res) => {
  const { name, email, password } = req.body as {
    name?: string;
    email?: string;
    password?: string;
  };

  if (!name || !email || !password) {
    return res
      .status(400)
      .json({ message: "name, email et password sont obligatoires" });
  }

  if (!isValidEmail(email)) {
    return res
      .status(400)
      .json({ message: "L'email doit être valide et se terminer par .com" });
  }

  const existing = findUserByEmail(email);
  if (existing) {
    return res
      .status(409)
      .json({ message: "Un compte existe déjà avec cet email" });
  }

  const user = addUser({ name, email, password });
  const token = makeToken();

  return res.status(201).json({
    token,
    user: toPublicUser(user)
  });
});

// POST /api/auth/login
router.post("/login", (req, res) => {
  const { email, password } = req.body as {
    email?: string;
    password?: string;
  };

  if (!email || !password) {
    return res
      .status(400)
      .json({ message: "email et password sont obligatoires" });
  }

  const user = findUserByEmail(email);
  if (!user || user.password !== password) {
    return res.status(401).json({ message: "Identifiants invalides" });
  }

  const token = makeToken();

  return res.json({
    token,
    user: toPublicUser(user)
  });
});

// PUT /api/auth/profile/:id
router.put("/profile/:id", (req, res) => {
  const { id } = req.params;
  const { name, email, currentPassword, newPassword } = req.body as {
    name?: string;
    email?: string;
    currentPassword?: string;
    newPassword?: string;
  };

  const user = findUserById(id);
  if (!user) {
    return res.status(404).json({ message: "Utilisateur introuvable" });
  }

  if (name !== undefined) {
    if (!name.trim()) {
      return res.status(400).json({ message: "Le nom ne peut pas être vide" });
    }
    user.name = name.trim();
  }

  if (email !== undefined) {
    if (!isValidEmail(email)) {
      return res
        .status(400)
        .json({ message: "L'email doit être valide et se terminer par .com" });
    }

    const existing = getUsers().find(
      (u) =>
        u.email.toLowerCase() === email.toLowerCase() && u.id !== user.id
    );
    if (existing) {
      return res
        .status(409)
        .json({ message: "Un autre compte utilise déjà cet email" });
    }

    user.email = email.trim();
  }

  if (newPassword !== undefined) {
    if (!currentPassword) {
      return res.status(400).json({
        message:
          "currentPassword est requis pour changer de mot de passe"
      });
    }
    if (currentPassword !== user.password) {
      return res
        .status(401)
        .json({ message: "Mot de passe actuel incorrect" });
    }
    if (!newPassword.trim()) {
      return res
        .status(400)
        .json({ message: "Le nouveau mot de passe ne peut pas être vide" });
    }
    user.password = newPassword;
  }

  const saved = updateUser(user);
  return res.json({ user: toPublicUser(saved) });
});

// DELETE /api/auth/:id
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const ok = deleteUser(id);
  if (!ok) {
    return res.status(404).json({ message: "Utilisateur introuvable" });
  }
  return res.status(204).send();
});

// POST /api/auth/avatar/upload/:id (file: avatar)
router.post(
  "/avatar/upload/:id",
  upload.single("avatar"),
  (req: any, res) => {
    const { id } = req.params;
    const file = req.file as any;

    if (!file) {
      return res
        .status(400)
        .json({ message: "Aucun fichier reçu (champ 'avatar' manquant)" });
    }

    const user = findUserById(id);
    if (!user) {
      return res.status(404).json({ message: "Utilisateur introuvable" });
    }

    const avatarUrl = "/uploads/" + file.filename;
    user.avatarUrl = avatarUrl;

    const saved = updateUser(user);

    return res.json({ user: toPublicUser(saved) });
  }
);

export default router;
