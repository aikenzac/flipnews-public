flipnews/
├── backend/
│ ├── src/
│ │ ├── routes/ ← Auth / News / Sources
│ │ ├── store/ ← users.json / sources.json
│ │ ├── utils/ ← RSS parse, extract image
│ │ └── index.ts ← Serveur Express
│ └── Dockerfile
├── web/
│ ├── src/
│ │ ├── components/
│ │ ├── pages/
│ │ ├── context/
│ │ ├── theme/
│ │ └── api.ts
│ └── Dockerfile
└── docker-compose.yml


---

# 🔧 Backend — Rôle

- Gérer l'authentification
- Parser les flux RSS
- Fournir les news enrichies (image, date, description)
- Gérer les utilisateurs (CRUD)
- Gérer les sources RSS (CRUD)
- Répondre au moteur de recherche
- Gérer l’upload d’avatar

---

# 🎨 Frontend — Rôle

- Afficher les news
- Filtrer, rechercher, trier
- Gérer la session utilisateur
- Gérer les thèmes
- Permettre modification du profil + avatar
- Page de gestion des sources RSS
- UX fluide + animations

---

# 🔄 Pipeline complet RSS → Front



Sources JSON / SQL
↓
Backend → Parser RSS → Normalisation → Extraction images
↓
API /api/news
↓
Frontend (React) → Cards + thèmes + responsive


---

# 🧠 Flux Authentification



Register → Hash password → Store user
Login → JWT → Stocké dans localStorage
/me → Vérifie token → Renvoie user complet
Avatar → Upload → Mise à jour user
Profil → PUT /api/auth/profile
Delete → DELETE /api/auth/delete


---

# 🔍 Flux Search



Frontend : input → debounce → /api/news?search=...
Backend : filtrage intelligent → tri → JSON clean