export type AgentStatus =
  | "idle"
  | "running"
  | "completed"
  | "failed";


export interface AgentRuntime {
  id: string;
  name: string;
  icon: string;
  status: AgentStatus;
  latency: string;
  tokens: number;
  action: string;
}


export const initialAgents: AgentRuntime[] = [
  {
    id: "1",
    name: "Planner Agent",
    icon: "🧠",
    status: "running",
    latency: "420ms",
    tokens: 1240,
    action: "Created execution plan",
  },

  {
    id: "2",
    name: "Research Agent",
    icon: "🔎",
    status: "completed",
    latency: "1.8s",
    tokens: 3420,
    action: "Collected market intelligence",
  },

  {
    id: "3",
    name: "RAG Agent",
    icon: "📚",
    status: "running",
    latency: "760ms",
    tokens: 2140,
    action: "Retrieving knowledge context",
  },

  {
    id: "4",
    name: "Analytics Agent",
    icon: "📊",
    status: "idle",
    latency: "-",
    tokens: 0,
    action: "Waiting for execution",
  },

  {
    id: "5",
    name: "Decision Agent",
    icon: "⚖️",
    status: "idle",
    latency: "-",
    tokens: 0,
    action: "Awaiting analysis",
  },

  {
    id: "6",
    name: "Report Generator",
    icon: "📄",
    status: "completed",
    latency: "2.1s",
    tokens: 4800,
    action: "Generated executive report",
  },
];