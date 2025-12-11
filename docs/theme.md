# 🎨 Documentation Thèmes

FlipNews intègre un moteur de thèmes puissant basé sur les **Variables CSS**.

## 🌈 Fonctionnement

Les thèmes sont définis dans `web/src/index.css`. Chaque thème est un attribut data sur la racine `:root[data-theme="nom"]`.

### Variables Clés

| Variable | Rôle |
|----------|------|
| `--bg` | Couleur de fond globale (body) |
| `--bg-card` | Fond des cartes et widgets (souvent blanc ou gris foncé) |
| `--primary` | Couleur d'accentuation (boutons, liens) |
| `--text` | Couleur du texte principal |

## 🖌 Liste des Thèmes

1.  **Clair (`light`)** : Classique, fond gris clair, cartes blanches.
2.  **Sombre (`dark`)** : Fond bleu nuit profond, contrastes adaptés.
3.  **Pastel (`pastel`)** : Nuances douces de rose et violet.
4.  **Rétro (`retro`)** : Sépia, jaune vieilli, police marron.
5.  **Années 80 (`eighty`)** : Vif, dégradés Neon, fond sombre spatial.
6.  **Moderne (`modern`)** : Style "Glassmorphism" avec flou et transparences.

## 🛠 Ajouter un thème

Pour ajouter un thème, éditez `index.css` :

```css
:root[data-theme="mon-theme"] {
  --bg: #ff0000;
  --text: #ffffff;
  /* ... définir toutes les variables */
}
```

Puis ajoutez-le dans la liste `THEMES` du fichier `ThemeToggle.tsx`.
