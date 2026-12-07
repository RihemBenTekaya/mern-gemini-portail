# 🚀 MERN Stack + Google Gemini AI - Full-Stack Application

**MERN Stack Session 9 Final Project** - By Rihem Ben Tekaya  
École Polytechnique de Sousse - 2026-2027

[![Live Demo](https://img.shields.io/badge/demo-live-success)](https://github.com/RihemBenTekaya/mern-gemini-portail)
[![GitHub](https://img.shields.io/badge/github-repository-blue)](https://github.com/RihemBenTekaya/mern-gemini-portail)

## 📋 Table of Contents
- [Features](#-features)
- [Architecture](#-architecture)
- [Technologies](#-technologies)
- [Local Setup](#-local-setup)
- [Cloud Deployment](#-cloud-deployment)
- [API Documentation](#-api-documentation)
- [Security](#-security)

## ✨ Features

### Core Features
- ✅ **React Router SPA** - Multi-page navigation with protected routes
- ✅ **Redux Toolkit** - State management with authSlice
- ✅ **JWT Authentication** - Secure Bearer token with auto-interceptor
- ✅ **Google Gemini AI Integration** - Free Tier `gemini-3.5-flash-lite`
  - 📝 AI-powered article draft generation
  - 🎯 Smart 3-point article summarization with JSON output
  - 🔒 BFF (Backend-for-Frontend) architecture - API key protected server-side

### Technical Highlights
- 🏗️ **Structured AI Prompts** - 5-pillar prompt engineering (ROLE, PUBLIC, FORMAT, TACHE, SECURITE)
- 🛡️ **Security First** - JWT middleware, CORS whitelist, .env secrets protection
- ☁️ **Cloud-Ready** - MongoDB Atlas + Render (API) + Vercel (Frontend)
- 📊 **Health Check** - `/api/health` endpoint for monitoring
- 🔄 **SPA Routing Fix** - `vercel.json` prevents 404 on F5 refresh

## 🏛️ Architecture

```
┌─────────────┐    HTTPS/JWT     ┌──────────────┐    Private    ┌──────────────┐
│   Vercel    │ ───────────────> │    Render    │ ────────────> │ MongoDB      │
│  (React +   │   Bearer Token   │  (Express +  │  MONGO_URI    │ Atlas M0     │
│   Vite)     │                  │   Node.js)   │               │ (Free Tier)  │
└─────────────┘                  └──────────────┘               └──────────────┘
                                        │
                                        │ GEMINI_API_KEY
                                        │ (Server-side only)
                                        ▼
                                 ┌──────────────┐
                                 │ Google       │
                                 │ Gemini AI    │
                                 │ (Free Tier)  │
                                 └──────────────┘
```

**BFF Security Pattern**: The frontend NEVER has access to `GEMINI_API_KEY`. All AI calls go through the Express proxy protected by JWT middleware.

## 🛠️ Technologies

### Frontend
- **React 18** - UI library
- **Vite** - Build tool & dev server
- **React Router 6** - Client-side routing
- **Redux Toolkit** - State management
- **Axios** - HTTP client with interceptors

### Backend
- **Express.js** - REST API framework
- **MongoDB + Mongoose** - Database & ODM
- **JWT (jsonwebtoken)** - Authentication
- **bcryptjs** - Password hashing
- **@google/genai** - Official Gemini SDK
- **dotenv** - Environment variables
- **cors** - Cross-Origin Resource Sharing

### Cloud Infrastructure
- **Vercel** - Frontend hosting (CDN Edge)
- **Render** - Backend hosting (Node.js PaaS)
- **MongoDB Atlas** - Database (M0 Free Tier)
- **Google AI Studio** - Gemini API (Free Tier)

## 🚀 Local Setup

### Prerequisites
- Node.js 18+ and npm
- Git
- Google Gemini API key (free from [Google AI Studio](https://aistudio.google.com/apikey))

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/RihemBenTekaya/mern-gemini-portail.git
cd mern-gemini-portail

# 2. Install dependencies
npm install

# 3. Create .env file from example
cp .env.example .env

# 4. Edit .env and add your credentials:
#    GEMINI_API_KEY=your_key_from_google_ai_studio
#    JWT_SECRET=your_random_secret_phrase
#    CORS_ORIGINS=http://localhost:5173
#    (Leave MONGO_URI empty for memory-mode demo)
```

### Running Locally

**You need 2 terminals:**

```bash
# Terminal 1 - Start Express API server (port 5000)
npm run server

# Terminal 2 - Start Vite dev server (port 5173)
npm run dev
```

Then open: **http://localhost:5173**

### Test Login Credentials
- **Email**: `etudiant@polytecsousse.tn`
- **Password**: `mern2026`

### Local Testing Checklist
1. ✅ `/api/health` returns HTTP 200 OK
2. ✅ Login works and stores JWT token
3. ✅ "Generate draft (Gemini)" button works in `/nouveau`
4. ✅ Trying `/api/ai/draft` without login returns 401

## ☁️ Cloud Deployment

### Phase A: GitHub Setup ✅ DONE
```bash
git add .
git commit -m "MERN Final Project"
git push -u origin main
```

### Phase B: MongoDB Atlas (Free M0)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create **M0 Free** cluster (Frankfurt or Paris region)
3. **Database Access** → Add user (e.g., `polytech_user` with simple password)
4. **Network Access** → Allow `0.0.0.0/0` (for Render dynamic IPs)
5. **Connect** → Drivers → Copy connection string:
   ```
   mongodb+srv://polytech_user:PASSWORD@cluster0...mongodb.net/mern_blog
   ```

### Phase C: Render (Backend API)

1. Go to [Render](https://render.com) → **New +** → **Web Service**
2. Connect your GitHub repository
3. Settings:
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `node server/server.js`
   - **Instance Type**: Free

4. **Environment Variables**:
   ```
   MONGO_URI=mongodb+srv://polytech_user:PASSWORD@...
   JWT_SECRET=polytech_sousse_jwt_2026_prod
   GEMINI_API_KEY=AIzaSy...
   CORS_ORIGINS=http://localhost:5173
   ```

5. Click **Deploy** → Wait for "Live" status
6. Test: `https://YOUR-APP.onrender.com/api/health` → Should return 200 OK

### Phase D: Vercel (Frontend)

1. Go to [Vercel](https://vercel.com) → **Add New...** → **Project**
2. Import your GitHub repository
3. Settings (auto-detected):
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

4. **Environment Variables**:
   ```
   VITE_API_URL=https://YOUR-APP.onrender.com/api
   ```
   ⚠️ **NO trailing slash `/`**

5. Click **Deploy** → Copy your Vercel URL

6. **🔴 IMPORTANT - Update CORS on Render**:
   - Go back to Render → **Environment**
   - Update `CORS_ORIGINS`:
     ```
     http://localhost:5173,https://YOUR-APP.vercel.app
     ```
   - **Save Changes** (auto-redeploys in ~30 seconds)

### Final Verification
1. Open `https://YOUR-APP.vercel.app`
2. Login with `etudiant@polytecsousse.tn` / `mern2026`
3. Go to `/nouveau` → Press **F5** → Should NOT get 404
4. Click "Generate draft (Gemini)" → Should generate text
5. Publish article → View it → Click "Summarize" → Should show 3 key points

## 📡 API Documentation

### Public Endpoints
```
GET  /api/health          → Server health check
POST /api/auth/login      → Login and get JWT token
GET  /api/articles        → List all articles
GET  /api/articles/:id    → Get single article
```

### Protected Endpoints (Require JWT Bearer Token)
```
POST /api/articles        → Create new article
POST /api/ai/draft        → Generate article draft with Gemini
POST /api/ai/summarize    → Summarize article in 3 key points (JSON)
```

### Example: Generate AI Draft

**Request:**
```bash
POST /api/ai/draft
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "titre": "Architecture BFF pour Google Gemini"
}
```

**Response:**
```json
{
  "brouillon": "Dans une application MERN moderne, toute clé d'intelligence artificielle doit rester strictement isolée côté serveur Express (pattern Backend-for-Frontend). Le client React envoie le jeton JWT accompagné du sujet demandé, puis le routeur Express /api/ai/draft vérifie le middleware protect et interroge gemini-3.5-flash-lite en lisant process.env.GEMINI_API_KEY côté serveur. La bonne pratique impose de formuler un prompt structuré autour de 5 blocs nommés (ROLE, PUBLIC, FORMAT, TACHE, SECURITE) et d'isoler les données utilisateur entre balises <sujet> pour éviter le prompt injection."
}
```

## 🔒 Security

### Best Practices Implemented
✅ **API Keys Protection** - All secrets in `.env` (never committed to Git)  
✅ **JWT Middleware** - Bearer tokens verified on every protected route  
✅ **CORS Whitelist** - Only allowed origins can access the API  
✅ **BFF Pattern** - Gemini API key hidden from frontend  
✅ **Prompt Injection Defense** - User input wrapped in `<sujet>` tags  
✅ **Password Hashing** - bcryptjs with salt rounds  
✅ **Environment Separation** - Different configs for dev/prod  

### Security Checklist
- ✅ `.env` is in `.gitignore`
- ✅ No API keys in frontend code
- ✅ No hardcoded secrets
- ✅ HTTPS enforced in production
- ✅ CORS properly configured
- ✅ JWT tokens expire after reasonable time

## 🎓 Learning Outcomes (TP Session 9)

This project demonstrates mastery of:

1. **Structured Prompt Engineering** - 5-pillar method (ROLE, PUBLIC, FORMAT, TACHE, SECURITE)
2. **BFF Architecture** - Backend-for-Frontend pattern for LLM API protection
3. **JWT Security** - Bearer tokens with Axios interceptors
4. **Cloud Deployment** - Multi-provider infrastructure (Atlas, Render, Vercel)
5. **Full-Stack Integration** - React + Redux + Express + MongoDB + AI

## 📝 License & Credits

**Author**: Rihem Ben Tekaya  
**Course**: MERN Stack - École Polytechnique de Sousse  
**Instructor**: Dr. Abdelweheb GUEDDES  
**Academic Year**: 2026-2027

---

**⭐ If this project helped you, please star the repository!**

## 🐛 Troubleshooting

### Common Issues

**1. CORS Error between Vercel and Render**
- ✅ Check `CORS_ORIGINS` on Render includes your exact Vercel URL (no trailing slash)
- ✅ Redeploy Render after updating environment variables

**2. 404 on F5 refresh on Vercel**
- ✅ Verify `vercel.json` exists with rewrites rule
- ✅ Redeploy Vercel

**3. HTTP 401 on /api/ai/draft**
- ✅ Login first to get JWT token
- ✅ Check Redux store has token: `store.getState().auth.token`

**4. Gemini API Error**
- ✅ Verify `GEMINI_API_KEY` is set in Render environment
- ✅ Check key is valid at [Google AI Studio](https://aistudio.google.com/apikey)
- ✅ Demo mode activates automatically if key is missing

**5. MongoDB Connection Failed**
- ✅ Check `MONGO_URI` format: `mongodb+srv://user:pass@cluster.mongodb.net/dbname`
- ✅ Verify IP whitelist includes `0.0.0.0/0`
- ✅ App works in memory-mode if MONGO_URI is empty

---

**Need Help?** Open an issue on GitHub or contact the instructor.
