from fastapi import APIRouter

router = APIRouter(prefix="/v1/demo", tags=["demo"])

ORGANIZATION = "Northline"
QUESTION = "Why did checkout latency breach SLA this week, and what should we do?"
RUN_ID = "run_northline_checkout_sla"
SLO_MS = 300

GRAPH_NODES = (
    {
        "id": "intent_router",
        "name": "Intent router",
        "responsibility": "Classify the request and extract service, time range, and severity.",
        "tools": ["list_metrics"],
    },
    {
        "id": "knowledge_agent",
        "name": "Knowledge agent",
        "responsibility": "Retrieve runbooks, policies, and postmortems with citations.",
        "tools": ["search_knowledge", "get_passage"],
    },
    {
        "id": "analytics_agent",
        "name": "Analytics agent",
        "responsibility": "Read the metric catalog and compare the current window with the prior one.",
        "tools": ["list_metrics", "query_metric", "compare_periods"],
    },
    {
        "id": "briefing_agent",
        "name": "Briefing agent",
        "responsibility": "Draft an executive brief from citations and metric results.",
        "tools": [],
    },
    {
        "id": "action_normalizer",
        "name": "Action normalizer",
        "responsibility": "Turn recommendations into a typed proposal.",
        "tools": [],
    },
    {
        "id": "policy_critic",
        "name": "Policy critic",
        "responsibility": "Check that claims match tool output and the proposal type is allowed.",
        "tools": ["search_knowledge"],
    },
    {
        "id": "human_approval",
        "name": "Human approval",
        "responsibility": "Pause until an operator approves, rejects, or edits the proposal.",
        "tools": [],
    },
    {
        "id": "persist",
        "name": "Persist",
        "responsibility": "Write the brief, proposal, and audit records after a decision.",
        "tools": [],
    },
)

METRIC_POINTS = [
    {"date": "2026-10-31", "checkout_p95_ms": 248, "billing_success_rate": 99.4, "identity_availability": 99.95},
    {"date": "2026-11-01", "checkout_p95_ms": 252, "billing_success_rate": 99.5, "identity_availability": 99.96},
    {"date": "2026-11-02", "checkout_p95_ms": 246, "billing_success_rate": 99.4, "identity_availability": 99.95},
    {"date": "2026-11-03", "checkout_p95_ms": 255, "billing_success_rate": 99.6, "identity_availability": 99.97},
    {"date": "2026-11-04", "checkout_p95_ms": 261, "billing_success_rate": 99.5, "identity_availability": 99.95},
    {"date": "2026-11-05", "checkout_p95_ms": 258, "billing_success_rate": 99.4, "identity_availability": 99.96},
    {"date": "2026-11-06", "checkout_p95_ms": 264, "billing_success_rate": 99.5, "identity_availability": 99.95},
    {"date": "2026-11-07", "checkout_p95_ms": 271, "billing_success_rate": 99.3, "identity_availability": 99.94},
    {"date": "2026-11-08", "checkout_p95_ms": 268, "billing_success_rate": 99.5, "identity_availability": 99.96},
    {"date": "2026-11-09", "checkout_p95_ms": 274, "billing_success_rate": 99.4, "identity_availability": 99.95},
    {"date": "2026-11-10", "checkout_p95_ms": 290, "billing_success_rate": 99.5, "identity_availability": 99.95},
    {"date": "2026-11-11", "checkout_p95_ms": 410, "billing_success_rate": 99.2, "identity_availability": 99.95},
    {"date": "2026-11-12", "checkout_p95_ms": 468, "billing_success_rate": 99.3, "identity_availability": 99.94},
    {"date": "2026-11-13", "checkout_p95_ms": 520, "billing_success_rate": 99.4, "identity_availability": 99.95},
]

OPEN_INCIDENT = {
    "id": "INC-1842",
    "service": "checkout",
    "severity": "high",
    "title": "Checkout p95 is above the 300 ms SLO",
    "opened_at": "2026-11-11T14:20:00Z",
    "status": "investigating",
}

