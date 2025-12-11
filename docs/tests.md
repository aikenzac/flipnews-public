# 🧪 Documentation des Tests

FlipNews intègre une suite de tests unitaires pour assurer la stabilité de la logique métier du backend.

## 🚀 Commandes du projet

### Lancer les tests (`make test_unit`)
Cette commande lance la suite de tests définie avec **Jest** à l'intérieur du conteneur backend.

```bash
make test_unit
```
**Ce qui est testé :**
1.  **Logique Métier** : Le filtrage des actualités (`newsFilter`).
2.  **Utilitaires** : Le bon fonctionnement des outils de sécurité (`bcrypt`, `jwt`).
3.  **Sanity Check** : Vérification que l'environnement de test démarre correctement.

### Lancer le projet (`make start`)
Cette commande démarre l'ensemble de l'application (Backend, Frontend, Base de données) via Docker. **Elle ne lance pas les tests.**

```bash
make start
```

---

## 🛠 Stack de Test

| Outil | Rôle |
|-------|------|
| **Jest** | Framework de test principal (Runner, Assertions, Mocking). |
| **ts-jest** | Permet d'exécuter les tests TypeScript directement. |

*(Note : L'intégration de `supertest` pour les tests d'API est prévue pour une future itération.)*

## 📂 Structure des Tests (`backend/src/tests/` et `__tests__`)

| Fichier | Description |
|---------|-------------|
| `backend/src/tests/sanity.test.ts` | **Smoke Test**. Vérifie juste que Jest fonctionne (1+1=2) et que l'environnement est sain. |
| `backend/src/tests/auth.test.ts` | **Tests d'utilitaires**. Vérifie le chiffrement des mots de passe et la génération de tokens. |
| `backend/src/__tests__/newsFilter.test.ts` | **Test Unitaire Métier**. Vérifie que le filtrage des articles par titre ou source fonctionne correctement. |

## 📝 Exemple de Test (Filtrage)

Voici un exemple réel tiré du projet (`newsFilter.test.ts`) :

```typescript
test("filtre sur le titre", () => {
  const res = filterArticles(data, "politique");
  expect(res).toHaveLength(1);
  expect(res[0].title).toContain("Politique");
});
```

## ➕ Ajouter un nouveau test

1.  Créez un fichier `.test.ts` dans `backend/src/__tests__/`.
2.  Écrivez vos tests avec la syntaxe `describe` et `it` (ou `test`).
3.  Relancez `make test_unit`.
