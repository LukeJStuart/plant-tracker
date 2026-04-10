# Plant Tracker

A personal plant collection tracker with photo and video management. Hosted at [plants.ljs.me.uk](https://plants.ljs.me.uk).

## Features (planned)

- Track plants with metadata (name, species, source, acquisition date, notes)
- Upload and browse photos per plant
- Chronological timeline view for comparing plant growth over time
- Timelapse video support

## Tech stack

- **Backend:** Fastify + TypeScript, SQLite (via Drizzle ORM + better-sqlite3)
- **Frontend:** React + TypeScript (Vite)
- **Monorepo:** npm workspaces with shared type definitions
- **Deployment:** Docker Compose with Caddy reverse proxy

## Prerequisites

- Node.js 18+
- npm 7+ (for workspace support)

## Getting started

```bash
git clone https://github.com/LukeJStuart/plant-tracker.git
cd plant-tracker
npm install
npm run dev
```

The API server runs on `http://localhost:3001` and the frontend on `http://localhost:5173`.
The frontend proxies `/api/*` requests to the backend automatically.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start API and frontend dev servers concurrently |
| `npm run build` | Build all packages for production |
| `npm run lint` | Run ESLint across all packages |
| `npm run typecheck` | Type-check all packages via project references |

## Project structure

```
server/     Fastify REST API
web/        React frontend (Vite)
shared/     Shared TypeScript types
data/       SQLite DB + media files (gitignored)
```
