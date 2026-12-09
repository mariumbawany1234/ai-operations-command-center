export type Kpi = {
  key: string;
  label: string;
  value: string;
  detail: string;
  status: string;
};

export type IncidentSummary = {
  id: string;
  service: string;
  severity: string;
  title: string;
  opened_at: string;
  status: string;
};

export type ProposalSummary = {
  id: string;
  type: string;
  title: string;
  status: string;
  risk: string;
  service: string;
};

export type Overview = {
  organization: string;
  demo_mode: boolean;
  question: string;
  headline: string;
  kpis: Kpi[];
  open_incident: IncidentSummary;
  pending_approval: ProposalSummary;
};

export type GraphNode = {
  id: string;
  name: string;
  responsibility: string;
  tools: string[];
};

export type TraceEvent = {
  node_id: string;
  status: string;
  latency_ms: number | null;
  summary: string;
};

export type Monitoring = {
  organization: string;
  question: string;
  run_id: string;
  run_status: string;
  nodes: GraphNode[];
  events: TraceEvent[];
};

export type MetricPoint = {
  date: string;
  checkout_p95_ms: number;
  billing_success_rate: number;
  identity_availability: number;
};

export type Analytics = {
  service: string;
  metric: string;
  unit: string;
  slo_ms: number;
  points: MetricPoint[];
};

export type ApprovalDetail = {
  id: string;
  type: string;
  title: string;
  status: string;
  risk: string;
  service: string;
  rationale: string;
  evidence: string;
  critic_note: string;
  recommended_action: string;
};

export type Approvals = {
  items: ApprovalDetail[];
};

export type Health = {
  status: string;
  service: string;
  version: string;
  demo_mode: boolean;
};

export type AgentStatus =
  | "idle"
  | "running"
  | "completed"
  | "failed";


export type ExecutionAgent = {
  id: string;
  name: string;
  icon: string;
  status: AgentStatus;
  latency: string;
  tokens: number;
  action: string;
};


export type ExecutionStatus = {
  execution_id: string;
  status: string;
  started_at: number | null;
  agents: ExecutionAgent[];
};