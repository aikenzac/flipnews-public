import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";

import authRoutes from "./routes/auth";
import newsRoutes from "./routes/news";
import sourcesRoutes from "./routes/sources";
import favoritesRoutes from "./routes/favorites";
import adminRoutes from "./routes/admin";
import themesRoutes from "./routes/themes";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Servir les fichiers d'upload (avatars)
app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));

// Routes API
app.use("/api/auth", authRoutes);
app.use("/api/news", newsRoutes);        // GET /api/news
app.use("/api", sourcesRoutes);          // /api/sources
app.use("/api", favoritesRoutes);        // /api/favorites
app.use("/api", themesRoutes);           // /api/themes (defined inside router)
app.use("/api/admin", adminRoutes);

const port = process.env.PORT || 4000;

import { ensureSeeded } from "./services/seeder";

app.listen(port, async () => {
  await ensureSeeded();
  console.log(`Backend running on port ${port}`);
});

export default app;
