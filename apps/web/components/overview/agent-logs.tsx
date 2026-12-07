"use client";

import { Activity, CheckCircle2, AlertTriangle, Clock } from "lucide-react";

const logs = [
  {
    agent: "Research Agent",
    action: "Analyzed customer intelligence data",
    status: "success",
    time: "2 min ago",
  },
  {
    agent: "RAG Agent",
    action: "Retrieved 24 relevant documents",
    status: "success",
    time: "5 min ago",
  },
  {
    agent: "Analytics Agent",
    action: "Generated business performance report",
    status: "success",
    time: "8 min ago",
  },
  {
    agent: "Decision Agent",
    action: "Waiting for human approval",
    status: "warning",
    time: "12 min ago",
  },
  {
    agent: "Monitoring Agent",
    action: "Detected unusual activity pattern",
    status: "warning",
    time: "15 min ago",
  },
];

function StatusIcon({ status }: { status: string }) {
  if (status === "success") {
    return (
      <CheckCircle2 className="h-5 w-5 text-emerald-400" />
    );
  }

  return (
    <AlertTriangle className="h-5 w-5 text-yellow-400" />
  );
}

export function AgentLogs() {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">

      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-lg bg-slate-800 p-2">
          <Activity className="h-5 w-5 text-cyan-400" />
        </div>

        <div>
          <h2 className="text-lg font-semibold">
            AI Agent Activity Logs
          </h2>

          <p className="text-sm text-slate-400">
            Real-time monitoring of autonomous agents
          </p>
        </div>
      </div>


      <div className="space-y-4">

        {logs.map((log, index) => (
          <div
            key={index}
            className="flex items-start gap-4 rounded-lg border border-slate-800 bg-slate-950 p-4 transition hover:border-cyan-500/40"
          >

            <StatusIcon status={log.status} />

            <div className="flex-1">

              <div className="flex items-center justify-between">

                <h3 className="font-medium text-slate-200">
                  {log.agent}
                </h3>

                <div className="flex items-center gap-1 text-xs text-slate-500">
                  <Clock className="h-3 w-3" />
                  {log.time}
                </div>

              </div>


              <p className="mt-1 text-sm text-slate-400">
                {log.action}
              </p>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}