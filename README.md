<div align="center">

<img src="docs/screenshots/01-landing.svg" alt="AI Mentor" width="100%" />

# 🧠 AI Mentor Dashboard

### Your personal AI growth companion — a premium, full-stack AI SaaS platform

A production-grade AI coaching product with a **premium dark UI**, an intelligent
**ChatGPT-class chat**, beautiful **analytics dashboards**, JWT auth, and an
**admin console** — built like a real startup, not a tutorial CRUD.

<p>
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-15-000000?logo=nextdotjs&logoColor=white" />
  <img alt="React" src="https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" />
  <img alt="Tailwind" src="https://img.shields.io/badge/Tailwind-v4-38BDF8?logo=tailwindcss&logoColor=white" />
  <img alt="FastAPI" src="https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white" />
  <img alt="PostgreSQL" src="https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white" />
  <img alt="License" src="https://img.shields.io/badge/license-MIT-7C5CFF" />
</p>

[Features](#-features) · [Screenshots](#-screenshots) · [Quick start](#-quick-start) · [Architecture](#-architecture) · [Tech stack](#-tech-stack)

</div>

---

## ✨ Overview

**AI Mentor** is a polished AI SaaS application designed to look and feel like a
\$10k+ premium product. It pairs a futuristic, glassmorphic Next.js frontend with
a cleanly layered FastAPI backend.

Design language inspired by **Linear, Stripe, and Apple**: deep dark canvas,
violet→cyan accent gradients, glassmorphism, buttery Framer Motion animations,
high-end typography, and obsessive spacing.

> 🎯 Built to be **portfolio-grade** — clean architecture, reusable components,
> fully responsive, type-safe end to end, and runnable with a single command.

---

## 🚀 Features

| | |
|---|---|
| 🪄 **Premium landing page** | Animated aurora background, gradient hero, product showcase, pricing with billing toggle, marquee testimonials, CTA — all scroll-animated. |
| 🔐 **JWT authentication** | Register / login, bcrypt-hashed passwords, protected routes, role-based access (user / admin). |
| 📊 **Analytics dashboard** | Animated stat cards, area & donut charts (Recharts), activity feed, usage quotas — driven by real backend aggregation. |
| 💬 **AI chat interface** | ChatGPT-style UI with **token streaming (SSE)**, markdown + syntax-highlighted code, copy buttons, session history sidebar, search, rename & delete. |
| 👤 **Profile & billing** | Editable profile, password change, subscription/plan management, theme switching (light/dark/system). |
| 🛡️ **Admin console** | KPIs (users, MRR, active, messages), sign-up charts, plan distribution, user management with activate/deactivate. |
| 🎨 **Design system** | Hand-built shadcn/ui-style primitives on Radix, OKLCH color tokens, glass utilities, reusable motion components. |
| 📱 **Fully responsive** | Mobile drawers, adaptive grids, and touch-friendly interactions throughout. |

---

## 📸 Screenshots

> Representative previews of the live UI. The real app renders exactly like this.

| Landing | Dashboard |
|:---:|:---:|
| <img src="docs/screenshots/01-landing.svg" width="100%"/> | <img src="docs/screenshots/02-dashboard.svg" width="100%"/> |
| **AI Chat** | **Admin Console** |
| <img src="docs/screenshots/03-chat.svg" width="100%"/> | <img src="docs/screenshots/04-admin.svg" width="100%"/> |

---

## 🧩 Tech stack

**Frontend**
- [Next.js 15](https://nextjs.org/) (App Router) · [React 19](https://react.dev/) · [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/) · [Framer Motion](https://www.framer.com/motion/) · shadcn/ui-style components on [Radix](https://www.radix-ui.com/)
- [Recharts](https://recharts.org/) · [Lucide icons](https://lucide.dev/) · [next-themes](https://github.com/pacocoursey/next-themes) · [Sonner](https://sonner.emilkowal.ski/)

**Backend**
- [FastAPI](https://fastapi.tiangolo.com/) · [SQLAlchemy 2.0](https://www.sqlalchemy.org/) (async) · [Pydantic v2](https://docs.pydantic.dev/)
- [PostgreSQL](https://www.postgresql.org/) (SQLite for zero-config dev) · [Alembic](https://alembic.sqlalchemy.org/) migrations
- JWT (PyJWT) · bcrypt · optional [Redis](https://redis.io/) cache

---

## ⚡ Quick start

You need either **Docker** (easiest) or **Node 20+ & Python 3.12+** locally.

### Option A — Docker (one command)

```bash
docker compose up --build
```

- Web → http://localhost:3000
- API docs → http://localhost:8000/docs

The backend auto-seeds demo data on first boot.

### Option B — Local dev

```bash
# 1) Backend  (http://localhost:8000)
cd backend
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python -m app.db.seed        # creates SQLite db + demo data
uvicorn app.main:app --reload

# 2) Frontend (http://localhost:3000) — in a second terminal
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Or use the shortcuts:

```bash
make install   # installs everything
make seed      # seed demo data
make backend   # run API   (terminal 1)
make frontend  # run web    (terminal 2)
```

### 🔑 Demo accounts

| Role  | Email                  | Password     |
|-------|------------------------|--------------|
| User  | `demo@aimentor.app`    | `demo12345`  |
| Admin | `admin@aimentor.app`   | `admin12345` |

> The login form is pre-filled with the demo user — just click **Sign in**.

---

## 🏗️ Architecture

A **monorepo** with a strict separation of concerns. Routers stay thin, services
own business logic, repositories own data access.

```
┌──────────────┐   /api/* (proxy + SSE)   ┌─────────────────────────────┐
│  Next.js 15  │ ───────────────────────► │          FastAPI            │
│  React · TS  │                          │  routers → services → repos │
│  Tailwind v4 │ ◄─────────────────────── │     JWT · SQLAlchemy 2.0    │
└──────────────┘     JSON · token stream  └──────────────┬──────────────┘
                                                          │
                                              ┌───────────┴───────────┐
                                              │  PostgreSQL  ·  Redis  │
                                              └────────────────────────┘
```

📖 **Full diagrams** (system, ER model, auth & streaming sequences) →
[`docs/architecture.md`](docs/architecture.md)

### Project structure

```
ai-mentor-dashboard/
├── frontend/                     # Next.js 15 app
│   └── src/
│       ├── app/
│       │   ├── (marketing)/      # public landing + pricing
│       │   ├── (auth)/           # login / register
│       │   └── (dashboard)/      # protected: dashboard, chat, profile, admin
│       ├── components/
│       │   ├── ui/               # shadcn-style primitives
│       │   ├── landing/          # hero, pricing, testimonials …
│       │   ├── dashboard/        # sidebar, stat cards, charts
│       │   ├── chat/             # message list, composer, markdown
│       │   ├── profile/ · admin/ # feature areas
│       │   └── shared/           # aurora, logo, reveal, theme
│       ├── hooks/ · store/ · lib/  # data hooks, auth context, api client
│       └── styles/globals.css    # design system & tokens
│
├── backend/                      # FastAPI app
│   └── app/
│       ├── api/v1/routers/       # auth · users · chat · analytics · admin
│       ├── core/                 # config · security (JWT) · deps
│       ├── models/               # users · chat_sessions · messages · subscriptions · analytics
│       ├── schemas/              # Pydantic DTOs
│       ├── services/             # business logic (auth, chat, ai, analytics)
│       ├── repositories/         # data-access layer
│       └── db/                   # session, base, seed
│
├── docs/                         # architecture + screenshots
├── docker-compose.yml            # postgres · redis · api · web
└── Makefile
```

---

## 🔌 API

Interactive OpenAPI docs are served at **`/docs`** (Swagger) and **`/redoc`**.

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/v1/auth/register` | Create account, returns JWT |
| `POST` | `/api/v1/auth/login` | Authenticate, returns JWT |
| `GET`  | `/api/v1/users/me` | Current user profile |
| `GET`  | `/api/v1/analytics/overview` | Dashboard metrics & charts |
| `GET`  | `/api/v1/chat/sessions` | List chat sessions |
| `POST` | `/api/v1/chat/sessions/{id}/stream` | **Stream** a mentor reply (SSE) |
| `GET`  | `/api/v1/admin/overview` | Admin analytics *(admin only)* |

> The AI mentor ships with a polished built-in mock so the product is fully
> functional offline. Set `OPENAI_API_KEY` to wire in a real LLM — the seam
> lives in [`backend/app/services/ai_service.py`](backend/app/services/ai_service.py).

---

## 🗺️ Roadmap

- [x] Premium landing, auth, dashboard, chat, profile, admin
- [x] Real-time streaming chat with markdown + code highlighting
- [x] Layered backend with JWT auth & analytics aggregation
- [ ] Real LLM provider integration (the seam is ready)
- [ ] Stripe billing & webhooks
- [ ] Realtime notifications (WebSocket)
- [ ] Unit & E2E test suites (pytest · Playwright)

---

## 📄 License

[MIT](LICENSE) — free to use, learn from, and build upon.

<div align="center">
<br/>
<sub>Built with care to feel like a premium startup product. ⭐ Star it if it inspired you.</sub>
</div>
