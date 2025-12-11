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
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)

- CSS Modules & Variables
- Fetch API

### **Backend**
![NodeJS](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)
![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-07405E?style=for-the-badge&logo=sqlite&logoColor=white)

- **Auth** : JWT + BCrypt
- **Parsing** : rss-parser
- **Upload** : Multer

### **DevOps**
![Docker](https://img.shields.io/badge/Docker-2CA5E0?style=for-the-badge&logo=docker&logoColor=white)

---

# 🧩 Fonctionnalités

## 👤 Utilisateur
- **Authentification** (Inscription/Connexion) sécurisée.
- **Profil** : Modification nom/email/password.
- **Avatar** : Upload et crop d'image de profil.

## 📰 Fil d'Actualité
- **Agrégation** : Récupération multi-sources RSS en temps réel.
- **Filtrage** : Par Catégorie (Tech, Sport...) et par Source.
- **Recherche** : Instantanée sur les titres.
- **Pagination & Tri** : Contrôle du nombre d'articles et de l'ordre.
- **Layout Dynamique** : Grille modifiable (1 à 8 colonnes) avec redimensionnement auto.

## 📱 Widgets & Dashboard
- **Météo** (OpenMeteo).
- **Crypto** (Bitcoin, Ethereum, Solana).
- **Pomodoro** (Minuteur de focus).
- **Horloge** temps réel.

## 🎨 Personnalisation
- **6 Thèmes** inclus (Dark, Light, Retro, Neon 80s...).
- **Interface Responsive** (Mobile, Tablette, Desktop).


---

# 📚 Documentation Complète

Consultez le dossier `/docs` pour les détails techniques :

- [Frontend & UI](docs/frontend.md)
- [Backend API](docs/backend.md)
- [Base de Données](docs/database.md)
- [Système de Widgets](docs/widgets.md)
- [Thèmes CSS](docs/theme.md)
- [Tests Unitaires](docs/tests.md)
- [Architecture](docs/architecture.md)
