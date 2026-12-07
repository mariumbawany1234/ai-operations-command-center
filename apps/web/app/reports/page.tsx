export default function ReportsPage() {
  return (
    <main className="min-h-screen bg-slate-950 p-8 text-slate-100">
      <h1 className="text-2xl font-semibold">
        Intelligence Reports
      </h1>

      <p className="mt-2 text-sm text-slate-400">
        Generated business insights and AI analysis reports.
      </p>

      <div className="mt-6 rounded-xl border border-slate-800 bg-slate-900 p-6">
        <h2 className="text-lg font-medium">
          Report Center
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          No reports generated yet.
        </p>
      </div>
    </main>
  );
}