import { Router } from "express";
import { User } from "../types/user";

const router = Router();

// stock utilisateurs en mémoire (simple pour la démo)
const users: User[] = [];

// petit générateur de token
function generateToken(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

// POST /api/auth/register
router.post("/register", (req, res) => {
  const { name, email, password } = req.body as {
    name?: string;
    email?: string;
    password?: string;
  };

  if (!name || name.trim().length < 2) {
    return res.status(400).json({ message: "Nom trop court" });
  }

  if (!email || !email.includes("@") || !email.endsWith(".com")) {
    return res
      .status(400)
      .json({ message: "Email invalide (doit se terminer par .com)" });
  }

  if (!password || password.length < 6) {
    return res
      .status(400)
      .json({ message: "Mot de passe trop court (min. 6 caractères)" });
  }

  const existing = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase()
  );
  if (existing) {
    return res.status(400).json({ message: "Email déjà utilisé" });
  }

  const user: User = {
    id: Date.now().toString(),
    name: name.trim(),
    email: email.toLowerCase(),
    password,
    avatarUrl: null
  };

  users.push(user);

  const token = generateToken();

  return res.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      avatarUrl: user.avatarUrl
    }
  });
});

// POST /api/auth/login
router.post("/login", (req, res) => {
  const { email, password } = req.body as { email?: string; password?: string };

  if (!email || !password) {
    return res
      .status(400)
      .json({ message: "Email et mot de passe sont requis" });
  }

  const user = users.find(
    (u) =>
      u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );

  if (!user) {
    return res.status(401).json({ message: "Identifiants invalides" });
  }

  const token = generateToken();

  return res.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      avatarUrl: user.avatarUrl
    }
  });
});

// POST /api/auth/avatar
router.post("/avatar", (req, res) => {
  const { email, avatarUrl } = req.body as {
    email?: string;
    avatarUrl?: string;
  };

  if (!email || !avatarUrl) {
    return res
      .status(400)
      .json({ message: "Email et avatarUrl sont requis" });
  }

  const user = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase()
  );
  if (!user) {
    return res.status(404).json({ message: "Utilisateur introuvable" });
  }

  user.avatarUrl = avatarUrl;

  return res.json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      avatarUrl: user.avatarUrl
    }
  });
});

export default router;
