# Architecture

AI Operations Command Center is an internal operations platform. An operator asks a question. A fixed LangGraph workflow retrieves approved knowledge, queries a metric catalog, drafts a brief, and parks any recommended action until a person approves it.

Phase 1 ships the running shell and Demo Mode. The sections below describe the target system. Where a piece is still a contract, the text says so.

## Runtime

| Piece | Responsibility | Phase 1 |
|---|---|---|
| Next.js on Vercel | Authenticated dashboard, conversation, approvals, monitoring | Dashboard shell on synthetic data |
| FastAPI on Render | The only component that will call Groq, Chroma, and privileged tools | Demo JSON and health check |
| LangGraph | Route, retrieve, analyze, brief, critique, wait, persist | Node catalog only |
| Supabase | Auth, tenant data, metrics, document text, briefs, approvals, checkpoints | Environment contract only |
| ChromaDB | Embeddings for runbooks, policies, and postmortems | Persistent disk path reserved at `/data` |

Groq is the language-model provider. Embeddings use one pinned local model, chosen in the ingestion phase, for both indexing and query.

```mermaid
flowchart LR
  operator[Operator] --> web[Next.js on Vercel]
  web --> auth[Supabase Auth]
  web --> api[FastAPI on Render]
  api --> groq[Groq]
  api --> chroma[Chroma on persistent disk]
  api --> supa[Supabase Postgres]
  api --> graph[LangGraph checkpointer in Postgres]
```

## Request path

1. The browser holds a Supabase session and sends the user JWT. In Demo Mode the dashboard calls the API without a session.
2. FastAPI verifies the JWT, resolves `user_id` and `org_id`, and rejects a caller with no membership. Demo Mode skips this check.
3. The message is stored, a run opens, and the graph starts with trusted identity already in state.
4. The router writes intent. Knowledge search and metric lookup run and join.
5. Briefing writes a structured brief. The action node emits a typed proposal. The critic checks claims against citations and policy.
6. A proposal that needs a decision interrupts the graph. Resume carries approve, reject, or edit.
7. The terminal node writes the brief, the proposal status, and the audit events.

Streaming is a side channel. `runs` and `run_events` are the record. Phase 1 serves one completed sample trace from the Northline seed so Agent Monitoring can show this shape before any model is connected.

## Agent communication

Agents share one typed state. They do not message each other. Each node reads the slices it needs and writes its own slice: intent, citations, metric results, brief, critique, proposal, approval, and revision count.

Tools are bound to the node that may call them. `org_id` is closed over on the server. The model cannot choose the tenant.

One active run is allowed per thread. A second message during an interrupt waits until the approval is resolved.

## Graph state

The compiled graph will carry:

- `thread_id`, `org_id`, `user_id`
- messages
- intent and extracted entities
- retrievals
- analytics results
- brief
- critique
- proposal
- approval decision
- revision count
- trace events

The node order is fixed: intent router, knowledge agent, analytics agent, briefing agent, action normalizer, policy critic, human approval, persist. Knowledge and analytics fan out after the router and join at briefing. The critic may send the brief back once. A second failure stores the brief with an unverified banner.

## Data ownership

Postgres in Supabase holds tenant records, metric observations, chunk text, briefs, proposals, approvals, and audit rows. Chroma holds vectors. Citation text is read from Postgres, so the index can be rebuilt from the source of truth.

Demo Mode keeps the Northline seed in the API process. It does not write to either store.

## Deployment shape

The API runs as one Render web service with a disk mounted at `/data` for the later Chroma index. The checkpointer will use a direct Postgres connection. User-facing reads and writes will use the Supabase client and the caller JWT. Details are in [deployment.md](deployment.md).
