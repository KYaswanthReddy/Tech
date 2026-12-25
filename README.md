# NextRole — Jobs & Internships Sharing Hub

A full-stack **Jobs & Internships info sharing platform** designed with clean editorial UI/UX and separated **`frontend/`**, **`backend/`**, and **`database/`** folders.

## Key Features

- **Curated Feed & Spotlight Search**: Search by role, company, skill, city, or batch year (`/` shortcut), plus quick filter chips.
- **Filter Studio**: Filter by role type (`Internship`, `Full-Time`, `Contract`, `Fellowship`), work mode (`Remote`, `Hybrid`, `Onsite`), domain, batch, verified status, and closing-soon deadlines.
- **Grid & Compact List Views**: Switch layouts instantly with deterministic company monograms, deadline urgency badges, compensation tags, and upvotes.
- **Light & Dark Editorial Themes**: Persisted theme toggle (`useTheme`) tuned for high readability.
- **Slide-Over Detail Drawer**: Read full responsibilities, requirements, perks, referral notes, copy apply links, upvote, edit/delete, and update your application stage.
- **Kanban Application Tracker**: Organize saved roles across `Saved`, `Applied`, `Interview`, `Offer`, and `Rejected` stages with private notes.
- **Dual-Mode Database**: Uses **MongoDB + Mongoose** whenever `MONGO_URI` is connected, and seamlessly falls back to a local JSON store (`database/data/store.json`) offline.

## Folder Structure

```text
.
├── frontend/          # React + Vite UI/UX workspace
├── backend/           # Express REST API, validators, middleware & tests
├── database/          # Mongoose models, dual-mode adapters, seeds & utils
├── docs/              # Architecture, code review findings & approval checklist
├── .github/           # CODEOWNERS & pull request template
├── client/            # Legacy TechLog frontend (preserved)
└── server/            # Legacy TechLog backend (preserved)
```

## Quick Start

```bash
# 1. Install all three packages
npm run install:all

# 2. (Optional) Configure MongoDB in backend/.env from backend/.env.example
#    Without MONGO_URI, the database package uses a persistent local JSON store.

# 3. Run backend tests & build frontend
npm test
npm run build

# 4. Run locally
npm run dev:backend    # http://localhost:5001
npm run dev:frontend   # http://localhost:5174

# Or single-port production mode
npm start              # http://localhost:5001 (serves frontend/dist)
```

## Keyboard Shortcuts

- `/` — Focus the spotlight search bar
- `n` — Open the Share Opportunity modal
- `Esc` — Close open drawers, modals, or mobile filters

## Documentation

- [Architecture Overview](docs/ARCHITECTURE.md)
- [Code Review Report](docs/CODE_REVIEW.md)
- [Approval Checklist](docs/APPROVAL_CHECKLIST.md)
- [Database Layer](database/README.md) · [Backend API](backend/README.md) · [Frontend UI/UX](frontend/README.md)

## License

MIT
