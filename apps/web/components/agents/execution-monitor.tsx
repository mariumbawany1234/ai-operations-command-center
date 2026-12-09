"use client";

import { useExecutionStatus } from "@/hooks/use-execution-status";

export function ExecutionMonitor() {
  const { data } = useExecutionStatus();

  if (!data) {
    return null;
  }

  const execution = data;

  const agents = execution.agents ?? [];

  const completedAgents = agents.filter(
    (agent) => agent.status === "completed"
  ).length;

  const runningAgent = agents.find(
    (agent) => agent.status === "running"
  );

  const totalTokens = agents.reduce(
    (sum, agent) => sum + agent.tokens,
    0
  );

  return (
    <div
      className="
        rounded-xl
        border
        border-slate-800
        bg-slate-900
        p-6
      "
    >
      <div
        className="
          mb-6
          flex
          items-center
          justify-between
        "
      >
        <div>
          <h2 className="text-xl font-semibold text-white">
            Live Execution Monitor
          </h2>

          <p className="text-sm text-slate-400">
            Real-time autonomous agent pipeline
          </p>
        </div>

        <div
          className="
            rounded-full
            bg-cyan-400/10
            px-4
            py-2
            text-sm
            text-cyan-400
          "
        >
          {execution.status}
        </div>
      </div>

      <div
        className="
          grid
          gap-4
          md:grid-cols-4
        "
      >
        <Metric
          label="Execution ID"
          value={execution.execution_id}
        />

        <Metric
          label="Agents Completed"
          value={`${completedAgents}/${agents.length}`}
        />

        <Metric
          label="Total Tokens"
          value={totalTokens.toLocaleString()}
        />

        <Metric
          label="Current Agent"
          value={runningAgent?.name ?? "Idle"}
        />
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div
      className="
        rounded-lg
        border
        border-slate-800
        bg-slate-950
        p-4
      "
    >
      <p
        className="
          text-xs
          uppercase
          text-slate-500
        "
      >
        {label}
      </p>

      <p
        className="
          mt-2
          text-lg
          font-semibold
          text-white
        "
      >
        {value}
      </p>
    </div>
  );
}