APPROVAL = {
    "id": "apr_checkout_review",
    "type": "schedule_review",
    "title": "Schedule a checkout latency review",
    "status": "pending",
    "risk": "medium",
    "service": "checkout",
    "rationale": "Latency moved above the SLO after the Nov 11 checkout release.",
    "evidence": "checkout_p95 is 520 ms on Nov 13. The SLO is 300 ms.",
    "critic_note": "The latency figure matches the metric result. The proposal type is allowed.",
    "recommended_action": "Ask the checkout owners to review the Nov 11 release.",
}

TRACE = [
    {
        "node_id": "intent_router",
        "status": "completed",
        "latency_ms": 180,
        "summary": "Classified as a mixed analysis and action request for checkout over 7 days.",
    },
    {
        "node_id": "knowledge_agent",
        "status": "completed",
        "latency_ms": 240,
        "summary": "Retrieved the checkout runbook and the latency SLO policy.",
    },
    {
        "node_id": "analytics_agent",
        "status": "completed",
        "latency_ms": 160,
        "summary": "checkout_p95 is 520 ms against a 300 ms SLO.",
    },
    {
        "node_id": "briefing_agent",
        "status": "completed",
        "latency_ms": 410,
        "summary": "Drafted a brief: checkout latency breached after the Nov 11 release.",
    },
    {
        "node_id": "action_normalizer",
        "status": "completed",
        "latency_ms": 90,
        "summary": "Created a schedule_review proposal for the checkout owners.",
    },
    {
        "node_id": "policy_critic",
        "status": "completed",
        "latency_ms": 200,
        "summary": "Confirmed the latency claim and allowed the proposal type.",
    },
    {
        "node_id": "human_approval",
        "status": "awaiting_approval",
        "latency_ms": None,
        "summary": "Waiting for an operator to approve or reject the review.",
    },
    {
        "node_id": "persist",
        "status": "pending",
        "latency_ms": None,
        "summary": "Brief, proposal, and audit records are written after a decision.",
    },
]


@router.get("/overview")
def overview():
    latest = METRIC_POINTS[-1]
    return {
        "organization": ORGANIZATION,
        "demo_mode": True,
        "question": QUESTION,
        "headline": "Checkout latency is above the 300 ms SLO.",
        "kpis": [
            {
                "key": "checkout_p95",
                "label": "Checkout p95",
                "value": f"{latest['checkout_p95_ms']} ms",
                "detail": "SLO 300 ms. Rising since Nov 11.",
                "status": "breach",
            },
            {
                "key": "billing_success",
                "label": "Billing success",
                "value": f"{latest['billing_success_rate']}%",
                "detail": "Within the normal range.",
                "status": "healthy",
            },
            {
                "key": "identity_availability",
                "label": "Identity availability",
                "value": f"{latest['identity_availability']}%",
                "detail": "Within the normal range.",
                "status": "healthy",
            },
            {
                "key": "open_incidents",
                "label": "Open incidents",
                "value": "1",
                "detail": OPEN_INCIDENT["id"],
                "status": "attention",
            },
        ],
        "open_incident": OPEN_INCIDENT,
        "pending_approval": {
            "id": APPROVAL["id"],
            "type": APPROVAL["type"],
            "title": APPROVAL["title"],
            "status": APPROVAL["status"],
            "risk": APPROVAL["risk"],
            "service": APPROVAL["service"],
        },
    }


@router.get("/monitoring")
def monitoring():
    return {
        "organization": ORGANIZATION,
        "question": QUESTION,
        "run_id": RUN_ID,
        "run_status": "awaiting_approval",
        "nodes": list(GRAPH_NODES),
        "events": list(TRACE),
    }


@router.get("/analytics")
def analytics():
    return {
        "service": "checkout",
        "metric": "checkout_p95",
        "unit": "ms",
        "slo_ms": SLO_MS,
        "points": list(METRIC_POINTS),
    }


@router.get("/approvals")
def approvals():
    return {"items": [APPROVAL]}
