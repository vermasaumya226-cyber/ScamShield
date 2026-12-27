# ScamShield API Contract (Proposed)

This document describes the REST contract between the frontend (Member 1) and the
backend (Member 2). It is a **proposal to be agreed upon** — field names below match
what the frontend already parses, so the backend should either implement them or the
team should update `src/services/api.ts` + `src/types.ts` together.

Base URL is configured via `VITE_API_BASE_URL` (default `http://localhost:8000`).
All bodies are JSON; all responses use HTTP status codes.

---

## 1. POST `/api/v1/analyze/message`

Analyzes an SMS or email body.

**Request**

```json
{
  "text": "CONGRATULATIONS! You won $2,500,000...",
  "message_type": "sms"
}
```

| Field | Type | Notes |
| --- | --- | --- |
| `text` | string | Message body, required, 10–4000 chars recommended |
| `message_type` | `"sms"` \| `"email"` | Channel hint for the model |

**Response `200`**

```json
{
  "prediction": "phishing",
  "risk_level": "critical",
  "confidence": 0.91,
  "explanation": "The message combines urgency pressure with a monetary lure and a credential request...",
  "suspicious_terms": ["$", "URGENT", "verify", "account"],
  "suspicious_features": ["Urgency / deadline pressure language", "Credential / account detail request"],
  "timestamp": "2026-12-27T10:15:30Z",
  "message_type": "sms"
}
```

| Field | Type | Required |
| --- | --- | --- |
| `prediction` | `"safe"` \| `"suspicious"` \| `"phishing"` | yes |
| `risk_level` | `"low"` \| `"medium"` \| `"high"` \| `"critical"` | yes |
| `confidence` | number 0–1 | optional (frontend renders "not provided" if absent) |
| `explanation` | string | yes |
| `suspicious_terms` | string[] | optional, defaults `[]` |
| `suspicious_features` | string[] | optional, defaults `[]` |
| `timestamp` | ISO-8601 string | yes |
| `message_type` | `"sms"` \| `"email"` | echo of request |

---

## 2. POST `/api/v1/analyze/url`

Analyzes a URL **as text only** — the backend must never fetch/open the target.

**Request**

```json
{ "url": "https://secure-paypal-verify.com/account/login" }
```

**Response `200`**

```json
{
  "prediction": "phishing",
  "risk_level": "critical",
  "confidence": 0.88,
  "explanation": "The URL structure strongly resembles known phishing infrastructure...",
  "suspicious_terms": [],
  "suspicious_features": ["Brand name lookalike spelling", "Credential-related keywords in path"],
  "timestamp": "2026-12-27T10:15:30Z",
  "url": "https://secure-paypal-verify.com/account/login",
  "url_length": 49
}
```

Extra fields beyond the message contract:

| Field | Type | Required |
| --- | --- | --- |
| `url` | string | echo of request |
| `url_length` | number | optional (frontend falls back to computing it) |

---

## 3. GET `/api/v1/history` (used by Threat History in real mode)

Returns an array of past scans, newest first:

```json
[
  {
    "id": "42",
    "scan_type": "message",
    "title": "SMS: Prize claim request",
    "prediction": "phishing",
    "risk_level": "critical",
    "confidence": 0.91,
    "timestamp": "2026-12-27T10:15:30Z",
    "detail": "Explanation text..."
  }
]
```

Optional suggested filters the backend may implement via query params:
`?type=message|url&prediction=safe|suspicious|phishing&q=<substring>`.

---

## 4. Error format (any endpoint)

```json
{ "error": "Human-readable message" }
```

- `400` — invalid/missing fields
- `422` — input failed model preprocessing
- `500` — internal analysis failure

The frontend classifies failures as `network` (server unreachable), `http` (non-2xx
status) or `invalid_response` (malformed JSON / missing `prediction` field) and shows
each case distinctly. It never substitutes mock results for real API failures.

## 5. CORS requirements (backend, Member 2)

The browser calls the backend directly, so responses must include:

```
Access-Control-Allow-Origin: *            (or the frontend origin)
Access-Control-Allow-Methods: POST, GET, OPTIONS
Access-Control-Allow-Headers: Content-Type
```

Flask: `flask-cors`. FastAPI: `CORSMiddleware` with `allow_origins`, `allow_methods=["*"]`,
`allow_headers=["*"]`. Preflight `OPTIONS` requests must return 2xx.
