# 🧪 Documentation des Tests
    
FlipNews intègre une suite de tests automatisés pour assurer la stabilité du backend.

## 🚀 Lancer les Tests

Nous utilisons un **Makefile** pour simplifier l'exécution des tests dans l'environnement Docker.

### Commande unique :
```bash
make test_unit
```
*Cela va monter un conteneur backend temporaire, exécuter les tests et nettoyer ensuite.*

---

## 🛠 Stack de Test

| Outil | Rôle |
|-------|------|
| **Jest** | Framework de test (Runner, Assertions, Mocking). |
| **Supertest** | Bibliothèque pour tester les requêtes HTTP (API REST). |
| **ts-jest** | Permet d'exécuter les tests TypeScript directement. |

## 📂 Structure des Tests (`backend/src/tests/`)

| Fichier | Description |
|---------|-------------|
| `sanity.test.ts` | **Smoke Test**. Vérifie juste que Jest fonctionne (1+1=2) et que le serveur démarre. |
| `auth.test.ts` | **Tests d'intégration**. Vérifie le flux complet d'inscription (`/register`) et de connexion (`/login`). |

## 📝 Exemple de Test

Voici comment est structuré un test d'API classique avec Supertest :

```typescript
import request from "supertest";
import app from "../index";

describe("POST /api/auth/register", () => {
  it("devrait créer un nouvel utilisateur", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({
        email: "test@example.com",
        password: "password123",
        name: "Test User"
      });
    
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("token");
  });
});
```

## ➕ Ajouter un nouveau test

1.  Créez un fichier `monfeature.test.ts` dans `backend/src/tests/`.
2.  Importez `supertest` et `app`.
3.  Écrivez vos blocs `describe` et `it`.
4.  Relancez `make test_unit`.
