# 🎨 Documentation Frontend

Cette documentation décrit l'architecture et le fonctionnement du frontend React.

## 🏗 Stack Technique

| Technologie | Usage |
|-------------|-------|
| **React 18** | Bibliothèque UI avec Hooks |
| **Vite** | Build tool ultra-rapide |
| **TypeScript** | Typage statique robuste |
| **CSS Modules** | Styles scopés et variables CSS pour le theming |
| **Axios/Fetch** | Communication API |

## 📐 Architecture (`web/src`)

```
src/
├── components/       # Blocs UI réutilisables
│   ├── NewsList.tsx  # Affichage principal + Filtres
│   ├── Widgets/      # Widgets (Crypto, Météo...)
│   └── ...
├── types/           # Interfaces TypeScript partagées
├── api.ts           # Client API centralisé
├── App.tsx          # Point d'entrée + Routing basique
└── index.css        # Styles globaux + Thèmes
```

## 📱 Responsivité & Layout

L'application utilise un layout **Grid CSS** adaptatif :

1.  **Desktop** : Grid configurable par l'utilisateur (de 1 à 8 colonnes).
2.  **Tablette** (< 1024px) : Maximum 3 colonnes forcées.
3.  **Mobile** (< 640px) : 
    - 1 seule colonne forcée.
    - La **Toolbar** passe en affichage vertical.
    - Le **Header** empile le logo et le profil.
    - Les **Modales** (ex: profil) sont centrées et "dimmées".

## 🧩 Composants Clés

### `NewsList.tsx`
Cœur de l'application. Gère :
- **État local** : `news`, `page`, `loading`, `filters`.
- **Filtres** : Catégorie, Source, Recherche.
- **Pagination** : Naviguer page par page.
- **Layout Dynamique** : Calcule la taille des images selon le nombre de colonnes.

### `ProfileBar.tsx`
Gestion de l'utilisateur :
- Affiche l'avatar.
- Ouvre une modale pour modifier profil/password.
- Gère l'upload d'avatar (vers backend `multer`).

## 🛠 Commandes Utiles

```bash
# Lancer le serveur de dev
npm run dev

# Typer check
npm run type-check

# Builder pour la prod
npm run build
```
