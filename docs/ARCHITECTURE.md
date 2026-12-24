# NextRole Architecture

## Layer Separation

```mermaid
flowchart LR
  User["Browser (User)"] --> FE["frontend/ (React + Vite)"]
  FE -->|"REST /api/*"| BE["backend/ (Express API)"]
  BE --> Val["Validators & Middleware"]
  Val --> Ctrl["Controllers"]
  Ctrl --> DB["database/ (Repository Facade)"]
  DB -->|"MONGO_URI connected"| Mongo["MongoDB (Mongoose)"]
  DB -->|"Offline fallback"| JSON["database/data/store.json"]
```

## Responsibilities

| Layer | Folder | Responsibility |
| --- | --- | --- |
| Presentation & UX | `frontend/` | Design tokens, light/dark themes, search, filters, spotlight, grid/list views, detail drawer, modal composer, Kanban tracker |
| API & Orchestration | `backend/` | Env config, logging, security headers, validation, REST controllers/routes, error handling, static production serving, automated tests |
| Persistence | `database/` | Shared enums, MongoDB connection manager, Mongoose schemas & indexes, normalization/stats utilities, dual-mode adapters, seed runner |
| Governance | `docs/` & `.github/` | Architecture notes, code review findings, approval checklist, `CODEOWNERS`, PR template |

## Legacy Isolation

The earlier `TechLog` prototype (`client/` and `server/`) remains untouched for safety and is accessible via `npm run techlog:server` and `npm run techlog:client`.
