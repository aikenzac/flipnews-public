# 📅 Planning & Roadmap - FlipNews

Voici la feuille de route étendue sur **6 Sprints**.
Chaque Sprint contient rigoureusement **2 Fonctionnalités Majeures** et **4 Fonctionnalités Mineures**.

---

## 🏃 Sprint 1 : Expérience de Lecture & Personnalisation
*Focus : Améliorer le confort immédiat de l'utilisateur.*

### 🌟 Majeurs
1.  **Mode "Lecture Zen"** :
    - Extraction du contenu propre (sans pub).
    - Affichage modale ou plein écran.
2.  **Dashboard Personnalisable (Drag & Drop)** :
    - Déplacer/Redimensionner les widgets.
    - Persistance de la configuration.

### 🛠 Mineurs
1.  **Raccourcis Clavier** : Navigation (`J`/`K`), Favori (`F`), Fermer (`Esc`).
2.  **Temps de lecture estimé** : Basé sur le nombre de mots (ex: "3 min").
3.  **Indicateur "Lû / Non lû"** : Distinction visuelle (grisé) pour les articles ouverts.
4.  **Partage Social Rapide** : Boutons "Copier le lien", LinkedIn, Twitter au survol.

---

## 🧠 Sprint 2 : Intelligence Artificielle & Contenu
*Focus : Enrichir et trier l'information automatiquement.*

### 🌟 Majeurs
1.  **Résumés IA** :
    - Appel API (Mistral/OpenAI) pour 3 points clés par article.
2.  **Classification Automatique** :
    - Auto-tagging des articles (ex: #Tech, #Politique) via analyse de mots-clés.

### 🛠 Mineurs
1.  **Analyse de Sentiment** : Smiley (Content/Pas content) à côté du titre selon le ton.
2.  **Thèmes Saisonniers Auto** : Le site change de look à Noël/Halloween/Pâques.
3.  **Tri par Popularité** : Compteur de vues interne pour trier les articles "Hot".
4.  **Suggestion de Sources** : Proposer des flux RSS pertinents lors de l'ajout (annuaire).

---

## 🔔 Sprint 3 : Engagement & Rétention
*Focus : Faire revenir l'utilisateur quotidiennement.*

### 🌟 Majeurs
1.  **Notifications Push Web** :
    - Alerte navigateur pour mots-clés surveillés ou Breaking News.
2.  **Moteur de Recherche Avancé** :
    - Opérateurs booléens (AND, OR), filtres date précis, recherche par auteur.

### 🛠 Mineurs
1.  **Liste "À lire plus tard"** : Distinction temporaire vs Favoris (permanent).
2.  **Historique de Navigation** : Page "Récemment consultés" avec date.
3.  **Statistiques de Lecture** : Graphiques simples (Articles lus par jour).
4.  **Widget "Citation du jour"** : Petit widget sympa pour combler le dashboard.

---

## 🌍 Sprint 4 : Communauté & Interaction
*Focus : Créer du lien entre les utilisateurs.*

### 🌟 Majeurs
1.  **Espace Commentaires** :
    - Discussions sous les articles (entre membres FlipNews).
2.  **Profil Public Partageable** :
    - URL unique (flipnews.com/u/pseudo) montrant sa veille et ses favoris.

### 🛠 Mineurs
1.  **Système de Réactions** : Boutons "J'aime", "Intéressant", "Fake News" sur les articles.
2.  **Badges Utilisateur** : Gamification (ex: "Grand Lecteur", "Explorateur").
3.  **Signalement de Contenu** : Signaler un flux RSS cassé ou inapproprié.
4.  **Widget "Top Utilisateurs"** : Classement des plus gros lecteurs de la semaine.

---

## 🎧 Sprint 5 : Multimédia & Internationalisation
*Focus : S'ouvrir aux nouveaux formats et langues.*

### 🌟 Majeurs
1.  **Support Multi-langue (i18n)** :
    - Traductions interface (FR, EN, ES, DE).
2.  **Lecteur Podcast & Audio RSS** :
    - Détecter les flux Podcasts et afficher un player audio persistant.

### 🛠 Mineurs
1.  **Mode "Dyslexie"** : Police OpenDyslexic et contrastes adaptés (Accessibilité).
2.  **Détection de Langue** : Drapeau automatique sur l'article selon sa langue.
3.  **Widget Vidéo** : Lecture YouTube in-app pour les flux RSS vidéo.
4.  **Contrôle Vitesse** : x1.5 / x2 pour le lecteur audio/vidéo.

---

## 🛡️ Sprint 6 : Power User & Sécurité
*Focus : Fonctionnalités expertes et protection.*

### 🌟 Majeurs
1.  **Double Authentification (2FA)** :
    - Sécuriser le compte via TOTP (Apps Authenticator).
2.  **Système d'Archives (Offline)** :
    - Sauvegarder le contenu des favoris en local (Markdown/HTML) pour lecture hors-ligne.

### 🛠 Mineurs
1.  **Export GDPR Complet** : Télécharger un ZIP de toutes ses données (JSON + Avatars).
2.  **Import / Export OPML** : Migration facile depuis Feedly/Inoreader.
3.  **Gestionnaire de Sessions** : Voir et déconnecter les appareils connectés à distance.
4.  **Éditeur de Thème CSS** : Champ "Custom CSS" pour les utilisateurs experts.
