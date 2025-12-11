# ⚙️ Documentation Backend

API RESTful construite avec **Node.js**, **Express** et **TypeScript**.

## 🏗 Architecture

Le backend suit une architecture en couches (Layered Architecture) :

1.  **Routes** (`src/routes/`) : Définition des endpoints HTTP.
2.  **Controllers/Services** : Logique métier (dans les routes actuellement).
3.  **ORM** (`src/db.ts`) : Accès aux données via Prisma.

## 🔌 API Endpoints Principaux

### 📰 Actualités (`/api/news`)
- `GET /api/news`
    - Params : `q` (recherche), `page`, `limit` (max 14, pair), `category` (ex: Tech).
    - **Logique** : 
        1. Récupère les sources actives de la BDD (filtrées par catégorie si demandé).
        2. Parse les flux RSS en parallèle (`rss-parser`).
        3. Trie par date.
        4. Pagine les résultats.

### 👥 Utilisateurs (`/api/auth`)
- `POST /register` & `/login` : Retourne un **JWT**.
- `POST /avatar` : Upload via `multer`, stockage local dans `uploads/`.

### 📡 Sources (`/api/sources`)
- CRUD complet des sources RSS.
- Champ `category` permet le filtrage.

## 🧪 Tests

Les tests sont écrits avec **Jest** et **Supertest**.

### Lancer les tests
```bash
cd backend
npm test
```

### Structure d'un test
```typescript
describe("GET /api/news", () => {
  it("should return 200 items", async () => {
    const res = await request(app).get("/api/news");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.articles)).toBe(true);
  });
});
```
