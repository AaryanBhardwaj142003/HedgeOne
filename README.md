# 🚀 Mini Task Management Dashboard (ProjectFlow)

Welcome to **ProjectFlow**! A premium, production-ready, full-stack Task Management Kanban Board designed for teams to organize, track, and collaborate on daily tasks. Built using **React & Vite** for a lightning-fast responsive frontend, **Node.js & Express** for a robust RESTful API, and **Supabase (PostgreSQL) with Prisma ORM** for persistent relational storage.

---

## 🌟 Core Features

This app is far from a basic MVP; it is a feature-rich, high-performance project management suite:

- **🔐 Enterprise-Grade Auth:** Secure sign-up, sign-in, and session persistence using industry-standard **JSON Web Tokens (JWT)** and **bcrypt** password hashing.
- **🎨 Premium Kanban Board:** Visual drag-and-drop workspace using HTML5 drag events to smoothly move tasks between **To Do**, **In Progress**, and **Completed** columns. 
- **🌓 Dynamic Light & Dark Mode:** A meticulously styled UI using Tailwind CSS that transitions gracefully between clean light and sophisticated dark themes.
- **👑 Role-Based Access Control (RBAC):**
  - **Members** can create, edit, delete, and change statuses of tasks inside projects they belong to.
  - **Admins** get access to an exclusive **Admin Panel** to manage users, promote colleagues, create global projects, and perform admin overrides.
- **📅 Detailed Tasks:** Every task supports a **Title**, **Description**, **Status**, and **Due Date** with automated overdue indicators and visual badges.
- **⚡ Unified Monolithic Architecture:** The client and server are structured to deploy as a unified service. In production, Express serves the pre-built static React assets directly, eliminating CORS configuration issues and keeping hosting costs to $0.

---

## 🏗️ Technical Architecture (The Stack)

### Frontend (The Face)
* **React 18 & Vite:** Lightning-fast hot module replacement (HMR) and highly optimized client bundles.
* **Tailwind CSS:** Harmonious utility classes supporting beautiful glassmorphism, responsive grids, and instant dark mode.
* **Lucide React:** Lightweight and visually consistent iconography.
* **React Hot Toast:** Interactive, buttery-smooth notification popups for UI actions.

### Backend (The Brain)
* **Node.js & Express:** Scalable event-driven REST API server handling request validation, auth middleware, and static asset delivery.
* **Prisma ORM:** Strict type-safety, seamless schema synchronization, and auto-generated database client.
* **Supabase (PostgreSQL):** A secure, cloud-hosted relational SQL database.
* **Express Validator:** Strict server-side request parsing and inputs sanitation.

---

## 🛠️ Local Development Setup

Follow these steps to spin up the application on your local machine:

### 1. Prerequisites
* **Node.js** (v18 or higher)
* **npm** (v9 or higher)
* A running **Supabase PostgreSQL** instance (Free tier is perfect)

### 2. Clone the Repository
```bash
git clone https://github.com/AaryanBhardwaj142003/HedgeOne.git
cd HedgeOne
```

### 3. Install Dependencies
Run this in the root folder to install all backend packages:
```bash
npm install
```

### 4. Setup Environment Variables
Create a `.env` file in the root workspace folder and configure it as follows:
```env
# Supabase PostgreSQL Connection String (Use the Session Pooler on Port 5432!)
DATABASE_URL="postgresql://postgres.rrmopjbvwqbzzgfedjoa:[YOUR_PASSWORD]@aws-1-ap-northeast-2.pooler.supabase.com:5432/postgres?pgconfigure=-c%20search_path%3Dpublic"

# JWT Config
JWT_SECRET="projectflow-super-secret-jwt-2024"
JWT_EXPIRES_IN="7d"

# Server Port
PORT=5000
NODE_ENV=development

# Client URL (for local CORS testing)
CLIENT_URL=http://localhost:5173
```

### 5. Generate Prisma Client
Generate the type-safe Prisma database client locally:
```bash
npx prisma generate
```

### 6. Synchronize the Database Schema
To automatically create all required database tables (`users`, `projects`, `project_members`, `tasks`) on your live Supabase database without running SQL scripts:
```bash
npx prisma db push
```

### 7. Run the Application
Start both the React client and Express backend simultaneously with a single command from the root folder:
```bash
npm run dev
```
* **Frontend Dev Server:** Running at `http://localhost:5173/` (Vite hot-reloading)
* **Backend API Server:** Running at `http://localhost:5000/`

---

## ⚡ Deployment Guide (Render, Railway, or Koyeb)

Thanks to the monolithic Express setup, you can deploy the complete frontend and backend as a **single web service** for free!

### Deploying to Render (Monolith Setup)

1. Sign up on [Render.com](https://render.com) and link your GitHub repository (`HedgeOne`).
2. Create a new **Web Service**.
3. Configure the following settings:
   * **Runtime:** `Node`
   * **Build Command:** `npm run build` *(This automatically generates Prisma client, runs `npm install` inside the React client folder, and builds Vite static files into `client/dist`)*
   * **Start Command:** `npm start` *(Starts the Express server which hosts both the API and the React static files)*
4. Under **Environment Variables**, add:
   * `DATABASE_URL` = `your_supabase_session_pooler_connection_string`
   * `JWT_SECRET` = `a_long_random_hash_string`
   * `NODE_ENV` = `production`
5. Click **Deploy Web Service**. Your app is live under a single URL!

---

## 💡 Engineering Highlights & Problem Solving

During the development and integration of this application, we encountered and engineered elegant solutions to several key technical hurdles:

### 1. Supabase Connection Pooler Bypass (Prisma Migration Hang)
* **The Problem:** When running database schema pushes (`prisma db push`) or migrations to Supabase over the standard Transaction Pooling port (`6543`), the command would hang indefinitely. This occurs because Transaction Pooling is stateless and terminates connections rapidly, blocking the continuous stateful locks needed for schema creation.
* **The Solution:** We ran a network scanning script (`test_prisma.js`) and verified that the region pooler (`aws-1-ap-northeast-2.pooler.supabase.com`) supports **Session Pooling** on port **5432**. By routing the DDL and Prisma setup queries through Port 5432, the connection succeeded instantly in 9.25 seconds without needing complex multi-database configuration.

### 2. CORS and Cookie Elimination with Unified Build Monolith
* **The Problem:** Cross-Origin Resource Sharing (CORS) headers and Cookie credentials can create friction when the frontend and backend are hosted on separate domains.
* **The Solution:** We configured the Express backend to automatically intercept routes when running in `production` (`process.env.NODE_ENV === 'production'`). If a route isn't an API handler (does not start with `/api`), Express serves static assets from `client/dist` and uses fallback routing (`*`) to load `index.html`. This ensures the app is fully unified, completely eliminating CORS concerns in production.

---

## 🤖 AI Tools & Engineering Systems Used
This application was optimized, rearranged, and configured with pair programming support from **Antigravity**, a state-of-the-art agentic coding assistant designed by **Google DeepMind**.

---

*Designed and engineered with ❤️ for submission to the **HedgeOne** team.*
