# API design

Base URL in local Demo Mode: `http://localhost:8000`.

Interactive schema: `/docs`.

Phase 1 allows `GET` only. Responses are synthetic Northline data when `DEMO_MODE=true`, which is the default.

## Phase 1 routes

| Method and path | Response |
|---|---|
| `GET /health` | Service name, version, and demo flag |
| `GET /api/v1/demo/overview` | KPIs, the open incident, and the pending proposal |
| `GET /api/v1/demo/monitoring` | Node catalog and the sample run trace |
| `GET /api/v1/demo/analytics` | Fourteen-day metric snapshot |
| `GET /api/v1/demo/approvals` | The sample approval queue |

`/health` stays outside `/api/v1` so the Render health check is stable.

## Planned routes

These routes arrive with authentication, the compiled graph, and Supabase. They are not registered in Phase 1.

| Method and path | Purpose |
|---|---|
| `GET /api/v1/me` | Profile and organization from the verified JWT |
| `POST /api/v1/threads` | Open a conversation |
| `GET /api/v1/threads` | List threads for the organization |
| `GET /api/v1/threads/{id}` | Thread, messages, and the latest run |
| `POST /api/v1/threads/{id}/messages` | Store a message and start a run. SSE stream of node events |
| `GET /api/v1/runs/{id}` | Run status and event log |
| `POST /api/v1/runs/{id}/resume` | Approval decision. Resumes the checkpoint |
| `GET /api/v1/approvals` | Live approval queue |
| `POST /api/v1/documents` | Register a file and ingest it |
| `GET /api/v1/documents` | Library and ingest status |
| `GET /api/v1/metrics` | Catalog and series for the analytics page |
| `GET /api/v1/briefs` | Stored briefs |
| `GET /api/v1/audit` | Tool calls, retrievals, and approvals |

## Contracts that stay in place

- Tenant identity comes from the verified token, then from graph state. Tool arguments will not accept an organization id from the model.
- Briefs and proposals will be Pydantic models. A payload that fails validation fails the node and is stored as a run error.
- Numeric claims in a brief must match a metric result already in state.
- Proposal types stay on the enum in [agents.md](agents.md).
- Demo routes remain available so a reviewer can open the product without provider keys. A later phase can hide them outside local development.
