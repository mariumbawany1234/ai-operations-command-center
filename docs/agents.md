# Agents

The workflow is a fixed LangGraph `StateGraph`. A node either runs, is skipped by a conditional edge, or interrupts. Phase 1 publishes this catalog through `GET /api/v1/demo/monitoring`. It does not call a model and it does not compile the graph.

Two Groq model slots will live in configuration: a fast model for routing and critique, and a stronger model for the brief.

## Intent router

Classifies the ask as knowledge, metrics, a brief, an action, or a mix. Extracts service, time range, and severity, then chooses the branch.

Tools: `list_metrics`.

## Knowledge agent

Retrieves runbooks, policies, and postmortems. Every passage carries a document id and a chunk id.

Tools: `search_knowledge`, `get_passage`.

## Analytics agent

Answers from the metric catalog. It compares periods and reports threshold breaches defined on the metric. It has no SQL console.

Tools: `list_metrics`, `query_metric`, `compare_periods`.

## Briefing agent

Writes the executive brief: situation, evidence, impact, recommendations, and a chart spec the UI can render. It consumes graph state and has no tools.

## Action normalizer

Converts recommendations into zero or more proposals. The allowed types are `schedule_review`, `open_followup`, and `draft_stakeholder_note`. It has no tools. Output is schema-validated.

## Policy critic

Checks that numeric claims match tool output, that policy statements cite a passage, and that the proposal type is allowed. It may send the brief back one time.

Tools: `search_knowledge`, limited to policy documents.

## Human approval

This node is not a model. The graph interrupts. The resume payload is `approve`, `reject`, or `edit`, plus a comment. Phase 1 shows a pending Northline proposal and does not accept a decision.

## Persist

Writes the brief, the proposal, and the audit rows after a decision. These writes go through repositories, not through model tools.

## Demo trace

The sample run `run_northline_checkout_sla` stops on human approval. Persist stays pending. That is the trace rendered on the Agent Monitoring page.
