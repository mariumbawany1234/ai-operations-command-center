export default function AuditPage() {
  return (
    <main className="min-h-screen bg-slate-950 p-8 text-slate-100">
      <h1 className="text-2xl font-semibold">
        Audit Logs
      </h1>

      <p className="mt-2 text-sm text-slate-400">
        Track AI decisions, workflow events, and system activity.
      </p>

      <div className="mt-6 rounded-xl border border-slate-800 bg-slate-900 p-6">
        <h2 className="text-lg font-medium">
          Activity Timeline
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          No recent events available.
        </p>
      </div>
    </main>
  );
}