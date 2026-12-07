# AI Operations Command Center

An enterprise AI Operations Command Center combining multi-agent orchestration, RAG, analytics, and human-in-the-loop workflows.

An operations lead asks a question in plain language. A fixed LangGraph workflow classifies it, retrieves approved knowledge, queries a governed metric catalog, drafts an executive brief, and parks any recommended action until a person approves it. Every retrieval, tool call, and decision is kept as an audit record.

**Status:** Phase 1 initialization. The API and dashboard run in Demo Mode on synthetic data for Northline, a fictional SaaS company. LangGraph execution, Groq, ChromaDB ingestion, and Supabase authentication are on the roadmap. They are not connected in this revision.

## Problem statement

Operations reviews split across three places: a metrics tool, a document wiki, and a chat thread where someone pastes both. The resulting brief is hard to audit. Numbers are easy to misremember, policy quotes lose their source, and a recommended action can be treated as if it already happened.

This platform keeps those steps in one run. The analytics agent can read only a metric catalog. The knowledge agent returns citations. A proposal is a typed object. Nothing is treated as an executed action until an operator approves it. A reviewer can open Agent Monitoring and see which node produced which claim.

## Architecture overview

```mermaid
flowchart LR
  operator[Operator] --> web[Next.js on Vercel]
  web --> api[FastAPI on Render]
  api --> groq[Groq]
  api --> chroma[ChromaDB]
  api --> supa[Supabase]
```

The browser talks only to the API. Groq is the language-model provider. Supabase holds identity, operational records, chunk text, briefs, and approvals. Chroma holds embeddings. Citation text stays in Postgres so the index can be rebuilt.

Agents share one graph state. They do not chat with each other. The full component map, state fields, and data ownership are in [docs/architecture.md](docs/architecture.md).

## Agent workflow

```mermaid
flowchart TD
  startNode[User message] --> router[Intent router]
  router --> knowledge[Knowledge agent]
  router --> analytics[Analytics agent]
  knowledge --> brief[Briefing agent]
  analytics --> brief
  brief --> action[Action normalizer]
  action --> critic[Policy critic]
  critic --> gate{Proposal needs a person?}
  gate -->|no| persist[Persist]
  gate -->|yes| approval[Human approval]
  approval --> persist
```

Knowledge and analytics fan out and join at the briefing agent. The critic may send a brief back once. Human approval is a graph interrupt, not a model. The node list, tools, and the sample trace are in [docs/agents.md](docs/agents.md).

Phase 1 renders this workflow from a catalog and a seeded run, `run_northline_checkout_sla`. The run is waiting on approval. Persist has not fired.

## Technology stack

| Layer | Choice |
|---|---|
| API | Python 3.12, FastAPI, Pydantic Settings, Uvicorn |
| Workflow | LangGraph fixed StateGraph, Postgres checkpointer |
| Models | Groq, with separate router and brief model settings |
| Retrieval | ChromaDB, chunk text in Supabase |
| Records and auth | Supabase Postgres, Auth, and row-level security |
| Web | Next.js, TypeScript, Tailwind CSS, TanStack Query, Zustand |
| Deploy | Vercel for the web app, Render for the API |

Phase 1 installs the API boot packages and the web packages. The LangGraph, Groq, Chroma, and Supabase packages are pinned in `apps/api/pyproject.toml` under the `ai` extra and are not installed yet.

## Demo scenario

Northline runs checkout, billing, and identity. Checkout p95 is 520 ms on 13 Nov 2026. The SLO is 300 ms. The breach starts the day of the 11 Nov release. Billing and identity stay inside their normal range. Incident `INC-1842` is open. One proposal is pending: schedule a checkout latency review.

The question on the monitoring page is:

> Why did checkout latency breach SLA this week, and what should we do?

Demo Mode is the default. It needs no API keys. The decision buttons on Approvals stay inactive until checkpoint resume exists.

## Project layout

```text
apps/api          FastAPI application and Northline seed
apps/web          Next.js dashboard
docs              Architecture, agents, API, deployment, screenshots
render.yaml       Render blueprint
```

## Run locally

API:

```powershell
cd apps\api
uv sync
uv run uvicorn app.main:app --reload --port 8000
```

Web, in a second terminal:

```powershell
cd apps\web
npm install
npm run dev
```

Open `http://localhost:3000`. The API schema is at `http://localhost:8000/docs`.

API tests:

```powershell
cd apps\api
uv run pytest
```

## Deployment

The API blueprint is `render.yaml`: one Render web service, health check at `/health`, Demo Mode on, and a disk at `/data` for the later Chroma index. The web project root on Vercel is `apps/web`. Set `NEXT_PUBLIC_API_URL` to the Render URL and add that Vercel origin to `CORS_ORIGINS`.

Step-by-step notes are in [docs/deployment.md](docs/deployment.md). The route list is in [docs/api-design.md](docs/api-design.md).

## Future roadmap

1. **Graph and providers.** Compile the StateGraph, call Groq, ingest Northline runbooks into Chroma, and store chunk text in Supabase. Human approval resumes from the Postgres checkpointer.
2. **Product surfaces.** Command transcript with a live trace, knowledge library, stored briefs, and the audit log. Supabase Auth replaces the open demo shell for real data.
3. **Deployed walkthrough.** Render and Vercel with Demo Mode still available, screenshots in [docs/screenshots.md](docs/screenshots.md), and one scripted acceptance scenario.

Out of scope for the first release: SSO, a multi-organization admin UI, autonomous execution of infrastructure changes, and more than one API instance.

## License

MIT. See [LICENSE](LICENSE).
