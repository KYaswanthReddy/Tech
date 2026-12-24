# Backend API (`backend/`)

Modular Express REST API powering **NextRole** (Jobs & Internships Sharing Hub). Consumes the isolated `database/` package for persistence.

## Folder Structure

- `config/env.js` — Typed environment configuration.
- `middleware/` — Request logging, 404 handler, and centralized error handler.
- `validators/` — Request body & query parameter validation and URL checks.
- `controllers/` — Thin HTTP controllers (`health`, `meta`, `opportunities`, `tracker`).
- `routes/` — Express routers mounted under `/api/*`.
- `app.js` — Testable Express application factory (serves `frontend/dist` when built).
- `server.js` — Production boot entrypoint.
- `tests/api.test.js` — Node built-in unit + integration test suite.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Service & database engine status |
| `GET` | `/api/meta/options` | Allowed enums for filters and forms |
| `GET` | `/api/meta/stats` | Open roles, internships, full-time & tracker KPIs |
| `GET` | `/api/opportunities` | Filterable, searchable, sortable opportunity list |
| `POST` | `/api/opportunities` | Create and validate a new opportunity |
| `GET` | `/api/opportunities/:id` | Fetch opportunity details |
| `PUT` | `/api/opportunities/:id` | Partially or fully update an opportunity |
| `PATCH` | `/api/opportunities/:id/helpful` | Increment helpful vote counter |
| `DELETE` | `/api/opportunities/:id` | Remove opportunity and linked tracker entry |
| `GET` | `/api/tracker` | List all saved/tracked applications |
| `PUT` | `/api/tracker/:opportunityId` | Save or update stage/notes |
| `DELETE` | `/api/tracker/:opportunityId` | Remove opportunity from tracker |

## Commands

```bash
npm install
npm run dev     # Watch mode on :5001
npm test        # Run unit + API integration suite
```
