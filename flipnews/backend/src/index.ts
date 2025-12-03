import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/auth";
import newsRoutes from "./routes/news";
import sourcesRoutes from "./routes/sources";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// servir les avatars uploadés
app.use("/uploads", express.static("uploads"));

app.use("/api/auth", authRoutes);
app.use("/api/news", newsRoutes);
app.use("/api/sources", sourcesRoutes);

app.get("/", (_req, res) => {
  res.json({ message: "FlipNews backend up" });
});

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
