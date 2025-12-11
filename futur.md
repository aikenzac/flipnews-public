# 🚀 Plan de Mise en Production - FlipNews

Ce document détaille la stratégie technique pour le déploiement de l'application **FlipNews** en environnement de production. L'objectif est de garantir performance, sécurité et maintenabilité.

---

## 🏗️ 1. Stack Technique de Production

L'application repose sur une architecture conteneurisée moderne.

| Couche | Technologie | Rôle |
| :--- | :--- | :--- |
| **Frontend** | **React 18 + Vite** | Interface utilisateur (SPA). Servi via Nginx ou Caddy en prod. |
| **Backend** | **Node.js + Express (TS)** | API RESTful, gestion de la logique métier. |
| **Base de données** | **PostgreSQL 16** | Stockage relationnel persistant (via Docker Volume). |
| **ORM** | **Prisma** | Interface type-safe avec la base de données. |
| **Proxy** | **Traefik / Nginx** | Gestion SSL, routing et load balancing. |

---

## ☁️ 2. Infrastructure & Hébergement

### 🖥️ Serveur Privé Virtuel (VPS)
Pour un contrôle total sur Docker et les coûts, l'usage d'un VPS Linux est recommandé plutôt que du PaaS (Platform as a Service).

*   **Fournisseurs recommandés** : Hetzner (Cloud), OVHPublic Cloud, ou DigitalOcean.
*   **Système d'exploitation** : Ubuntu 22.04 LTS ou Debian 12 (Bookworm).

### ⚙️ Dimensionnement Recommandé
Pour supporter FlipNews avec ~500-1000 utilisateurs actifs quotidiens :

| Ressource | Minimum Vital | **Recommandé (Confort)** |
| :--- | :--- | :--- |
| **CPU** | 1 vCore | **2 vCores** (gestion des websockets/RSS parsing) |
| **RAM** | 2 Go | **4 Go** (PostgreSQL + Node gourmands) |
| **Espace Disque** | 20 Go SSD | **40 Go NVMe** (Logs, DB, Backups locaux) |
| **Bande passante** | 1 TB/mois | **Illimité / 20 TB** |

---

## 🐳 3. Stratégie Docker & Conteneurs

En production, nous n'utilisons `dev` mode. L'architecture Docker Compose doit évoluer.

### 📦 Conteneurs

1.  **`flipnews-frontend`**
    *   *Build multistage* : Compilation du React (`npm run build`) -> Image finale Nginx Alpine qui sert uniquement les fichiers statiques HTML/JS/CSS.
    *   *Poids estimé* : ~20 Mo.
2.  **`flipnews-backend`**
    *   Image Node.js Alpine optimisée.
    *   Variables d'environnement injectées secrètement.
3.  **`flipnews-db` (Postgres)**
    *   Volume monté sur le disque hôte (`/var/lib/docker/volumes/...`) pour la persistance des données.
4.  **`flipnews-proxy` (Reverse Proxy)**
    *   Point d'entrée unique (Port 80/443).
    *   Gère automatiquement les certificats SSL (HTTPS).

---

## 🌐 4. Domaine & Réseau

### 🏷️ Nom de Domaine
*   **Registrar recommandé** : Porkbun, Namecheap ou Cloudflare (prix coûtant).
*   **Configuration DNS** :
    *   Record `A` (`@`) -> IP du VPS.
    *   Record `CNAME` (`www`) -> `flipnews.com`.
    *   Record `CNAME` (`api`) -> `flipnews.com` (si API sur sous-domaine).

### 🔒 SSL/TLS (HTTPS)
*   Utilisation de **Let's Encrypt** automatisée via Traefik ou Certbot.
*   Renouvellement automatique tous les 60 jours.
*   Redirection forcée HTTP -> HTTPS.

---

## 💾 5. Espace Disque & Sauvegardes

L'espace disque est critique car les logs et la base de données grossissent avec le temps.

### Partitionnement estimé (sur 40 Go)
*   **OS & Système** : 8 Go
*   **Images Docker** : 3 Go
*   **Base de Données (Data)** : 5 Go (prévision 1 an)
*   **Logs** : 2 Go (avec rotation automatique)
*   **Assets Utilisateurs (Uploads)** : 10 Go
*   *Marge de sécurité* : ~12 Go

### 🛡️ Stratégie de Backup
1.  **Backup BDD** : Dump SQL quotidien via script cron (`pg_dump`).
2.  **Stockage distant** : Envoi chiffré des dumps vers stockage objet externe (AWS S3, Scaleway Object Storage) pour survivre au crash du VPS.
3.  **Rétention** : Garder les 7 derniers jours + 1 par semaine sur 1 mois.

---

## 🗓️ 6. CI/CD & Déploiement

Automatisation via **GitHub Actions**.

1.  **Push sur `main`** : Déclenche les tests unitaires (`make test_unit`).
2.  **Build Docker** : Si tests OK, construction des images et push sur Docker Hub ou GHCR (GitHub Container Registry).
3.  **Deploy** : Connexion SSH au VPS, `docker compose pull` et `docker compose up -d`.

---

> [!IMPORTANT]
> **Coût Estimé Mensuel**
> *   VPS : ~6-10 €
> *   Nom de domaine : ~12 € / an
> *   Stockage Backup : ~1 €
>
> **Total : ~10-12 € / mois** pour une infrastructure professionnelle et robuste.
