# Code Review Report — NextRole

**Review Date:** 2026-12-24
**Scope:** `database/`, `backend/`, `frontend/`, root config, and governance docs
**Reviewer:** Automated engineering review pass prior to PR approval request

## Findings & Resolutions

| # | Severity | File(s) | Finding | Status |
| --- | --- | --- | --- | --- |
| 1 | **High** | `database/adapters/utils.js` | `parseCompensationValue()` missed spaced monthly/hourly strings like `"₹45,000 / mo"` and matched stray `"k"` letters, causing wrong sort order for compensation. Caught by `backend/tests/api.test.js`. | **Fixed** (`1554884`) — regex now handles optional whitespace, `per month`, `per hour`, word-boundary `k`, and USD FX conversion. |
| 2 | **Medium** | `backend/app.js` | Express emitted `X-Powered-By` and lacked baseline HTTP hardening headers. | **Fixed** — disabled `x-powered-by` and added `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, and `Referrer-Policy`. |
| 3 | **Medium** | `frontend/src/utils/formatters.js`, `OpportunityCard.jsx`, `SpotlightCard.jsx`, `OpportunityListRow.jsx`, `DetailDrawer.jsx` | External `applyUrl` links should validate protocol on render as defense-in-depth against seeded/tampered non-HTTP URLs, and `rel` should include `noopener noreferrer`. | **Fixed** — added `safeExternalUrl()` guard and updated all external anchors. |
| 4 | **Low** | `frontend/src/utils/formatters.js` | `toISOString().slice(0, 10)` relies on implicit UTC string formatting; explicit UTC year/month/day extraction clarifies date-only behavior for `<input type="date">`. | **Fixed** — switched to explicit UTC component formatting. |
| 5 | **Low** | `frontend/src/components/EmptyState.jsx`, `TrackerBoard.jsx` | Empty tracker state reused the `"Reset Filters"` button label instead of `"Explore Opportunities"`. | **Fixed** — added `resetLabel` prop. |
| 6 | **Low** | `frontend/src/components/OpportunityModal.jsx` | Browser native HTML5 tooltip validation bypassed the styled inline `.form-error` banner. | **Fixed** — added `noValidate` on `<form>`. |
| 7 | **Low** | `frontend/src/App.jsx`, `HeroSearch.jsx` | Background page scrolled behind open drawer/modal overlays; empty `.card-grid` wrapper rendered when Spotlight held the only listing; `Reset all` chip stayed hidden when only `hideExpired=false` was toggled. | **Fixed** — added body scroll lock, conditional grid render, and `hideExpired` check. |

## Remaining Recommendations (Non-Blocking)

- Add user authentication (JWT or OAuth) before enabling public write/delete access in a shared multi-user deployment.
- Add rate limiting (`express-rate-limit`) and structured request IDs in production.
- Add React component tests (Vitest + Testing Library) and CI workflow (`.github/workflows/ci.yml`) to gate PR merges automatically.
- Remove legacy `client/` and `server/` directories in a separate cleanup PR once NextRole is merged and verified.

## Review Decision

**Ready for approval request** once collaborator/reviewer sign-off is completed on GitHub. Note: GitHub prevents PR authors from self-approving their own PRs; request approval from a collaborator or second account.
