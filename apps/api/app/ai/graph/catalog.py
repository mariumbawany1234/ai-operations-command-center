from dataclasses import dataclass


@dataclass(frozen=True)
class GraphNodeSpec:
    id: str
    name: str
    responsibility: str
    tools: tuple[str, ...]


GRAPH_NODES: tuple[GraphNodeSpec, ...] = (
    GraphNodeSpec(
        id="intent_router",
        name="Intent router",
        responsibility="Classify the request and extract service, time range, and severity.",
        tools=("list_metrics",),
    ),
    GraphNodeSpec(
        id="knowledge_agent",
        name="Knowledge agent",
        responsibility="Retrieve runbooks, policies, and postmortems with citations.",
        tools=("search_knowledge", "get_passage"),
    ),
    GraphNodeSpec(
        id="analytics_agent",
        name="Analytics agent",
        responsibility="Read the metric catalog and compare the current window with the prior one.",
        tools=("list_metrics", "query_metric", "compare_periods"),
    ),
    GraphNodeSpec(
        id="briefing_agent",
        name="Briefing agent",
        responsibility="Draft an executive brief from citations and metric results.",
        tools=(),
    ),
    GraphNodeSpec(
        id="action_normalizer",
        name="Action normalizer",
        responsibility="Turn recommendations into a typed proposal.",
        tools=(),
    ),
    GraphNodeSpec(
        id="policy_critic",
        name="Policy critic",
        responsibility="Check that claims match tool output and the proposal type is allowed.",
        tools=("search_knowledge",),
    ),
    GraphNodeSpec(
        id="human_approval",
        name="Human approval",
        responsibility="Pause until an operator approves, rejects, or edits the proposal.",
        tools=(),
    ),
    GraphNodeSpec(
        id="persist",
        name="Persist",
        responsibility="Write the brief, proposal, and audit records after a decision.",
        tools=(),
    ),
)
