# 🚀 Deployment Guide

This document outlines the steps taken to deploy the Library Management System to production, including the platforms used, environment variables configured, and issues resolved during the process.

---

## 🌐 Live Application URLs
- **Frontend**: [https://library-management-system-f4pl.vercel.app]
- **Backend**: [https://library-management-system-t52g.onrender.com]

---

## ⚙️ Backend Deployment (NestJS + Prisma)

**Platform Used:** Render (or Railway/Heroku)

### 1. Build & Start Commands
The following commands were configured in the hosting platform to ensure the app builds and runs correctly:
- **Build Command:** `npm install && npx prisma generate && nest build`
- **Start Command:** `npx prisma migrate deploy && node dist/main.js`

*Note: `npx prisma generate` is strictly required in the build step because the Prisma Client is auto-generated code and is not committed to Git. `npx prisma migrate deploy` is used instead of `migrate dev` to safely apply existing migrations to the production database without resetting it.*

### 2. Environment Variables Configured
- `DATABASE_URL`: The production PostgreSQL connection string (from Supabase).
- `JWT_SECRET`: A strong, randomly generated secret key for signing authentication tokens.
- `PORT`: `10000` (or the default port required by the hosting platform).

---

## 🎨 Frontend Deployment (React + Vite)

**Platform Used:** Vercel (or Netlify)

### 1. Build Settings
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`

### 2. Environment Variables Configured
- `VITE_API_URL`: Set to the live production URL of the backend (e.g., `https://library-management-system-api.onrender.com`). This ensures the frontend talks to the deployed backend, not `localhost`.

---

## 🛠️ Issues Resolved During Deployment

### 1. CORS Errors in Production
- **Issue:** The frontend was blocked from making requests to the backend after deployment due to Cross-Origin Resource Sharing (CORS) policies.
- **Resolution:** Updated `main.ts` in the NestJS backend to explicitly allow the production frontend URL:
  ```typescript
  app.enableCors({
    origin: ['http://localhost:5173', 'https://your-frontend-url.vercel.app'],
    credentials: true,
  });