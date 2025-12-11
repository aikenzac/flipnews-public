# 🎓 Planification de Déploiement (Objectif Soutenance)

Ce document trace la route pour la mise en ligne de **FlipNews** en vue du rendu final et de la soutenance. L'objectif est de montrer que nous maîtrisons la chaîne de déploiement (DevOps) et d'avoir une URL fonctionnelle à présenter au jury.

---

## 🛠 1. Stack Technique Visée

L'idée est de rester sur ce qu'on a appris en cours tout en poussant un peu plus loin pour les points bonus.

| Module | Choix Technique | Pourquoi ? |
| :--- | :--- | :--- |
| **Frontend** | React + Vite | C'est rapide et c'est ce qu'on utilise en dev. On va build le statique (`npm run build`). |
| **Backend** | Node.js / Express | Simple à déployer. |
| **BDD** | PostgreSQL | Plus robuste que SQLite, standard dans l'industrie. |
| **Docker** | Docker Compose | **Obligatoire pour le projet**. Permet de tout lancer d'un coup sur le serveur. |

---

## ☁️ 2. Hébergement & Infrastructure

On ne vise pas la performance industrielle pour des milliers de clients, mais quelque chose de stable pour la démo.

### Option privilégiée : VPS (Virtual Private Server)
On compte prendre un petit VPS pas cher (type OVH kimsufi ou l'offre GitHub Student Pack avec DigitalOcean/Azure) pour avoir un accès **Linux complet** (SSH).

*   **OS** : Ubuntu ou Debian (car on est à l'aise avec les commandes `apt` et la gestion des droits).
*   **Ressources visées** : 2 vCPU / 4 Go RAM (le minimum pour faire tourner les conteneurs Docker sans que ça swap trop).

### Pourquoi pas Vercel/Netlify ?
C'est super pour le front, mais comme on a un backend custom et une base de données avec Docker, un VPS nous permet de tout gérer au même endroit et de montrer nos compétences en **administration système** (configurer Nginx, pare-feu, etc.).

---

## � 3. Stratégie Docker & Déploiement

Le but est d'avoir un fichier `docker-compose.prod.yml` propre.

1.  **Frontend** :
    *   On ne va pas utiliser le serveur de dev (Vite).
    *   On va créer une image Docker qui utilise **Nginx** (super léger) pour servir les fichiers compilés.
    *   *Intérêt pédago* : Apprendre le "Multi-stage build".
2.  **Backend** :
    *   Image Node classique.
3.  **Base de données** :
    *   Image officielle Postgres.
    *   **Important** : Bien configurer le volume docker (`-v`) pour ne pas perdre les données si on redémarre le conteneur pendant la démo.

---

## 🌐 4. Domaine & Accès

Pour la classe, l'idéal est d'avoir une "vraie" URL et pas juste une IP.

*   **Nom de domaine** : On va essayer de trouver un `.tech` ou `.me` pas cher (ou via le GitHub Student Pack). Ex: `flipnews-project.tech`.
*   **SSL (Cadenas vert)** : C'est un gros plus pour la note. On va essayer de mettre en place **LetsEncrypt** (via Certbot ou Traefik) pour avoir du HTTPS. Ça montre qu'on sait sécuriser les échanges.

---

## 💾 5. Sauvegarde (Au cas où...)

Comme c'est un projet scolaire, on n'a pas besoin de rétention sur 10 ans.

*   **Plan** : Faire un script simple (`dump.sh`) qu'on lance à la main avant de faire des grosses modifs, pour pouvoir restaurer la base si on casse tout la veille de la soutenance.

---

## 🗓️ 6. Pipeline CI/CD (Bonus)

Si on a le temps, on aimerait mettre en place une GitHub Action simple :

1.  Quand on push sur `main`.
2.  Ça lance les tests (`make test_unit`).
3.  Si ça passe, on est contents (badge vert sur le repo).

*(Le déploiement automatique sur le serveur serait le top, mais déjà l'intégration continue validerait la qualité du code).*

---

> [!NOTE]
> **En résumé pour le Jury**
> *   Projet entièrement conteneurisé 🐳.
> *   Accessible via une URL publique sécurisée 🔒.
> *   Architecture propre séparant le front, le back et la data.
> *   Prêt pour une "mise en production" réelle.
