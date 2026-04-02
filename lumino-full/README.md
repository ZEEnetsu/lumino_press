# Lumino Press — Full Stack

Monorepo with three packages:

```
lumino-full/
├── frontend/   → Public website (React + Tailwind + Framer Motion)
├── admin/      → Admin panel   (React + Tailwind + Framer Motion)
└── server/     → REST API      (Express + SQLite)
```

---

## Quick Start

### 1. Install & Seed the Backend

```bash
cd server
npm install
npm run seed      # Creates DB + default admin + sample data
npm run dev       # Starts on http://localhost:4000
```

**Default admin credentials:**
- Email: `admin@luminopress.ae`
- Password: `Lumino@2025`

---

### 2. Start the Admin Panel

```bash
cd admin
npm install
npm run dev       # Starts on http://localhost:5174
```

Visit → http://localhost:5174

---

### 3. Start the Frontend

```bash
cd frontend
npm install
npm run dev       # Starts on http://localhost:5173
```

Visit → http://localhost:5173

---

## API Reference

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/login` | — | Login, returns JWT |
| GET | `/api/auth/me` | ✓ | Get current admin |
| PUT | `/api/auth/password` | ✓ | Change password |
| GET | `/api/enquiries` | ✓ | List enquiries (paginated, filterable) |
| POST | `/api/enquiries` | — | Submit enquiry (public) |
| GET | `/api/enquiries/:id` | ✓ | Get one enquiry |
| PATCH | `/api/enquiries/:id/status` | ✓ | Update status |
| DELETE | `/api/enquiries/:id` | ✓ | Delete enquiry |
| GET | `/api/enquiries/stats/summary` | ✓ | Dashboard stats |
| GET | `/api/content` | — | Get all text content |
| PUT | `/api/content` | ✓ | Bulk update text content |
| GET/POST/PUT/DELETE | `/api/content/services` | — / ✓ | Services CRUD |
| GET/POST/PUT/DELETE | `/api/content/portfolio` | — / ✓ | Portfolio CRUD |
| GET/POST/PUT/DELETE | `/api/content/testimonials` | — / ✓ | Testimonials CRUD |
| GET/POST/PUT/DELETE | `/api/content/process` | — / ✓ | Process steps CRUD |

---

## Admin Panel Features

- **Dashboard** — enquiry stats, 7-day chart, by-service breakdown, recent enquiries
- **Enquiries** — searchable, filterable table with pagination; status management; email reply shortcut
- **Content Editor** — edit all hero, about, contact, and footer text live
- **Services** — add/edit/delete service cards with icon, color, tags
- **Portfolio** — manage portfolio items with category, size, background color
- **Testimonials** — add/edit/delete client testimonials
- **Process Steps** — edit the 4-step process section
- **Settings** — change admin password

---

## Security Notes

- JWT tokens expire after **8 hours**
- All admin routes require `Authorization: Bearer <token>`
- Contact form submissions (`POST /api/enquiries`) are public — no auth required
- Change `JWT_SECRET` via environment variable in production: `JWT_SECRET=your_secret npm start`
