# Database Layer (`database/`)

Isolated persistence package for **NextRole** (Jobs & Internships Sharing Hub).

## Contents

- `config/constants.js` — Shared enums for opportunity types, work modes, domains, batches, tracker stages, currencies, and sort modes.
- `config/connection.js` — MongoDB connection lifecycle manager with graceful fallback to a persistent local JSON store when `MONGO_URI` is absent or unreachable.
- `models/Opportunity.js` — Mongoose schema with compound and text indexes for opportunities.
- `models/ApplicationTrack.js` — Mongoose schema for saved jobs & application stage tracking.
- `adapters/utils.js` — Input normalization, compensation parser, deadline checks, regex escaping, and KPI stats calculation.
- `adapters/mongoAdapter.js` — MongoDB adapter using Mongoose models.
- `adapters/jsonAdapter.js` — Local JSON file adapter (`database/data/store.json`, gitignored).
- `adapters/index.js` — Unified facade delegating to the active storage engine.
- `seeds/opportunities.js` & `seeds/runSeed.js` — Seed dataset (10 realistic jobs/internships) and CLI runner.

## Commands

```bash
npm install
npm run seed          # Seeds only if empty
npm run seed:reset    # Clears and re-seeds opportunities
```
