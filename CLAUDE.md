# Plant Tracker

A personal plant collection tracker. Website served at `plants.ljs.me.uk`, hosted on the VPS.

## Project overview

Track a collection of plants with metadata (name, species, source, acquisition date, notes) and associated media (photos, videos including timelapses). The frontend provides rich display of the collection with features like chronological photo views per plant and side-by-side comparison of the same plant over time.

## Architecture

**Monorepo** with three packages:

```
server/          # Fastify REST API (TypeScript, Node)
web/             # React frontend (TypeScript)
shared/          # Shared TypeScript types and constants
data/            # SQLite DB + media files (gitignored, VPS-only)
```

- **Backend:** Fastify + TypeScript, SQLite via better-sqlite3 (or Drizzle ORM)
- **Frontend:** React + TypeScript (Vite)
- **Shared types:** Plant, Photo, Video interfaces defined once in `shared/`, imported by both server and web
- **Media storage:** Files stored on VPS filesystem under `data/media/{plant_id}/`. Database stores metadata and paths.
- **Deployment:** Docker Compose. Caddy reverse proxy at `plants.ljs.me.uk`.

## API design

REST API served by Fastify. All responses are JSON. Media uploads via multipart form data.

Key resource paths:
- `GET/POST /api/plants` — list/create plants
- `GET/PUT/DELETE /api/plants/:id` — single plant CRUD
- `GET/POST /api/plants/:id/photos` — photos for a plant
- `GET/POST /api/plants/:id/videos` — videos for a plant
- `GET /api/plants/:id/timeline` — chronological media for comparison view

## Data model (core entities)

- **Plant:** id, name, species, source, acquired_date, notes, created_at, updated_at
- **Photo:** id, plant_id, file_path, thumbnail_path, taken_at, caption, created_at
- **Video:** id, plant_id, file_path, thumbnail_path, is_timelapse, taken_at, caption, created_at

## Development

### Prerequisites

- Node.js 18+
- Docker & Docker Compose (for deployment)

### Local development

```bash
# Install dependencies (from repo root)
npm install            # installs all workspaces

# Run API server (dev mode with hot reload)
npm run dev -w server

# Run frontend (Vite dev server)
npm run dev -w web

# Run both concurrently
npm run dev
```

### Environment

- `data/` directory is gitignored — it contains the SQLite database and uploaded media
- In development, `data/` lives at the repo root
- In production (Docker), `data/` is a mounted volume

## Git workflow

### Branching

- **`main`** is the production branch. Never commit directly to `main`.
- All work happens on feature/fix branches created from `main`.
- Branch naming: `feat/<short-description>`, `fix/<short-description>`, `chore/<short-description>`.

### Pull requests

- Every change reaches `main` via a pull request.
- PR title: short, imperative mood (e.g. "Add photo upload endpoint").
- PR body: summary of what and why, plus a test plan.
- Create PRs with `gh pr create`. Do not merge PRs automatically — leave for review unless explicitly told to merge.

### Commits

- Write clear, concise commit messages in imperative mood.
- One logical change per commit — don't bundle unrelated changes.
- Keep commits reasonably small and reviewable.

### General

- Run linting/type-checking before committing. Fix errors rather than bypassing them.
- Do not force-push to shared branches.
- Do not commit secrets, credentials, or the `data/` directory.

## Deployment

Docker Compose on the VPS. Caddy entry:

```
plants.ljs.me.uk {
    reverse_proxy localhost:<PORT>
}
```

The API serves both the REST endpoints and the built React frontend (static files).

## Phased roadmap

1. **MVP:** Plant CRUD + photo upload + gallery view per plant
2. **V2:** Timeline/comparison view (photos of one plant over time, side-by-side)
3. **V3:** Video upload and playback (including timelapse videos)
4. **Later:** Search/filter, tags, care logging (watering, repotting), wish lists
