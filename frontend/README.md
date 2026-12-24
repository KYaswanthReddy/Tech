# Frontend UI/UX (`frontend/`)

React + Vite interface for **NextRole** (Jobs & Internships Sharing Hub).

## Highlights

- **Editorial Light & Dark Themes** (`styles/tokens.css` + `useTheme`)
- **Spotlight Search + Quick Chips** with `/` search and `n` compose shortcuts
- **Responsive Two-Column Filter Studio** (`FilterSidebar` collapses into a drawer on mobile)
- **Featured Spotlight, Grid & List Views** with deterministic company monograms
- **Slide-Over Detail Drawer** with requirements, referral notes, copy link, upvote, edit/delete, and stage tracker
- **Kanban Application Tracker** (`Saved`, `Applied`, `Interview`, `Offer`, `Rejected`)
- **Skeleton Loaders, Empty States & Toast Notification Stack**

## Commands

```bash
npm install
npm run dev       # Vite dev server on :5174 proxying /api -> :5001
npm run build     # Production build into frontend/dist/
```
