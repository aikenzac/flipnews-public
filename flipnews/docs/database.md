Le backend utilise Express et TypeScript pour fournir une API claire et robuste.

---

# 📌 1. Structure des routes

## 🔐 Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `PUT /api/auth/profile`
- `POST /api/auth/avatar` (multer upload)
- `DELETE /api/auth/delete`

### 🎯 Fonctionnement
- Hash passwords (bcrypt)
- JWT tokens
- Stores JSON
- Middleware auth (vérifie token)

---

# 📰 2. News — Parsing RSS + Extraction Images

Route principale :

GET /api/news

markdown
Copier le code

Pipeline :

1. Charger liste de sources dans `sources.json`
2. Pour chaque flux :
   - Récupération RSS via rss-parser
   - Extraction première image via :
     - `item.enclosure.url`
     - ou regex HTML via cheerio
   - Normalisation des champs
3. Fusion + tri par date
4. Application du moteur de recherche (si présent)
5. Retour JSON final

---

# 📡 3. Sources RSS — CRUD complet

GET /api/sources
POST /api/sources
PUT /api/sources/:id
DELETE /api/sources/:id

bash
Copier le code

Modèle d’une source :

```json
{
  "id": "lemonde",
  "name": "Le Monde",
  "url": "https://www.lemonde.fr/rss/une.xml",
  "enabled": true
}

4. Utilisateurs — CRUD
PUT /api/auth/profile    ← modifier email / nom / thème
POST /api/auth/avatar    ← upload nouvel avatar
DELETE /api/auth/delete  ← supprimer compte


Stockage dans users.json :

{
  "id": "123",
  "email": "test@test.com",
  "password": "...hash...",
  "avatar": "uploads/123.png",
  "theme": "dark"
}
