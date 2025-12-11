"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const multer_1 = __importDefault(require("multer"));
const db_1 = require("../db");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
const makeToken = (userId) => {
    return jsonwebtoken_1.default.sign({ userId }, process.env.JWT_SECRET, {
        expiresIn: "7d",
    });
};
// ====== CONFIG UPLOAD AVATAR ======
const uploadDir = path_1.default.join(__dirname, "..", "..", "uploads", "avatars");
// On s'assure que le dossier existe (sinon multer plante en 500)
fs_1.default.mkdirSync(uploadDir, { recursive: true });
const storage = multer_1.default.diskStorage({
    destination: (_req, _file, cb) => {
        cb(null, uploadDir);
    },
    filename: (_req, file, cb) => {
        const ext = path_1.default.extname(file.originalname || "");
        const base = "avatar_" + Date.now().toString();
        cb(null, base + ext);
    },
});
const upload = (0, multer_1.default)({ storage });
// ====== REGISTER ======
router.post("/register", async (req, res) => {
    const { email, password, name } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: "Email et mot de passe requis" });
    }
    const existing = await db_1.prisma.user.findUnique({ where: { email } });
    if (existing) {
        return res.status(400).json({ message: "Email déjà utilisé" });
    }
    const hash = await bcrypt_1.default.hash(password, 10);
    const user = await db_1.prisma.user.create({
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
        },
    });
});
// ====== LOGIN ======
router.post("/login", async (req, res) => {
    const { email, password } = req.body;
    const user = await db_1.prisma.user.findUnique({
        where: { email },
    });
    if (!user) {
        return res.status(401).json({ message: "Identifiants incorrects" });
    }
    const ok = await bcrypt_1.default.compare(password, user.password);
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
        },
    });
});
// ====== ME ======
router.get("/me", auth_1.auth, async (req, res) => {
    const user = await db_1.prisma.user.findUnique({
        where: { id: req.user.id },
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
    });
});
// ====== UPDATE PROFILE (nom / email / theme) ======
router.put("/profile", auth_1.auth, async (req, res) => {
    const { email, name, theme } = req.body;
    const user = await db_1.prisma.user.update({
        where: { id: req.user.id },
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
    });
});
// ====== AVATAR UPLOAD ======
router.post("/avatar", auth_1.auth, upload.single("avatar"), async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: "Aucun fichier envoyé" });
    }
    // URL absolue utilisable directement par le front
    const fileName = req.file.filename;
    const publicUrl = `${req.protocol}://${req.get("host")}/uploads/avatars/${fileName}`;
    try {
        const user = await db_1.prisma.user.update({
            where: { id: req.user.id },
            data: { avatarUrl: publicUrl },
        });
        return res.json({
            message: "Avatar mis à jour",
            avatarUrl: user.avatarUrl,
        });
    }
    catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ message: "Utilisateur introuvable" });
        }
        throw error;
    }
});
// ====== DELETE ACCOUNT ======
router.delete("/delete", auth_1.auth, async (req, res) => {
    await db_1.prisma.favorite.deleteMany({ where: { userId: req.user.id } });
    await db_1.prisma.source.deleteMany({ where: { ownerId: req.user.id } });
    await db_1.prisma.user.delete({ where: { id: req.user.id } });
    return res.status(204).end();
});
exports.default = router;
// ====== UPDATE PROFILE (nom / email / theme) ======
router.put("/profile", auth_1.auth, async (req, res) => {
    const { email, name, theme } = req.body;
    const user = await db_1.prisma.user.update({
        where: { id: req.user.id },
        data: {
            email,
            name,
            theme,
        },
    });
    return res.json({
        message: "Profil mis à jour",
        user: {
            id: user.id,
            email: user.email,
            name: user.name,
            avatarUrl: user.avatarUrl,
            theme: user.theme,
        },
    });
});
// ====== AVATAR UPLOAD ======
router.post("/avatar", auth_1.auth, upload.single("avatar"), async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: "Aucun fichier envoyé" });
    }
    const fileName = req.file.filename;
    const publicUrl = `${req.protocol}://${req.get("host")}/uploads/avatars/${fileName}`;
    const user = await db_1.prisma.user.update({
        where: { id: req.user.id },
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
});
