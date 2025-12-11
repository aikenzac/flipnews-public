"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
const auth_1 = __importDefault(require("./routes/auth"));
const news_1 = __importDefault(require("./routes/news"));
const sources_1 = __importDefault(require("./routes/sources"));
const favorites_1 = __importDefault(require("./routes/favorites"));
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Servir les fichiers d'upload (avatars)
app.use("/uploads", express_1.default.static(path_1.default.join(__dirname, "..", "uploads")));
// Routes API
app.use("/api/auth", auth_1.default);
app.use("/api/news", news_1.default); // GET /api/news
app.use("/api", sources_1.default); // /api/sources
app.use("/api", favorites_1.default); // /api/favorites
const port = process.env.PORT || 4000;
const seeder_1 = require("./services/seeder");
app.listen(port, async () => {
    await (0, seeder_1.ensureSeeded)();
    console.log(`Backend running on port ${port}`);
});
exports.default = app;
