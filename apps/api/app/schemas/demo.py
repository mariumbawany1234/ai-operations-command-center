from pydantic import BaseModel


class Kpi(BaseModel):
    key: str
    label: str
    value: str
    detail: str
    status: str


class IncidentSummary(BaseModel):
    id: str
    service: str
    severity: str
    title: str
    opened_at: str
    status: str


class ProposalSummary(BaseModel):
    id: str
    type: str
    title: str
    status: str
    risk: str
    service: str


class OverviewResponse(BaseModel):
    organization: str
    demo_mode: bool
    question: str
    headline: str
    kpis: list[Kpi]
    open_incident: IncidentSummary
    pending_approval: ProposalSummary


class GraphNode(BaseModel):
    id: str
    name: str
    responsibility: str
    tools: list[str]


class TraceEvent(BaseModel):
    node_id: str
    status: str
    latency_ms: int | None
    summary: str


class MonitoringResponse(BaseModel):
    organization: str
    question: str
    run_id: str
    run_status: str
    nodes: list[GraphNode]
    events: list[TraceEvent]


class MetricPoint(BaseModel):
    date: str
    checkout_p95_ms: int
    billing_success_rate: float
    identity_availability: float


class AnalyticsResponse(BaseModel):
    service: str
    metric: str
    unit: str
    slo_ms: int
    points: list[MetricPoint]


class ApprovalDetail(BaseModel):
    id: str
    type: str
    title: str
    status: str
    risk: str
    service: str
    rationale: str
    evidence: str
    critic_note: str
    recommended_action: str


class ApprovalsResponse(BaseModel):
    items: list[ApprovalDetail]
