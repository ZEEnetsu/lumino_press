# ● LUMINO PRESS — Full Stack Web Application

> Dubai's Premier Print House — Complete monorepo with public website, REST API backend, and protected admin panel.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running the Project](#running-the-project)
- [Environment Variables](#environment-variables)
- [Gmail Notifications Setup](#gmail-notifications-setup)
- [Admin Panel](#admin-panel)
- [API Reference](#api-reference)
- [Frontend](#frontend)
- [Database](#database)
- [Access URLs](#access-urls)
- [Default Credentials](#default-credentials)
- [Security Notes](#security-notes)

---

## Project Overview

Lumino Press is a full-stack web application for a Dubai-based premium printing company. It consists of three packages running together:

| Package | Description | Port |
|---|---|---|
| `frontend/` | Public-facing website (SPA) | 5173 |
| `admin/` | Password-protected admin panel | 5174 |
| `server/` | REST API backend | 4000 |

**Key features:**
- Public website with hero, services, portfolio, process, testimonials, and contact sections
- Contact form that saves enquiries to the database in real time
- Gmail email notification sent to the client the moment someone submits an enquiry — including all their details
- Admin panel protected by JWT authentication
- Dashboard with live stats, charts, and recent enquiries
- Full CMS — edit all website text, services, portfolio, testimonials, and process steps without touching code
- Enquiry management with status tracking (New → Replied → Closed)
- Zero native dependencies — works on Windows, Mac, and Linux with no compilation required

---

## Tech Stack

### Frontend (`frontend/`)
| Tool | Purpose |
|---|---|
| React 18 | UI framework |
| Vite | Build tool and dev server |
| Tailwind CSS | Utility-first styling |
| Framer Motion | Animations and transitions |
| React Router v6 | Client-side routing |

### Admin Panel (`admin/`)
| Tool | Purpose |
|---|---|
| React 18 | UI framework |
| Vite | Build tool and dev server |
| Tailwind CSS | Styling (same design tokens as frontend) |
| Framer Motion | Page transitions and micro-interactions |
| React Router v6 | Protected routing |

### Backend (`server/`)
| Tool | Purpose |
|---|---|
| Node.js (v18+) | Runtime |
| Express 4 | HTTP framework |
| ES Modules | `"type": "module"` — no CommonJS |
| JSON file store | Zero-dependency database (`data/db.json`) |
| bcryptjs | Password hashing (pure JS) |
| jsonwebtoken | JWT auth tokens |
| nodemailer | Gmail SMTP notifications |
| dotenv | Environment variable loading |
| morgan | HTTP request logging |
| cors | Cross-origin resource sharing |
| nodemon | Dev auto-restart |

---

## Project Structure

```
lumino-full/
├── README.md
│
├── frontend/                        ← Public website
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js               ← Proxies /api → localhost:4000
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── src/
│       ├── main.jsx
│       ├── App.jsx                  ← React Router setup
│       ├── index.css
│       ├── data/
│       │   └── content.js           ← Static fallback content
│       ├── hooks/
│       │   └── useCountUp.js        ← Animated number counter
│       ├── pages/
│       │   └── Home.jsx
│       └── components/
│           ├── Cursor.jsx           ← Custom animated cursor
│           ├── Loader.jsx           ← Intro loader animation
│           ├── Navbar.jsx           ← Fixed navbar with scroll glass effect
│           ├── HeroSection.jsx
│           ├── MarqueeStrip.jsx     ← Infinite scroll ticker
│           ├── ServicesSection.jsx
│           ├── AboutSection.jsx
│           ├── PortfolioSection.jsx ← Masonry grid with category filters
│           ├── ProcessSection.jsx
│           ├── TestimonialsSection.jsx
│           ├── ContactSection.jsx   ← Submits to POST /api/enquiries
│           ├── Footer.jsx
│           ├── SectionReveal.jsx    ← Scroll-triggered fade-up wrapper
│           └── SectionLabel.jsx     ← Eyebrow label component
│
├── admin/                           ← Admin panel (protected)
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js               ← Proxies /api → localhost:4000
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── src/
│       ├── main.jsx
│       ├── App.jsx                  ← Routes + ProtectedRoute wrapper
│       ├── index.css
│       ├── context/
│       │   └── AuthContext.jsx      ← JWT auth state + authFetch helper
│       ├── components/
│       │   └── AdminLayout.jsx      ← Sidebar + topbar shell
│       └── pages/
│           ├── LoginPage.jsx        ← JWT login form
│           ├── Dashboard.jsx        ← Stats, charts, recent enquiries
│           ├── Enquiries.jsx        ← Paginated enquiry table
│           ├── EnquiryDetail.jsx    ← Single enquiry + status update
│           ├── ContentEditor.jsx    ← Edit hero, about, contact text
│           ├── ServicesEditor.jsx   ← CRUD for services
│           ├── PortfolioEditor.jsx  ← CRUD for portfolio items
│           ├── TestimonialsEditor.jsx ← CRUD for testimonials
│           ├── ProcessEditor.jsx    ← CRUD for process steps
│           └── Settings.jsx         ← Change admin password
│
└── server/                          ← REST API backend
    ├── package.json                 ← "type": "module" (ESM)
    ├── .env.example                 ← Copy to .env and fill in
    ├── .env                         ← Your secrets (never commit)
    ├── .gitignore
    ├── .npmrc
    ├── SETUP.bat                    ← Windows: double-click to install + seed
    ├── SETUP.sh                     ← Mac/Linux: bash SETUP.sh
    └── src/
        ├── index.js                 ← Express app entry point
        ├── db/
        │   ├── database.js          ← Pure JS JSON file store
        │   └── seed.js              ← Seeds default data + admin account
        ├── middleware/
        │   └── auth.js              ← JWT verification middleware
        ├── routes/
        │   ├── auth.js              ← Login, /me, change password
        │   ├── enquiries.js         ← Enquiry CRUD + stats
        │   └── content.js           ← CMS content CRUD
        └── services/
            └── mailer.js            ← Gmail SMTP notification service
```

---

## Getting Started

### Prerequisites

- **Node.js** v18 or higher — [nodejs.org](https://nodejs.org)
- **npm** v9 or higher (comes with Node)
- A **Gmail account** with 2-Step Verification enabled (for email notifications)

Verify your Node version:
```bash
node --version   # should be v18.x or higher
```

---

### Installation

You need to install dependencies for all three packages separately.

**Option A — Windows (easiest):** Double-click `server/SETUP.bat` to auto-install and seed the server, then manually install the other two.

**Option B — Manual (all platforms):**

```bash
# 1. Server
cd server
npm install
npm run seed

# 2. Admin panel
cd ../admin
npm install

# 3. Frontend
cd ../frontend
npm install
```

> **Important for Windows users:** If you get a `better-sqlite3` or `node-gyp` error, it means you have leftover `node_modules` from a previous attempt. Delete the `server/node_modules` folder completely before running `npm install` again. This project has zero native dependencies — no compilation required.

---

### Running the Project

You need **three separate terminal windows**, started in this order:

**Terminal 1 — Start the API server first**
```bash
cd server
npm run dev
```
You should see:
```
╔══════════════════════════════════════════╗
║       Lumino Press API  v2.0  (ESM)      ║
╠══════════════════════════════════════════╣
║  http://localhost:4000                   ║
╚══════════════════════════════════════════╝
✅  [Mailer] Gmail ready — notifications → your@email.com
```

**Terminal 2 — Start the admin panel**
```bash
cd admin
npm run dev
```
Open → [http://localhost:5174](http://localhost:5174)

**Terminal 3 — Start the frontend**
```bash
cd frontend
npm run dev
```
Open → [http://localhost:5173](http://localhost:5173)

---

## Environment Variables

The server reads configuration from `server/.env`. Copy the example file to get started:

```bash
# Windows
copy server\.env.example server\.env

# Mac / Linux
cp server/.env.example server/.env
```

Then open `server/.env` and fill in your values:

```env
# ── Server ────────────────────────────────────────────────
PORT=4000
JWT_SECRET=change_this_to_a_long_random_string_in_production

# ── Gmail Notification ────────────────────────────────────
GMAIL_USER=your_sending_gmail@gmail.com
GMAIL_APP_PASSWORD=abcd efgh ijkl mnop
NOTIFY_TO=client_receives_notification@gmail.com
NOTIFY_FROM_NAME=Lumino Press Website
```

| Variable | Required | Description |
|---|---|---|
| `PORT` | No | API port (default: 4000) |
| `JWT_SECRET` | Yes | Secret key for signing JWT tokens — change this in production |
| `GMAIL_USER` | Yes* | Gmail address that **sends** the notification |
| `GMAIL_APP_PASSWORD` | Yes* | 16-character Gmail App Password (not your login password) |
| `NOTIFY_TO` | Yes* | Email address that **receives** the notification |
| `NOTIFY_FROM_NAME` | No | Display name in the From field (default: "Lumino Press Website") |

\* Required only for email notifications. The server runs fine without them — notifications will just be silently skipped.

---

## Gmail Notifications Setup

When a visitor submits the contact form, a styled HTML email is automatically sent to `NOTIFY_TO` with all their details. Here's how to set it up:

### Step 1 — Enable 2-Step Verification

1. Go to [myaccount.google.com/security](https://myaccount.google.com/security)
2. Click **2-Step Verification** and turn it on
3. This is required before App Passwords become available

### Step 2 — Generate an App Password

1. On the same Security page, search for **"App Passwords"** in the search bar at the top
2. Click it and sign in if prompted
3. Under "Select app" choose **Mail**
4. Under "Select device" choose **Windows Computer** (or any)
5. Click **Generate**
6. Copy the 16-character password shown (spaces are fine, the server strips them)

### Step 3 — Add to .env

```env
GMAIL_USER=mumtaz.21in@gmail.com
GMAIL_APP_PASSWORD=tbos txob fzjm jjbf
NOTIFY_TO=mumtaz.21in@gmail.com
```

### Verifying it works

Restart the server after editing `.env`. You will immediately see one of these in the terminal:

```bash
✅  [Mailer] Gmail ready — notifications → mumtaz.21in@gmail.com
# or
❌  [Mailer] Gmail login failed: Invalid login: 535-5.7.8 ...
```

If you see ❌, double-check that:
- 2-Step Verification is actually **on** for the Gmail account
- You used the **App Password**, not your regular Gmail password
- `GMAIL_USER` has no typos or extra spaces

### What the email contains

Every notification email includes:
- Enquiry ID and timestamp (Dubai timezone)
- Full name, email (clickable mailto link), company, and service selected
- Project brief text
- A direct **"Open in Admin Panel →"** button

---

## Admin Panel

Access the admin panel at **[http://localhost:5174](http://localhost:5174)**

### Login

| Field | Value |
|---|---|
| Email | `admin@luminopress.ae` |
| Password | `Lumino@2025` |

> Change the password immediately after first login via **Settings** in the sidebar.

### Pages

| Route | Description |
|---|---|
| `/` | **Dashboard** — enquiry counts, 7-day bar chart, breakdown by service, recent enquiries table |
| `/enquiries` | **Enquiries** — full table with search, filter by status (New / Replied / Closed), pagination |
| `/enquiries/:id` | **Enquiry Detail** — full enquiry view, one-click status update, email reply shortcut, delete |
| `/content` | **Content Editor** — edit Hero, About, Contact, and Footer text live |
| `/services` | **Services** — add, edit, delete service cards with icon, color picker, and tags |
| `/portfolio` | **Portfolio** — manage portfolio items with category, size, and background color |
| `/testimonials` | **Testimonials** — add, edit, delete client testimonials |
| `/process` | **Process Steps** — edit the 4-step process section |
| `/settings` | **Settings** — change the admin password |

### Protected Routes

Every page except `/login` is protected. If you visit any admin URL without being logged in, you are automatically redirected to `/login`. JWT tokens expire after **8 hours**, after which you are redirected to login again.

---

## API Reference

Base URL: `http://localhost:4000`

### Authentication

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/auth/login` | ❌ Public | Login with email + password. Returns JWT token |
| `GET` | `/api/auth/me` | ✅ JWT | Returns current admin info from token |
| `PUT` | `/api/auth/password` | ✅ JWT | Change admin password |

**Login request body:**
```json
{
  "email": "admin@luminopress.ae",
  "password": "Lumino@2025"
}
```

**Login response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "admin": { "id": 1, "email": "admin@luminopress.ae", "name": "Lumino Admin" }
}
```

For all protected routes, include the token in every request header:
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

---

### Enquiries

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/enquiries` | ❌ Public | Submit a new enquiry (contact form). Triggers Gmail notification |
| `GET` | `/api/enquiries` | ✅ JWT | List all enquiries. Supports query params below |
| `GET` | `/api/enquiries/stats/summary` | ✅ JWT | Dashboard stats — totals, 7-day chart, by-service breakdown |
| `GET` | `/api/enquiries/:id` | ✅ JWT | Get a single enquiry by ID |
| `PATCH` | `/api/enquiries/:id/status` | ✅ JWT | Update status to `new`, `replied`, or `closed` |
| `DELETE` | `/api/enquiries/:id` | ✅ JWT | Permanently delete an enquiry |

**GET /api/enquiries query parameters:**

| Param | Default | Description |
|---|---|---|
| `status` | `all` | Filter by `all`, `new`, `replied`, or `closed` |
| `search` | — | Search across name, email, and company |
| `page` | `1` | Page number |
| `limit` | `20` | Results per page |

**Example:** `GET /api/enquiries?status=new&search=ahmed&page=1&limit=10`

**POST /api/enquiries body:**
```json
{
  "first":   "Ahmed",
  "last":    "Al Rashid",
  "email":   "ahmed@emaar.ae",
  "company": "Emaar Properties",
  "service": "Packaging & Labels",
  "brief":   "Need 5000 luxury gift boxes for our Q4 campaign."
}
```

---

### Content (CMS)

All GET routes are public — the frontend uses them to render live content. All write routes require JWT.

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/content` | ❌ | All text key-value pairs as a flat object |
| `PUT` | `/api/content` | ✅ | Bulk update any text content keys |
| `GET` | `/api/content/services` | ❌ | List all services |
| `POST` | `/api/content/services` | ✅ | Create a service |
| `PUT` | `/api/content/services/:id` | ✅ | Update a service |
| `DELETE` | `/api/content/services/:id` | ✅ | Delete a service |
| `GET` | `/api/content/portfolio` | ❌ | List portfolio items |
| `POST` | `/api/content/portfolio` | ✅ | Create a portfolio item |
| `PUT` | `/api/content/portfolio/:id` | ✅ | Update a portfolio item |
| `DELETE` | `/api/content/portfolio/:id` | ✅ | Delete a portfolio item |
| `GET` | `/api/content/testimonials` | ❌ | List testimonials |
| `POST` | `/api/content/testimonials` | ✅ | Create a testimonial |
| `PUT` | `/api/content/testimonials/:id` | ✅ | Update a testimonial |
| `DELETE` | `/api/content/testimonials/:id` | ✅ | Delete a testimonial |
| `GET` | `/api/content/process` | ❌ | List process steps |
| `POST` | `/api/content/process` | ✅ | Create a process step |
| `PUT` | `/api/content/process/:id` | ✅ | Update a process step |
| `DELETE` | `/api/content/process/:id` | ✅ | Delete a process step |

---

### System

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/health` | ❌ | Server health check. Shows email config status |

**Health response:**
```json
{
  "status": "ok",
  "time": "2025-06-01T10:00:00.000Z",
  "email": "configured → mumtaz.21in@gmail.com"
}
```

---

## Frontend

The frontend is a single-page React application. It contains the following sections:

| Section | Component | Description |
|---|---|---|
| Hero | `HeroSection.jsx` | Full-screen with animated orbit visual, floating chips, and stat counters |
| Marquee | `MarqueeStrip.jsx` | Infinite scrolling service ticker |
| Services | `ServicesSection.jsx` | 4 service cards with sticky left header |
| About | `AboutSection.jsx` | Company values, watermark background, stats strip |
| Portfolio | `PortfolioSection.jsx` | 12-column masonry grid with category filter tabs |
| Process | `ProcessSection.jsx` | 4-step cards with hover top-line animation |
| Testimonials | `TestimonialsSection.jsx` | Auto-advancing carousel with pill dots |
| Contact | `ContactSection.jsx` | Underline-style form that POSTs to the API |
| Footer | `Footer.jsx` | 4-column layout with links |

The Vite dev server proxies all `/api/*` requests to `http://localhost:4000`, so the frontend never hardcodes the backend URL.

---

## Database

The server uses a **pure JavaScript JSON file store** — no SQLite, no native addons, no compilation.

- **Location:** `server/data/db.json`
- **Created automatically** on first run
- **Seeded** via `npm run seed`

### Schema

```json
{
  "admins":       [],
  "enquiries":    [],
  "content":      {},
  "services":     [],
  "portfolio":    [],
  "process":      [],
  "testimonials": [],
  "_sequences":   {}
}
```

### Seeding

Running `npm run seed` inside the `server/` folder will:
1. Create the default admin account (`admin@luminopress.ae` / `Lumino@2025`)
2. Populate all text content (hero, about, contact, footer)
3. Add 4 default services
4. Add 6 portfolio items
5. Add 4 process steps
6. Add 3 testimonials
7. Add 5 sample enquiries

Seed is safe to run multiple times — it skips anything that already exists.

---

## Access URLs

| App | URL | Description |
|---|---|---|
| Public Website | [http://localhost:5173](http://localhost:5173) | What visitors see |
| Admin Panel | [http://localhost:5174](http://localhost:5174) | Content management |
| API | [http://localhost:4000](http://localhost:4000) | Backend REST API |
| Health Check | [http://localhost:4000/api/health](http://localhost:4000/api/health) | Server status |

> **Common mistake:** The admin panel is on port **5174**, not 5173. Visiting `localhost:5173/login` shows a blank page because that is the public website which has no `/login` route.

---

## Default Credentials

| Field | Value |
|---|---|
| Email | `admin@luminopress.ae` |
| Password | `Lumino@2025` |

**Change the password** after first login via Admin Panel → Settings.

---

## Security Notes

- JWT tokens are signed with `JWT_SECRET` from `.env` and expire after **8 hours**
- Passwords are hashed with **bcryptjs** (10 salt rounds) before being stored — plain text passwords are never saved
- The `.env` file is listed in `.gitignore` — never commit it to version control
- The `server/data/db.json` file contains all data including hashed passwords — keep it backed up and out of version control
- In production, set a strong random `JWT_SECRET` — at least 32 characters
- The contact form endpoint (`POST /api/enquiries`) is intentionally public — no authentication required so visitors can submit enquiries
- All admin write operations require a valid JWT token in the `Authorization` header

---

## Scripts Reference

### Server (`cd server`)

| Script | Command | Description |
|---|---|---|
| `npm run dev` | `nodemon src/index.js` | Start with auto-restart on file changes |
| `npm start` | `node src/index.js` | Start in production mode |
| `npm run seed` | `node src/db/seed.js` | Seed the database with default data |

### Admin (`cd admin`)

| Script | Command | Description |
|---|---|---|
| `npm run dev` | `vite --port 5174` | Start dev server |
| `npm run build` | `vite build` | Build for production |
| `npm run preview` | `vite preview` | Preview the production build |

### Frontend (`cd frontend`)

| Script | Command | Description |
|---|---|---|
| `npm run dev` | `vite` | Start dev server on port 5173 |
| `npm run build` | `vite build` | Build for production |
| `npm run preview` | `vite preview` | Preview the production build |

---

*Built for Lumino Press Dubai — a premium printing company serving the region's most ambitious brands since 2008.*
