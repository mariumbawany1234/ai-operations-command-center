# Deployment

The web app deploys to Vercel. The API deploys to Render. Supabase hosts Auth and Postgres when those phases land. Phase 1 can be deployed with Demo Mode and no provider keys.

## Local

API:

```powershell
cd apps\api
uv sync
uv run uvicorn app.main:app --reload --port 8000
```

Web:

```powershell
cd apps\web
npm install
npm run dev
```

The dashboard expects the API at `http://localhost:8000`. Override it with `NEXT_PUBLIC_API_URL`.

Python is 3.12, from `.python-version`.

## Render

`render.yaml` defines one Python web service:

- Root directory `apps/api`
- Build: `pip install uv && uv sync --frozen --no-dev`
- Start: `uv run uvicorn app.main:app --host 0.0.0.0 --port $PORT`
- Health check: `/health`
- Disk `chroma` mounted at `/data` for the later vector index
- `DEMO_MODE=true` so the first deploy serves Northline data

The disk requires a Render plan that supports persistent disks. The blueprint uses the starter plan for that reason. Phase 1 does not write to the disk.

Set `CORS_ORIGINS` to the Vercel origin before pointing the dashboard at Render. Secret values stay in the Render dashboard. The blueprint marks them `sync: false` so they are not committed.

The checkpointer will use `DATABASE_URL` on Supabase's direct connection, or the session pooler. The transaction pooler is a poor fit for that session. Application CRUD will use the Supabase client.

One API instance is the v1 shape, because Chroma will live on the instance disk. A second instance needs a shared Chroma server.

## Vercel

Import the repository and set the project root to `apps/web`.

Environment:

- `NEXT_PUBLIC_API_URL` — the Render service URL

The Phase 1 UI calls the API from the browser, so the API CORS list must include the Vercel domain.

## Environment contract

See `.env.example`. Names only belong in git.

| Name | Where it is used |
|---|---|
| `DEMO_MODE` | API. Default `true` |
| `GROQ_API_KEY`, `GROQ_ROUTER_MODEL`, `GROQ_BRIEF_MODEL` | Later model calls |
| `SUPABASE_URL`, `SUPABASE_ANON_KEY` | Later browser and API auth |
| `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_JWT_SECRET` | API only |
| `DATABASE_URL` | LangGraph checkpointer |
| `CHROMA_PATH` | Vector index. `/data/chroma` on Render |
| `CORS_ORIGINS` | API |
| `NEXT_PUBLIC_API_URL` | Web |

`GROQ_API_KEY`, the service-role key, the JWT secret, and `DATABASE_URL` stay on the API.
