import { Sidebar } from "@/components/shell/sidebar";
import { Topbar } from "@/components/shell/topbar";
import { KpiStrip } from "@/components/overview/kpi-strip";
import { AgentLogs } from "@/components/overview/agent-logs";
import { ActivityTimeline } from "@/components/overview/activity-timeline";

const kpis = [
  {
    key: "agents",
    label: "Active Agents",
    value: "5",
    detail: "Multi-agent system online",
    status: "healthy",
  },
  {
    key: "workflows",
    label: "Workflows",
    value: "12",
    detail: "Automations running",
    status: "healthy",
  },
  {
    key: "alerts",
    label: "Alerts",
    value: "3",
    detail: "Needs attention",
    status: "attention",
  },
  {
    key: "uptime",
    label: "System Uptime",
    value: "99.9%",
    detail: "Last 30 days",
    status: "healthy",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 md:flex">
      <Sidebar />

      <main className="flex-1">
        <Topbar />

        <section className="space-y-6 p-4 md:p-8">

          <div>
            <h1 className="text-2xl font-semibold">
              Operations Overview
            </h1>

            <p className="mt-1 text-sm text-slate-400">
              Monitor AI agents, workflows, and business intelligence signals.
            </p>
          </div>


          <KpiStrip kpis={kpis} />


          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">

            <h2 className="text-lg font-medium">
              AI Operations Dashboard
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Your enterprise multi-agent workspace is ready.
            </p>

          </div>


          {/* AI Agent Monitoring */}
          <AgentLogs />


          {/* Live AI Activity Stream */}
          <ActivityTimeline />


        </section>

      </main>
    </div>
  );
}