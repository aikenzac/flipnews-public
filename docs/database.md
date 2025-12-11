# 🗄️ Documentation Base de Données

Le projet utilise **SQLite** en développement (facilement portable vers PostgreSQL) géré par l'ORM **Prisma**.

## 📊 Schéma de Données (`schema.prisma`)

```mermaid
erDiagram
    User ||--o{ Favorite : has
    User ||--o{ Source : created
    
    User {
        String id PK
        String email
        String name
        String password
        String role
        String avatarUrl
    }

    Source {
        String id PK
        String name
        String url
        String category "New"
        Boolean enabled
        String userId FK
    }

    Favorite {
        String id PK
        String title
        String url
        String userId FK
    }
```

## 🛠 Utilisation de Prisma

Prisma est notre couche d'abstraction pour la base de données. Il gère les migrations et le typage.

### Commandes Essentielles

| Commande | Description |
|----------|-------------|
| `npx prisma generate` | Génère le client TypeScript après modif du schéma |
| `npx prisma migrate dev` | Crée une migration SQL et l'applique (Dev) |
| `npx prisma studio` | Ouvre une interface web pour explorer la BDD |
| `npx prisma db seed` | Remplit la BDD avec les données initiales |

### Comment tester la BDD ?
Nous utilisons des fichiers de **tests d'intégration** (`backend/src/tests/`) qui intègrent une BDD SQLite en mémoire ou un fichier de test.

Exemple de test (`auth.test.ts`) :
```typescript
// Le test crée un User via PrismaClient
const user = await prisma.user.create({ ... });
expect(user.email).toBe("test@test.com");
```
Pour lancer les tests : `npm test` dans le dossier `backend`.
