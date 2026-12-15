# Full-Stack Personal Portfolio Website

A complete, production-ready, full-stack Personal Portfolio Website and secure Admin CMS built with **React, Vite, Tailwind CSS, Framer Motion, Node.js, Express.js, and MongoDB (Mongoose)**.

---

## Features

### Public Portfolio Website (`/`)
- **Hero Section**: Profile image, name & title, animated typing effect, availability badge, animated stat counters, Download Resume button (`/resume.pdf`), View Projects CTA, and social media links.
- **About Me**: Professional background, career objective, latest academic credential summary, and personal interests.
- **Technical Skills**: Filterable by category (*Programming Languages, Frontend Development, Backend Development, Database Management, Tools and Technologies*) with animated progress bars.
- **Projects Showcase**: Responsive project cards with preview graphics, featured badges, technology tags, GitHub/Live Demo links, real-time keyword search, and category filter pills.
- **Experience & Internships**: Vertical timeline showing roles, employment type, dates, responsibilities, and technologies.
- **Education**: Academic timeline with institution, degree, department, years, CGPA/grade, and highlights.
- **Certifications & Achievements**: Verified credentials with lightbox certificate preview modal and verification links.
- **Contact Section**: Validated contact form that persists messages directly to MongoDB with instant toast & inline notifications.
- **UI/UX Extras**: Dark/Light mode toggle (persisted in `localStorage`), smooth scroll navigation, responsive mobile drawer, back-to-top button, SEO metadata, loading states, and custom 404 page.

### Secure Admin Dashboard (`/admin/login` & `/admin/dashboard`)
- **JWT Authentication + bcryptjs** password hashing with protected backend & frontend routes.
- **Dashboard Overview**: Live resource counts, unread message counter, recent messages, and recent projects.
- **Full CRUD Management**: Create, edit, and delete **Projects**, **Skills**, **Experience**, **Education**, and **Certifications**.
- **Contact Inbox**: Filter messages (`all`, `unread`, `read`, `replied`), update status, and delete messages.
- **Portfolio Settings**: Edit hero info, typing titles, biography, career objective, stats, resume/profile URLs, and social links.

---

## Project Structure

```text
.
├── backend/
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── app.js                  # Express app, Helmet, CORS, rate limiting, routes
│       ├── server.js               # Server entry point & auto-seeding
│       ├── config/db.js            # Mongoose connection
│       ├── controllers/            # Auth, Portfolio, Contact, Dashboard, CRUD factory
│       ├── middleware/             # JWT protect, express-validator, error handlers
│       ├── models/                 # Admin, Portfolio, Project, Skill, Education, Certification, Experience, ContactMessage
│       ├── routes/                 # REST API route definitions
│       ├── seed/                   # Sample seed data & CLI seed runner
│       └── utils/                  # ApiError & asyncHandler
├── frontend/
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── vercel.json                 # Vercel SPA rewrite configuration
│   ├── vite.config.js
│   ├── public/
│   │   ├── favicon.svg
│   │   ├── resume.pdf
│   │   └── images/                 # Local SVG profile, project, and certificate graphics
│   └── src/
│       ├── App.jsx
│       ├── components/             # Public sections, Navbar, Footer, ProtectedRoute, ErrorBoundary
│       ├── components/admin/       # ResourceCrudTab, MessagesTab, PortfolioSettingsTab
│       ├── context/                # AuthContext, ThemeContext
│       ├── hooks/                  # usePortfolioData, useTypingEffect
│       ├── pages/                  # PortfolioPage, AdminLoginPage, AdminDashboardPage, NotFoundPage
│       └── services/api.js         # Axios API client & endpoint wrappers
├── render.yaml                     # Render deployment blueprint for backend
└── README.md
```

---

## Local Installation & Setup

### Prerequisites
- **Node.js** v18+ (tested with v26.5.0)
- **MongoDB** (Local MongoDB Community Server or MongoDB Atlas connection string)

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
```
Edit `backend/.env` with your MongoDB URI and a strong `JWT_SECRET`.

Seed sample data (optional — `npm start` also auto-seeds an empty database):
```bash
npm run seed
# To wipe and re-seed from scratch:
node src/seed/seedData.js --reset
```

Start the backend server:
```bash
# Development (auto-reload)
npm run dev

