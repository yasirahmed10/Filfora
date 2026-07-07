# Deploy Setup Guide - Filfora Restaurant

This guide describes how to deploy the **Filfora Restaurant** web application on GitHub, Render (Backend API), and Netlify (Frontend).

---

## 1. GitHub Setup

### Repository Description
> "A luxury fine-dining web portal for Filfora Restaurant featuring a responsive customer portal (Biryani & Tandoori menu, reservations, reviews) and an administrative panel with dashboard analytics, menu CRUD, slot managers, and feedback moderation. Built with FastAPI, SQLite/PostgreSQL, React, Tailwind CSS, and Framer Motion."

### Repository Tags
`fastapi` `react` `tailwind-css` `restaurant-website` `admin-dashboard` `sqlite` `postgresql` `framer-motion`

### Repository Structure
Ensure your repo contains the frontend and backend folders in the root directory:
```text
your-repo/
├── backend/
│   ├── main.py
│   ├── models.py
│   ├── auth.py
│   ├── requirements.txt
│   └── ...
├── frontend/
│   ├── package.json
│   ├── vite.config.js
│   ├── public/
│   │   └── _redirects
│   └── src/
└── DEPLOY.md
```

---

## 2. Backend Deployment on Render (FastAPI)

1. Sign up or log in at **[Render](https://render.com/)**.
2. Click **New +** and select **Web Service**.
3. Connect your GitHub repository.
4. Configure the Web Service settings:
   - **Name**: `filfora-backend`
   - **Root Directory**: `backend`
   - **Runtime**: `Python`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
   - **Plan**: `Free` (or any Tier)

5. Click **Advanced** to add **Environment Variables**:
   - `DATABASE_URL`: Set this if using an external database (e.g. Render PostgreSQL). If left unset, the backend will default to a local SQLite database file `filfora.db`.
   - `SECRET_KEY`: Set a long random string to sign tokens (e.g. `your_long_random_jwt_secret_key_here`).

6. *(Optional)* **SQLite Persistence**:
   - If you want to use the default SQLite database without data resetting on every Render server restart/deploy, go to the **Disk** section of your Web Service.
   - Click **Add Disk**:
     - **Name**: `filfora-storage`
     - **Mount Path**: `/data`
     - **Size**: `1 GB` (minimum)
   - Add the following environment variable to point database connections to the disk:
     - `DATABASE_URL`: `sqlite:////data/filfora.db`

---

## 3. Frontend Deployment on Netlify (React)

1. Sign up or log in at **[Netlify](https://www.netlify.com/)**.
2. Click **Add new site** -> **Import an existing project** -> **GitHub**.
3. Select your repository.
4. Configure the Build and Deploy settings:
   - **Base Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Publish Directory**: `frontend/dist` (Relative to repository root, Netlify will look in `frontend/dist`)

5. Configure **Environment Variables** (under Site configuration -> Environment variables):
   - **Key**: `VITE_API_URL`
   - **Value**: The live URL of your Render backend API (e.g., `https://filfora-backend.onrender.com/api`). Include `/api` at the end!

6. Click **Deploy Site**.

### Note on SPA Routing
The repository already includes a `frontend/public/_redirects` file with the rule `/* /index.html 200`. This ensures that reloading the page on deep React routes (like `/admin` or `/menu`) redirects routing back to `index.html` for React Router to parse, preventing Netlify 404 page-load crashes.
