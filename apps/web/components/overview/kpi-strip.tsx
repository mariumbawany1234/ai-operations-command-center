import type { Kpi } from "@/lib/types";

const statusClass: Record<string, string> = {
  breach: "border-rose-900 bg-rose-950/50 text-rose-200",
  attention: "border-amber-900 bg-amber-950/40 text-amber-100",
  healthy: "border-emerald-900 bg-emerald-950/40 text-emerald-100",
};

export function KpiStrip({ kpis }: { kpis: Kpi[] }) {
  return (
    <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4" aria-label="Operating metrics">
      {kpis.map((kpi) => (
        <article
          key={kpi.key}
          className={`rounded-xl border px-4 py-3 ${statusClass[kpi.status] ?? "border-slate-800 bg-slate-900"}`}
        >
          <p className="text-xs uppercase tracking-wide text-slate-400">{kpi.label}</p>
          <p className="mt-2 text-2xl font-medium tabular-nums">{kpi.value}</p>
          <p className="mt-1 text-xs text-slate-400">{kpi.detail}</p>
        </article>
      ))}
    </section>
  );
}
