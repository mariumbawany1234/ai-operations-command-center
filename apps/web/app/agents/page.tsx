import { AgentStats } from "@/components/agents/agent-stats";
import { AgentGrid } from "@/components/agents/agent-grid";
import { ExecutionChart } from "@/components/agents/execution-chart";
import { WorkflowMap } from "@/components/agents/workflow-map";

import { ActivityTimeline } from "@/components/overview/activity-timeline";
import { AgentLogs } from "@/components/overview/agent-logs";

import { ExecutionMonitor } 
from "@/components/agents/execution-monitor";

import { ExecutionControl } 
from "@/components/agents/execution-control";

const agents = [
  {
    name: "Business Intelligence Agent",
    role: "Analyzes business data and generates insights",
    status: "Online",
    tasks: "Sales performance analysis",
    runs: "142",
    success: "99.2%",
  },
  {
    name: "Research Agent",
    role: "Collects and summarizes external intelligence",
    status: "Processing",
    tasks: "Market research workflow",
    runs: "86",
    success: "97.8%",
  },
  {
    name: "Report Generator Agent",
    role: "Creates automated business reports",
    status: "Online",
    tasks: "Generating executive report",
    runs: "210",
    success: "99.6%",
  },
  {
    name: "Workflow Orchestrator",
    role: "Coordinates multi-agent execution",
    status: "Online",
    tasks: "Managing agent pipeline",
    runs: "320",
    success: "99.9%",
  },
];

export default function AgentsPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-10">

      <div className="mb-8">
        <h1 className="text-3xl font-semibold">
          AI Agents Command Center
        </h1>

        <p className="mt-2 text-slate-400">
          Monitor autonomous agents, workflows, and AI execution status.
        </p>
      </div>

      
      <AgentStats />

      <ExecutionControl />

      <ExecutionControl />

      <ExecutionMonitor />

      <AgentGrid agents={agents} />

      <AgentGrid agents={agents} />
      <div className="mt-8">
         <ExecutionChart />
      </div>


      <div className="mt-8">
         <WorkflowMap />
      </div>


      <div className="grid gap-8 lg:grid-cols-2 mt-8">

      <ActivityTimeline />

      <AgentLogs />

      </div>


    
    </main>
  );
}