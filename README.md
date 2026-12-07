# 🚀 MERN Stack - Séance 9 Finale : Google Gemini AI & Cloud Deployment

Application Full-Stack MERN avec intégration de **Google Gemini AI** (Free Tier) pour la génération automatique de contenu et le résumé d'articles, déployée sur MongoDB Atlas, Render et Vercel.

## 📋 Fonctionnalités

### ✨ Frontend (React + Redux Toolkit + React Router)
- 🔐 Authentification JWT avec Redux Toolkit (`authSlice`)
- 📝 CRUD Articles (Création, Liste, Détail)
- 🤖 **Génération de brouillon avec Gemini AI** (bouton violet dans ArticleCreate)
- 📊 **Résumé en 3 points clés** avec estimation du temps de lecture (ArticleDetail)
- 🎨 Navigation SPA sans rechargement (React Router)
- 🛡️ Routes protégées (`ProtectedRoute.jsx`)

### ⚙️ Backend (Express + MongoDB/Mongoose + JWT)
- 🔒 Architecture BFF (Backend-for-Frontend) pour protéger la clé Gemini
- 🧠 **Prompts structurés en 5 piliers** (ROLE, PUBLIC, FORMAT, TÂCHE, SÉCURITÉ)
- 🔑 Middleware JWT (`protect`) pour sécuriser les endpoints IA
- 📡 Routes IA : `POST /api/ai/draft` (JWT requis) et `POST /api/ai/summarize`
- ✅ Sonde de santé : `GET /api/health`
- 🌍 CORS configuré avec liste blanche dynamique

## 🛠️ Installation Locale

### Prérequis
- Node.js 18+ et npm
- Git

### Étapes

1. **Cloner le projet**
   ```bash
   git clone https://github.com/RihemBenTekaya/mern-gemini-portail.git
   cd mern-gemini-portail
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Configurer les variables d'environnement**
   ```bash
   cp .env.example .env
   ```
   
   Éditez `.env` et ajoutez votre clé Gemini :
   ```env
   GEMINI_API_KEY=AIzaSy...  # Obtenez-la sur https://aistudio.google.com/apikey
   GEMINI_MODEL=gemini-3.5-flash-lite
   MONGO_URI=                 # Optionnel (laissez vide pour mode mémoire)
   JWT_SECRET=polytech_mern_2026_secret_key
   CORS_ORIGINS=http://localhost:5173
   ```

4. **Lancer l'application (2 terminaux)**
   
   **Terminal 1 - Serveur Express (port 5000) :**
   ```bash
   npm run server
   ```
   
   **Terminal 2 - Client React Vite (port 5173) :**
   ```bash
   npm run dev
   ```

5. **Tester l'application**
   - Ouvrez http://localhost:5173
   - Connectez-vous avec : `etudiant@polytecsousse.tn` / `mern2026`
   - Allez sur **+ Publier (IA)** → Testez "Générer brouillon (Gemini)"

## ☁️ Déploiement Cloud (Production)

### Phase A : GitHub
```bash
git init
git add .
git commit -m "MERN Final with Gemini AI"
git branch -M main
git remote add origin https://github.com/RihemBenTekaya/YOUR_REPO.git
git push -u origin main
```

### Phase B : MongoDB Atlas (Base de Données)
1. Créer un compte gratuit sur https://www.mongodb.com/cloud/atlas
2. Créer un cluster **M0 Free** (région Frankfurt/Paris)
3. **Database Access** → Créer un utilisateur (ex: `polytech_user`)
4. **Network Access** → Autoriser `0.0.0.0/0` (pour Render)
5. **Connect** → Drivers → Copier l'URI de connexion :
   ```
   mongodb+srv://polytech_user:MOT_DE_PASSE@cluster0...mongodb.net/mern_blog
   ```

### Phase C : Render (Backend API Express)
1. Aller sur https://render.com → **New + → Web Service**
2. Connecter votre dépôt GitHub
3. Configuration :
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `node server/server.js`
   - **Instance Type:** Free

4. **Environment Variables** (cliquer sur "Add Environment Variable") :
   ```
   MONGO_URI=mongodb+srv://polytech_user:PASSWORD@cluster0...
   JWT_SECRET=polytech_sousse_jwt_2026_prod
   GEMINI_API_KEY=AIzaSy...
   CORS_ORIGINS=http://localhost:5173
   ```

5. Cliquer **Deploy Web Service**
6. Une fois "Live", noter l'URL : `https://YOUR-APP.onrender.com`
7. Tester : `https://YOUR-APP.onrender.com/api/health` → doit retourner 200 OK

