# Architecture

AI Mentor is a **monorepo** with a clean separation between a Next.js frontend
and a layered FastAPI backend. This document explains the system design, the
backend layering, the data model, and the key request flows.

## System overview

```mermaid
flowchart TB
    subgraph Client["🖥️  Browser"]
        UI["Next.js 15 App Router<br/>React 19 · TypeScript · Tailwind v4<br/>Framer Motion · shadcn/ui · Recharts"]
    end

    subgraph Edge["▲  Next.js Server"]
        RW["Rewrites<br/>/api/* → backend"]
        RSC["Server Components<br/>(marketing, SEO)"]
    end

    subgraph API["⚡  FastAPI Backend"]
        direction TB
        R["Routers (api/v1)<br/>auth · users · chat · analytics · admin"]
        S["Services<br/>business logic"]
        Repo["Repositories<br/>data access"]
        Sec["Security<br/>JWT · bcrypt"]
        R --> S --> Repo
        R -. depends .-> Sec
    end

    subgraph Data["🗄️  Persistence"]
        DB[("PostgreSQL<br/>(SQLite in dev)")]
        Cache[("Redis<br/>optional cache")]
    end

    UI -->|fetch /api| RW --> R
    UI -. SSE stream .-> R
    Repo --> DB
    S -. optional .-> Cache
```

## Backend layering

Each request flows top-to-bottom; each layer has one responsibility and is
independently testable.

| Layer | Folder | Responsibility |
|-------|--------|----------------|
| **Routers** | `app/api/v1/routers` | HTTP shape: parse/validate input, call a service, serialize output. No business logic. |
| **Services** | `app/services` | Business logic & orchestration (auth, chat flow, analytics aggregation). |
| **Repositories** | `app/repositories` | All database access, expressed as typed SQLAlchemy queries. |
| **Models** | `app/models` | SQLAlchemy ORM entities & enums. |
| **Schemas** | `app/schemas` | Pydantic v2 DTOs for requests/responses. |
| **Core** | `app/core` | Config, JWT/password security, shared dependencies. |

> Why this matters: routers never touch the ORM, services never touch HTTP, and
> repositories never know about business rules. Swapping the DB, adding a real
> LLM provider, or moving to background workers becomes a localized change.

## Data model

```mermaid
erDiagram
    USERS ||--o{ CHAT_SESSIONS : owns
    USERS ||--o| SUBSCRIPTIONS : has
    USERS ||--o{ ANALYTICS_EVENTS : generates
    CHAT_SESSIONS ||--o{ MESSAGES : contains

    USERS {
        uuid id PK
        string email UK
        string hashed_password
        string full_name
        string role "user | admin"
        string plan "free | pro | enterprise"
        bool is_active
        datetime created_at
    }
    CHAT_SESSIONS {
        uuid id PK
        uuid user_id FK
        string title
        datetime updated_at
    }
    MESSAGES {
        uuid id PK
        uuid session_id FK
        string role "user | assistant | system"
        text content
        int tokens
        datetime created_at
    }
    SUBSCRIPTIONS {
        uuid id PK
        uuid user_id FK
        string plan
        string status
        numeric amount
        datetime current_period_end
    }
    ANALYTICS_EVENTS {
        uuid id PK
        uuid user_id FK
        string event_type
        string label
        int value
        datetime created_at
    }
```

## Authentication flow

```mermaid
sequenceDiagram
    participant U as Browser
    participant N as Next.js (/api proxy)
    participant A as FastAPI
    participant D as Database

    U->>N: POST /api/v1/auth/login {email, password}
    N->>A: forward request
    A->>D: fetch user by email
    A->>A: bcrypt.verify(password)
    A-->>U: { access_token (JWT), user }
    Note over U: token stored in localStorage
    U->>N: GET /api/v1/users/me  (Bearer token)
    N->>A: forward
    A->>A: decode + validate JWT
    A-->>U: current user
```

## Chat streaming flow

```mermaid
sequenceDiagram
    participant U as Chat UI
    participant A as FastAPI
    participant AI as AI Service
    participant D as Database

    U->>A: POST /chat/sessions/{id}/stream {content}
    A->>D: load & authorize session
    loop token by token
        A->>AI: stream_reply(prompt)
        AI-->>A: token
        A-->>U: data: {"token": "..."}  (SSE)
    end
    A-->>U: data: [DONE]
    A->>D: persist user + assistant messages, log event
```

The frontend consumes the SSE stream with an async generator
(`streamChat` in `frontend/src/lib/api.ts`) and appends tokens to the active
assistant message in real time.
