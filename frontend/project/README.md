# SCAMSHIELD — Frontend

AI/ML-based detection of fraudulent SMS messages, emails, scam job offers and phishing
URLs — with plain-language explanations of every verdict.

**Tagline:** THINK BEFORE YOU CLICK. STAY AHEAD OF THREATS.

This repository folder contains the **frontend module** (Member 1) of the six-member
ScamShield team project. It is fully integration-ready: all analysis logic lives behind
a service layer and can be switched between a self-contained DEMO MODE and the team's
REAL backend API using environment variables only.

---

## Setup

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build
npm run preview  # preview the production build
```

Copy `.env.example` to `.env` and adjust as needed (see "Demo vs Real API mode").

---

## Pages

| Route | Page | Contents |
| --- | --- | --- |
| `/` | Home | Cinematic hero, features, detection types, 3-step How It Works, security awareness |
| `/dashboard` | Dashboard | Total/safe/suspicious/phishing stat cards, threat distribution pie, 7-day scan activity bar chart, recent activity (Recharts) |
| `/scan/message` | Message & Email Scanner | SMS/Email selector, textarea with character counter, sample loader, validation, analyzing animation, result card with highlighted suspicious terms |
| `/scan/url` | URL Scanner | URL input with validation, scan/clear, characteristics table (length, symbols, host, protocol), detected features, explanation. Submitted URLs are never opened |
| `/history` | Threat History | Searchable/filterable scan records (type + verdict), expandable analysis detail, empty states |
| `/about` | About / How It Works | Project intro, scam awareness, ML classification, explainability, workflow (USER INPUT → BACKEND API → ML ANALYSIS → EXPLANATION → RESULTS), stack, limitations |

## Demo vs Real API mode

- **DEMO MODE** (`VITE_USE_MOCK=true`): mock services generate deterministic sample
  predictions with simulated latency. Every demo surface is clearly labelled.
- **REAL API MODE** (`VITE_USE_MOCK=false`): scans call the real backend. Network
  failures, HTTP errors and malformed responses surface explicit error messages —
  failed real requests are **never** silently replaced with fake results.

## Frontend structure

```
src/
├── components/        # Layout, Header (menu drawer + search), Footer, PageHeader,
│                      # ShieldLogo (SVG), scanFeedback (analyzing/error/result), analysisUI
├── pages/             # One file per route (6 pages)
├── services/          # API layer — all backend logic lives here, never in components
│   ├── api.ts             # fetch wrapper, base URL, mode flag, error taxonomy
│   ├── messageService.ts  # POST /api/v1/analyze/message
│   ├── urlService.ts      # POST /api/v1/analyze/url
│   ├── historyService.ts  # GET /api/v1/history (real mode)
│   └── mockService.ts     # demo-mode prediction engine + sample data
├── types.ts           # shared TypeScript interfaces (API contract types)
└── index.css          # Tailwind theme: black base, gold/cyan accents, tech utilities
```

## Environment variables

| Variable | Default | Purpose |
| --- | --- | --- |
| `VITE_API_BASE_URL` | `http://localhost:8000` | Base URL of the backend service |
| `VITE_USE_MOCK` | `true` | `true` = demo mode, `false` = real API mode |

## API contract

See [`docs/API_CONTRACT.md`](docs/API_CONTRACT.md) for the full proposed request/response
formats, and [`docs/TEAM_INTEGRATION.md`](docs/TEAM_INTEGRATION.md) for CORS requirements
and the integration checklist.

## Team responsibilities

| Member | Module | Repo folder |
| --- | --- | --- |
| 1 | Frontend (this code) | `frontend/` |
| 2 | Python Flask/FastAPI backend | `backend/` |
| 3 | SMS & email ML detection | `ml/message_detection/` |
| 4 | Phishing URL ML detection | `ml/url_detection/` |
| 5 | Database & data management | `database/` |
| 6 | Explainability, testing, deployment | `explainability/`, `tests/`, `docs/` |

## Notes

- No authentication, payments or third-party paid services are used or stubbed.
- History in demo mode uses clearly-labelled mock records; real mode expects the
  `GET /api/v1/history` endpoint and shows an explicit error until it exists.
