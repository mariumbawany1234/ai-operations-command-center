type PlannedSurfaceProps = {
  title: string;
  description: string;
};

export function PlannedSurface({ title, description }: PlannedSurfaceProps) {
  return (
    <section className="max-w-3xl">
      <h1 className="text-xl font-medium text-slate-100">{title}</h1>
      <p className="mt-3 text-sm leading-6 text-slate-300">{description}</p>
      <p className="mt-4 rounded-lg border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm text-slate-400">
        This surface is reserved. Demo Mode already serves the overview, monitoring, approvals,
        and analytics pages from the Northline seed.
      </p>
    </section>
  );
}