### Phase D : Vercel (Frontend React)
1. Aller sur https://vercel.com → **Add New... → Project**
2. Importer votre dépôt GitHub
3. Configuration auto-détectée :
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`

4. **Environment Variables** :
   ```
   VITE_API_URL=https://YOUR-APP.onrender.com/api
   ```

5. Cliquer **Deploy**
6. Copier l'URL Vercel : `https://YOUR-APP.vercel.app`

7. **⚠️ IMPORTANT - Mettre à jour CORS sur Render** :
   - Retourner sur Render → Environment
   - Modifier `CORS_ORIGINS` :
     ```
     http://localhost:5173,https://YOUR-APP.vercel.app
     ```
   - Save Changes (redéploiement automatique ~30s)

### ✅ Test Final
1. Ouvrir `https://YOUR-APP.vercel.app`
2. Se connecter
3. Aller sur `/nouveau` et appuyer sur **F5** → aucune erreur 404 (grâce à `vercel.json`)
4. Cliquer "Générer brouillon (Gemini)" → le texte apparaît
5. Publier → Consulter l'article → "Résumer en 3 points clés"

## 🔒 Sécurité

- ✅ Clé Gemini **jamais exposée** au navigateur (architecture BFF)
- ✅ `.env` dans `.gitignore` (jamais pushed sur GitHub)
- ✅ JWT vérifié par middleware `protect` sur `/api/ai/draft`
- ✅ CORS strict avec liste blanche
- ✅ Prompts structurés avec balises `<sujet>` contre le Prompt Injection

## 📚 Structure du Projet

```
mon-portail-router-starter/
├── server/
│   ├── middleware/
│   │   └── authMiddleware.js      # Middleware JWT protect
│   ├── routes/
│   │   ├── authRoutes.js          # POST /api/auth/login
│   │   └── aiRoutes.js            # POST /api/ai/draft & /summarize
│   ├── services/
│   │   └── geminiService.js       # Prompts structurés (5 piliers)
│   └── server.js                  # Express + CORS + Health Check
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── ProtectedRoute.jsx     # HOC pour routes protégées
│   ├── layouts/
│   │   └── RootLayout.jsx         # Layout avec Outlet
│   ├── pages/
│   │   ├── Accueil.jsx
│   │   ├── APropos.jsx
│   │   ├── Login.jsx
│   │   ├── ArticleList.jsx
│   │   ├── ArticleDetail.jsx      # Résumé IA en 3 points
│   │   ├── ArticleCreate.jsx      # Génération brouillon IA
│   │   └── NotFound.jsx
│   ├── redux/
│   │   ├── store.js               # Redux store
│   │   └── authSlice.js           # État auth (token, user)
│   ├── services/
│   │   └── api.js                 # Axios + intercepteur Bearer
│   ├── App.jsx                    # Routes React Router
│   ├── main.jsx                   # Point d'entrée
│   └── index.css
├── .env.example                   # Template des variables
├── .gitignore                     # .env, node_modules, dist
├── vercel.json                    # Réécriture SPA (anti-404 F5)
├── vite.config.js
└── package.json
```

## 🧪 Architecture Technique

### Prompts Structurés (5 Piliers)
Chaque appel à Gemini suit cette structure dans `geminiService.js` :

