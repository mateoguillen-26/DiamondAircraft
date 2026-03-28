# Diamond Aircraft Parts — Web Project

Bilingual (EN/ES) website for Diamond Aircraft Parts, built with React + Node.js. Architected for future e-commerce expansion.

---

## Stack

| Layer     | Technology                                     |
|-----------|------------------------------------------------|
| Frontend  | React 18 · Vite · TailwindCSS · react-router  |
| i18n      | react-i18next · i18next                        |
| Backend   | Node.js · Express · Helmet · Rate-limit        |
| Email     | Nodemailer                                     |

---

## Project Structure

```
DiamondAircraft/
├── backend/
│   ├── src/
│   │   ├── server.js               # Express app entry point
│   │   ├── routes/
│   │   │   ├── contact.js          # POST /api/contact
│   │   │   ├── parts.js            # GET  /api/parts
│   │   │   └── health.js           # GET  /api/health
│   │   ├── controllers/
│   │   │   ├── contactController.js
│   │   │   └── partsController.js
│   │   └── middleware/
│   │       └── validation.js
│   ├── package.json
│   └── .env.example                # Copy to .env and fill in values
│
└── frontend/
    ├── src/
    │   ├── main.jsx                # App entry
    │   ├── App.jsx                 # Router
    │   ├── i18n.js                 # i18next setup
    │   ├── locales/
    │   │   ├── en.json             # English strings
    │   │   └── es.json             # Spanish strings
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Footer.jsx
    │   │   ├── AnimatedSection.jsx
    │   │   ├── ScrollToTop.jsx
    │   │   └── LoadingSpinner.jsx
    │   └── pages/
    │       ├── Home.jsx            # Landing page (all sections)
    │       ├── Services.jsx
    │       ├── Inventory.jsx       # Parts catalog (e-commerce ready)
    │       ├── About.jsx
    │       ├── Contact.jsx
    │       └── NotFound.jsx
    ├── tailwind.config.js
    ├── vite.config.js
    └── index.html
```

---

## Getting Started

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env   # Fill in SMTP credentials
npm run dev            # Starts on http://localhost:5000
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev            # Starts on http://localhost:5173
```

> The Vite dev server proxies `/api/*` to the backend automatically.

---

## API Endpoints

| Method | Path                   | Description                       |
|--------|------------------------|-----------------------------------|
| GET    | /api/health            | Health check                      |
| GET    | /api/parts             | List parts (search, filter, page) |
| GET    | /api/parts/categories  | List part categories              |
| GET    | /api/parts/:id         | Single part detail                |
| POST   | /api/contact           | Submit contact / quote request    |

---

## E-Commerce Roadmap

The project is structured to support future e-commerce with minimal refactoring:

- **Routing** — `/shop`, `/shop/:id`, `/cart`, `/checkout` routes are pre-commented in `App.jsx`
- **Backend** — `partsController.js` reads from seed data; swap with DB queries (PostgreSQL/MongoDB)
- **Auth** — Add `authMiddleware.js` and JWT routes for buyer accounts
- **Payments** — Stripe/PayPal integration in a new `payments` route
- **Cart** — React context (`CartContext`) already scaffolded for drop-in

---

## Deployment

**Frontend:** Build with `npm run build` → deploy `dist/` to Vercel / Netlify / S3+CloudFront.

**Backend:** Deploy to Railway / Render / AWS EC2. Set environment variables per `.env.example`.

---

## Environment Variables (backend/.env)

| Variable             | Description                      |
|----------------------|----------------------------------|
| `PORT`               | API port (default 5000)          |
| `NODE_ENV`           | `development` or `production`    |
| `FRONTEND_URL`       | React app URL (for CORS)         |
| `SMTP_HOST`          | Email server host                |
| `SMTP_PORT`          | Email server port                |
| `SMTP_USER`          | SMTP login                       |
| `SMTP_PASS`          | SMTP password / app password     |
| `CONTACT_EMAIL`      | Where to receive contact forms   |
