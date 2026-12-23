# TechLog

A clean personal homepage for publishing and browsing tech updates, built with the **MERN stack** (MongoDB, Express, React, Node.js).

## Features

- **Publish, edit, and delete tech updates** with title, summary, full content, category, tags, author, reference URL, and featured highlight.
- **Browse & filter fast** by category, keyword search, and sort order (`Latest` / `Most Liked`).
- **Full reader modal** with clean paragraph formatting, upvotes, edit shortcut, and delete confirmation.
- **Live stats strip** showing total updates, categories covered, and upvotes.
- **Dual-mode persistence**: uses **MongoDB + Mongoose** whenever `MONGO_URI` is connected, and seamlessly falls back to a local JSON store (`server/data/posts.json`) when running offline without MongoDB installed.

## Project Structure

```text
.
├── client/                  # React + Vite frontend
│   └── src/
│       ├── api.js
│       ├── components/      # Navbar, Hero, StatsStrip, FilterBar, PostCard, modals, Footer
│       └── App.jsx
├── server/                  # Express + Mongoose backend
│   ├── config/db.js
│   ├── data/                # Seed data & dual-mode store
│   ├── models/Post.js
│   ├── routes/posts.js
│   └── index.js
└── package.json
```

## Quick Start

1. Install dependencies:
   ```bash
   npm run install:all
   ```
2. (Optional) Configure MongoDB:
   ```bash
   cp server/.env.example server/.env
   # set MONGO_URI to your local MongoDB or MongoDB Atlas connection string
   ```
3. Run the backend and frontend in separate terminals:
   ```bash
   npm run dev:server
   npm run dev:client
   ```
4. Open `http://localhost:5173`.

### Production Build

```bash
npm run build
npm start
```

The Express server automatically serves `client/dist` alongside `/api/*` endpoints.

## REST API

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Server & storage status (`mongodb` or `local`) |
| `GET` | `/api/posts` | List updates (`?category=&search=&sort=latest\|popular`) |
| `GET` | `/api/posts/:id` | Get a single update |
| `POST` | `/api/posts` | Create a new update |
| `PUT` | `/api/posts/:id` | Edit an existing update |
| `PATCH` | `/api/posts/:id/like` | Upvote an update |
| `DELETE` | `/api/posts/:id` | Delete an update |
| `GET` | `/api/posts/meta/stats` | Feed stats summary |
| `GET` | `/api/posts/meta/categories` | Supported categories |

## License

MIT
