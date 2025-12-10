# 🌐 FlipNews — Agrégateur RSS Moderne

FlipNews est une application complète permettant d’agréger, filtrer, rechercher et personnaliser l’affichage d’actualités issues de sources RSS multiples.

Elle combine :
- un **backend Express** robuste,
- un **frontend React / Vite** moderne,
- un **système d’authentification complet**,
- un **upload avatar**,
- un **CRUD complet des sources RSS**,
- un **parsing intelligent** des articles,
- des **thèmes personnalisables** (light, dark, retro, 80s, neon, cyber…).

---

# 🎯 Objectifs

- Centraliser la consultation d’actualités
- Permettre à l'utilisateur de choisir ses sources
- Authentifier et personnaliser son profil
- Offrir une UX fluide et responsive
- Proposer une recherche efficace côté serveur
- Gérer images RSS même lorsqu’elles sont absentes
- Architecture évolutive (vers SQLite / PostgreSQL)

---

# 🚀 Stack Technique

### **Frontend**
- React
- Vite
- TypeScript
- CSS modules / thèmes personnalisés
- Fetch API

### **Backend**
- Node.js + Express
- rss-parser
- cheerio (extraction d’images)
- multer (upload avatar)
- JSON Stores (users / sources)
- JWT (auth)
- CORS

### **DevOps**
- Docker
- docker-compose
- Multi-service architecture

---

# 🧩 Fonctionnalités

| Fonction | Statut |
|---------|--------|
| Authentification | ✅ |
| Persist session | ✅ |
| Avatar (upload + preview) | ✔️ |
| CRUD sources RSS | ✔️ |
| Parsing RSS multi-sites | ✔️ |
| Fallback images | ✔️ |
| Recherche serveur | ✔️ |
| Multi-thèmes | ✔️ |
| Responsive | en cours |
| Migration SQL | futur |

---

# 📚 Documentation Complète

Consulte :
- `architecture.md`
- `backend.md`
- `search.md`
- `database.md`
- `errors.md`
