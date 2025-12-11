# 🧩 Documentation Widgets

Les widgets sont des mini-applications intégrées au Dashboard du frontend.

## 📦 Liste des Widgets

| Widget | Fichier | Description | API Utilisée |
|--------|---------|-------------|--------------|
| **Météo** | `WeatherWidget.tsx` | Affiche température et condition | OpenMeteo (Gratuit) |
| **Horloge** | `ClockWidget.tsx` | Heure et Date temps réel | `setInterval` JS |
| **Crypto** | `CryptoWidget.tsx` | Prix BTC/ETH/SOL | CoinGecko (Public) |
| **Pomodoro** | `PomodoroWidget.tsx` | Minuteur Focus (25min) | État local React |

## 🛠 Comment créer un Widget ?

1.  **Créer le composant** dans `web/src/components/MyWidget.tsx`.
2.  **Styler** le composant avec la classe `.widget` pour hériter du style (fond, ombre, arrondi).
3.  **Importer** et ajouter le widget dans `App.tsx` dans la `div.widgets-container`.

### Exemple de structure

```tsx
export default function HelloWidget() {
  return (
    <div className="widget hello-widget">
      <h3>Bonjour 👋</h3>
      <p>Ceci est un nouveau widget.</p>
    </div>
  );
}
```
