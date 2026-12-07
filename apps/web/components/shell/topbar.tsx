"use client";

import { useQuery } from "@tanstack/react-query";
import { getHealth } from "@/lib/api";
import { useUiStore } from "@/lib/ui-store";

export function Topbar() {
  const toggleSidebar = useUiStore((state) => state.toggleSidebar);
  const health = useQuery({ queryKey: ["health"], queryFn: getHealth });
  const demoMode = health.data?.demo_mode ?? true;

  return (
    <header className="flex items-center justify-between gap-4 border-b border-slate-800 px-4 py-3 md:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="rounded-md border border-slate-700 px-2 py-1 text-sm text-slate-200 md:hidden"
          onClick={toggleSidebar}
        >
          Menu
        </button>
        <div>
          <p className="text-sm font-medium text-slate-100">AI Operations Command Center</p>
          <p className="text-xs text-slate-400">Enterprise operations workspace</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="rounded-full border border-sky-800 bg-sky-950 px-2.5 py-1 text-xs text-sky-300">
          {demoMode ? "Demo Mode" : "Live"}
        </span>
        <span className="hidden text-xs text-slate-400 sm:inline">Northline</span>
      </div>
    </header>
  );
}
