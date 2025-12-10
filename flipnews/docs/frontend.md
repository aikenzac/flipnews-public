# Documentation Frontend - FlipNews

## Architecture
Le frontend est une Single Page Application (SPA) construite avec **React** (Vite + TypeScript).

## Structure des Dossiers (`web/src`)
- `components/` : Composants UI réutilisables (NewsList, ProfileBar, Widgets...).
- `types/` : Définitions TypeScript partagées (User, etc.).
- `api.ts` : Centralisation des appels API vers le backend.
- `App.tsx` : Composant racine, gestion du routing (via état simple pour l'instant) et du layout.

## Fonctionnalités Clés
### Gestion de l'Authentification
- Le token JWT est stocké dans le `localStorage`.
- L'état `auth` dans `App.tsx` pilote l'affichage (Login vs App).

### Affichage des News
- `NewsList.tsx` récupère les articles depuis l'API backend.
- Supporte le tri (date, titre) et le filtrage par source.

### Widgets
- **Météo** : `WeatherWidget.tsx` (API OpenMeteo).
- **Horloge** : `ClockWidget.tsx`.

### Administration
- `AdminDashboard.tsx` : Interface réservée aux utilisateurs ayant le rôle `ADMIN`.
- Permet de voir les stats, gérer les utilisateurs et modérer les sources.

## Styles
- CSS pur (`index.css`) avec utilisation de variables CSS pour le thème (Clair/Sombre).
- Design responsive "Glassmorphism".
