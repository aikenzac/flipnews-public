# Documentation Backend - FlipNews

## Architecture
Le backend est construit avec **Node.js** et **Express**.
L'architecture suit une organisation classique par couches :
- `routes/` : Définition des endpoints API.
- `middleware/` : Gestion de l'authentification (JWT).
- `services/` : Logique métier complexe (ex: Seeder, RSS Parser).
- `db.ts` : Instance Prisma (ORM).

## Base de Données (SQLite)
Nous utilisons **SQLite** pour la persistance, gérée par **Prisma**.
Fichier de schéma : `prisma/schema.prisma`.

### Modèles Principaux
- **User** : Utilisateurs de l'application (champs: email, password, role, etc.).
- **Source** : Flux RSS ajoutés par les utilisateurs ou par défaut.
- **Favorite** : Articles mis en favoris par les utilisateurs.

## Authentification
- **JWT (JSON Web Tokens)** : Utilisé pour sécuriser les routes.
- Le token est généré au login/register et doit être passé dans le header `Authorization: Bearer <token>`.
- Middleware `auth` (`src/middleware/auth.ts`) vérifie la validité du token.

## API Endpoints
### Auth
- `POST /api/auth/register` : Inscription
- `POST /api/auth/login` : Connexion
- `GET /api/auth/me` : Profil courant
- `PUT /api/auth/profile` : Mise à jour profil
- `POST /api/auth/avatar` : Upload avatar

### News
- `GET /api/news` : Recherche et agrégation d'articles RSS.

### Sources
- `GET /api/sources` : Liste des sources.
- `POST /api/sources` : Ajouter une source.
- `DELETE /api/sources/:id` : Supprimer une source.

### Favoris
- `GET /api/favorites` : Liste des favoris.
- `POST /api/favorites` : Ajouter un favori.
- `DELETE /api/favorites/:id` : Supprimer un favori.

### Admin
- `GET /api/admin/stats` : Statistiques globales.
- `GET /api/admin/users` : Liste des utilisateurs.
- `GET /api/admin/sources` : Liste de toutes les sources.
