
# 🔎 Barre de Recherche — Fonctionnement & Debug

La recherche FlipNews est **100% backend**.  
L’UI se contente d’envoyer un paramètre `search`.

---

# 🔄 Pipeline Search


Frontend input
↓
Debounce 300ms
↓
GET /api/news?search=mot
↓
Backend filtre par :

titre

description

source
↓
Retour JSON filtré


---

# 🧪 Vérifier que la recherche fonctionne

## 1️⃣ Vérifier l'appel frontend
Dans DevTools :



Network → news?search=...


## 2️⃣ Vérifier réception backend

Dans route `/api/news` :

```ts
console.log("search:", req.query.search)

3️⃣ Vérifier le filtre backend
items.filter(item =>
   item.title.toLowerCase().includes(q) ||
   item.description.toLowerCase().includes(q)
)