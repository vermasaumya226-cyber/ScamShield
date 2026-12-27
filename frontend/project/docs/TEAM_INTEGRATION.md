# Team Integration Guide

How the frontend module plugs into the shared monorepo and the rest of the team's work.

## Repository layout

The team repo (`ScamShield/`) contains one folder per member. This project lives in
`frontend/` — copy its contents there (the folder is independently installable:

```bash
cd frontend
npm install
npm run dev
```

```
ScamShield/
├── frontend/              ← Member 1 (this project)
├── backend/               ← Member 2 (Flask/FastAPI service)
├── ml/message_detection/  ← Member 3
├── ml/url_detection/      ← Member 4
├── database/              ← Member 5
├── explainability/        ← Member 6
├── tests/
├── docs/
├── README.md
└── .gitignore
```

The frontend does not import, generate or modify any other member's folder.

## Switching from demo to real API

1. Backend (Member 2) runs locally, e.g. on port 8000.
2. In `frontend/.env`:
   ```
   VITE_API_BASE_URL=http://localhost:8000
   VITE_USE_MOCK=false
   ```
3. Restart the dev server (env vars are read at build time).

Nothing in the UI code changes — the mode switch is handled entirely inside
`src/services/`. Components call `messageService` / `urlService`, which route to either
mock or real implementations based on `VITE_USE_MOCK`.

## Integration checklist (Member 2)

- [ ] Endpoints implemented per `docs/API_CONTRACT.md`
- [ ] CORS enabled for the frontend origin (see contract §5)
- [ ] `prediction` values exactly `safe` | `suspicious` | `phishing`
- [ ] `risk_level` values exactly `low` | `medium` | `high` | `critical`
- [ ] `confidence` returned as a 0–1 number (or omitted — the UI handles both)
- [ ] `timestamp` returned as ISO-8601
- [ ] Errors returned as JSON with proper HTTP status codes

## Where the frontend expects things

| Concern | Location |
| --- | --- |
| Endpoint paths | `src/services/api.ts` (`ENDPOINTS`) |
| Response types | `src/types.ts` |
| Demo prediction logic | `src/services/mockService.ts` (reference for expected behaviour) |
| Mode flag | `VITE_USE_MOCK`, read in `src/services/api.ts` |

If the agreed contract changes, update `api.ts`, `types.ts` and `docs/API_CONTRACT.md`
together in the same commit.

## Frontend behaviours the backend should know about

- Message text is validated client-side to 10–4000 characters; the backend should
  still validate independently.
- URLs are validated to be well-formed `http(s)` addresses client-side; the backend
  must **never** fetch a submitted URL — analysis is text/structure only.
- In real mode, history (`GET /api/v1/history`) failing shows an explicit error banner;
  the frontend does not fall back to demo records.
