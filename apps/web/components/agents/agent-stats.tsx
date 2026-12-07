"use client";

const stats = [
  {
    label: "Total Agents",
    value: "5",
    description: "AI workers deployed",
  },
  {
    label: "Successful Runs",
    value: "248",
    description: "Completed workflows",
  },
  {
    label: "Avg Response",
    value: "1.8s",
    description: "Agent latency",
  },
  {
    label: "Accuracy",
    value: "94%",
    description: "Decision confidence",
  },
];

export function AgentStats() {
  return (
    <div className="grid gap-4 md:grid-cols-4">
      {stats.map((item) => (
        <div
          key={item.label}
          className="rounded-xl border border-slate-800 bg-slate-900 p-5"
        >
          <p className="text-sm text-slate-400">
            {item.label}
          </p>

          <h3 className="mt-2 text-3xl font-bold text-white">
            {item.value}
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            {item.description}
          </p>
        </div>
      ))}
    </div>
  );
}