| Pilier | Contenu | SDK Field |
|--------|---------|-----------|
| **ROLE** | "Agis en tant qu'ingénieur logiciel senior MERN..." | `system_instruction` |
| **PUBLIC** | "Étudiants ingénieurs et développeurs Full-Stack" | `system_instruction` |
| **FORMAT** | "3 paragraphes, 90-130 mots, texte brut sans Markdown" | `system_instruction` |
| **TÂCHE** | "Rédige un brouillon d'article technique sur..." | `input` |
| **SÉCURITÉ** | Balises `<sujet>${titre}</sujet>` + règle anti-injection | `system_instruction + input` |

### Flux BFF Sécurisé
```
React (ArticleCreate.jsx)
  → POST /api/ai/draft { titre } + Bearer token
    → Express (aiRoutes.js)
      → Middleware protect (vérifie JWT)
        → geminiService.js (lit process.env.GEMINI_API_KEY)
          → Google Gemini API (gemini-3.5-flash-lite Free Tier)
            → Réponse JSON { brouillon }
              → setContenu(brouillon)
                → <textarea> pré-rempli
```

## 🎓 Travaux Pratiques Réalisés

### ✅ Séance 7 : React Router + Axios
- Navigation SPA avec `<BrowserRouter>`, `<Routes>`, `<Route>`
- Layouts avec `<Outlet>`
- Communication Front/Back avec Axios

### ✅ Séance 8 : Redux Toolkit + JWT
- État global avec `authSlice` (token, user, login, logout)
- Intercepteur Axios pour Bearer token automatique
- Middleware Express `protect` avec `jwt.verify`
- Routes protégées côté React (`ProtectedRoute.jsx`)

### ✅ Séance 9 : Gemini AI + Déploiement Cloud
- Architecture BFF pour protéger les clés API
- Prompts structurés en 5 piliers (ROLE, PUBLIC, FORMAT, TÂCHE, SÉCURITÉ)
- Génération de contenu et résumé JSON structuré
- Déploiement multi-cloud (Atlas, Render, Vercel)

## 📊 Technologies Utilisées

**Frontend:**
- ⚛️ React 18 + Vite
- 🗺️ React Router 6
- 🔄 Redux Toolkit (@reduxjs/toolkit)
- 📡 Axios + Intercepteurs

**Backend:**
- 🟢 Node.js + Express
- 🍃 MongoDB + Mongoose
- 🔐 JWT (jsonwebtoken)
- 🤖 Google Gemini AI (@google/genai)

**DevOps:**
- 🌐 Vercel (CDN Edge)
- 🚀 Render (Node PaaS)
- 🗄️ MongoDB Atlas (M0 Free)
- 🔧 Git + GitHub

## 🐛 Diagnostic des Erreurs Communes

| Erreur | Cause | Solution |
|--------|-------|----------|
| 404 NOT_FOUND sur F5 (Vercel) | Pas de réécriture SPA | Vérifier `vercel.json` avec `rewrites` |
| CORS blocked Vercel ↔ Render | URL Vercel absente de `CORS_ORIGINS` | Ajouter URL complète (sans slash final) sur Render |
| HTTP 401 sur `/api/ai/draft` | Utilisateur non connecté | Se connecter d'abord (`/login`) |
| 502 Bad Gateway (Render) | Port fixe au lieu de `process.env.PORT` | Utiliser `process.env.PORT \|\| 5000` |
| Clé API exposée sur GitHub | `.env` pas dans `.gitignore` | Révoquer la clé, ajouter `.env` à `.gitignore` |

## 👨‍💻 Auteur

**Rihem Ben Tekaya**  
École Polytechnique de Sousse - 5ème Année Ingénieur  
Cours MERN Stack - Dr. Abdelweheb GUEDDES - 2026-2027

## 📝 Licence

Projet académique - École Polytechnique de Sousse

---

**🎉 Projet Final MERN Stack Complété avec Succès !**

Pour toute question sur le déploiement ou l'intégration Gemini, consulter les logs Render/Vercel ou tester `/api/health`.