# Production
npm start
```
Backend runs at `http://localhost:5000`.

### 2. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
```
Start the Vite development server:
```bash
npm run dev
```
Frontend runs at `http://localhost:5173`.

### Production Build (Frontend)
```bash
cd frontend
npm run build
npm run preview
```

---

## Default Admin Credentials (Development Seed)

Defined in `backend/.env.example`:
- **Login URL**: `http://localhost:5173/admin/login`
- **Email**: `admin@portfolio.dev`
- **Password**: `Admin@123456`

> **Security Note**: Always change `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `JWT_SECRET` in production `.env` before deploying.

---

## REST API Documentation

Base URL: `http://localhost:5000/api`

| Resource | Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- | :--- |
| Health | `GET` | `/health` | Public | API & MongoDB connection health check |
| Auth | `POST` | `/auth/login` | Public | Authenticate admin & issue JWT token |
| Auth | `GET` | `/auth/me` | Bearer JWT | Get current authenticated admin profile |
| Auth | `PUT` | `/auth/password` | Bearer JWT | Update admin password |
| Portfolio | `GET` | `/portfolio` | Public | Get portfolio profile & hero information |
| Portfolio | `PUT` | `/portfolio` | Bearer JWT | Update portfolio information |
| Projects | `GET` | `/projects` | Public | List projects (`?category=`, `?search=`, `?featured=`) |
| Projects | `POST` | `/projects` | Bearer JWT | Create a new project |
| Projects | `PUT` | `/projects/:id` | Bearer JWT | Update an existing project |
| Projects | `DELETE` | `/projects/:id` | Bearer JWT | Delete a project |
| Skills | `GET` | `/skills` | Public | List all technical skills |
| Skills | `POST` / `PUT` / `DELETE` | `/skills`, `/skills/:id` | Bearer JWT | Create, update, or delete a skill |
| Education | `GET` | `/education` | Public | List education timeline entries |
| Education | `POST` / `PUT` / `DELETE` | `/education`, `/education/:id` | Bearer JWT | Create, update, or delete education entry |
| Certifications | `GET` | `/certifications` | Public | List certifications & achievements |
| Certifications | `POST` / `PUT` / `DELETE` | `/certifications`, `/certifications/:id` | Bearer JWT | Create, update, or delete certification |
| Experience | `GET` | `/experience` | Public | List work & internship experiences |
| Experience | `POST` / `PUT` / `DELETE` | `/experience`, `/experience/:id` | Bearer JWT | Create, update, or delete experience |
| Contact | `POST` | `/contact` | Public | Submit a contact form message |
| Contact | `GET` | `/contact` | Bearer JWT | List all submitted contact messages |
| Contact | `PATCH` | `/contact/:id/status` | Bearer JWT | Update status (`unread`, `read`, `replied`) |
| Contact | `DELETE` | `/contact/:id` | Bearer JWT | Delete a contact message |
| Dashboard | `GET` | `/dashboard/stats` | Bearer JWT | Get admin overview counts & recent items |

---

## Deployment Guide

### 1. Database — MongoDB Atlas
1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user and allow network access (or Render IP ranges / `0.0.0.0/0` for dynamic IPs).
3. Copy your connection string (`mongodb+srv://<user>:<password>@cluster.mongodb.net/portfolio_db`).

### 2. Backend — Render
1. Push your repository to GitHub.
2. Create a new **Web Service** on [Render](https://render.com) (or import `render.yaml`).
3. Set **Root Directory** to `backend`, **Build Command** to `npm install`, and **Start Command** to `npm start`.
4. Add environment variables:
   - `NODE_ENV=production`
   - `MONGODB_URI=<your-atlas-uri>`
   - `JWT_SECRET=<strong-random-secret>`
   - `CORS_ORIGIN=https://<your-vercel-app>.vercel.app`
   - `ADMIN_EMAIL=<your-admin-email>`
   - `ADMIN_PASSWORD=<strong-admin-password>`

### 3. Frontend — Vercel
1. Import your repository in [Vercel](https://vercel.com) and set **Root Directory** to `frontend`.
2. Framework preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`.
3. Add environment variable:
   - `VITE_API_URL=https://<your-render-service>.onrender.com/api`
4. `frontend/vercel.json` is pre-configured to handle React Router SPA rewrites.
