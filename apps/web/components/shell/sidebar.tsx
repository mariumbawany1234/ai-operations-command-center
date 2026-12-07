"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUiStore } from "@/lib/ui-store";

const links = [
  { href: "/", label: "Overview" },
  { href: "/command", label: "Command" },
  { href: "/monitoring", label: "Monitoring" },
  { href: "/approvals", label: "Approvals" },
  { href: "/knowledge", label: "Knowledge" },
  { href: "/analytics", label: "Analytics" },
  { href: "/briefs", label: "Briefs" },
  { href: "/audit", label: "Audit" },
];

export function Sidebar() {
  const pathname = usePathname();
  const sidebarOpen = useUiStore((state) => state.sidebarOpen);
  const closeSidebar = useUiStore((state) => state.closeSidebar);

  return (
    <>
      {sidebarOpen ? (
        <button
          type="button"
          aria-label="Close navigation"
          className="fixed inset-0 z-20 bg-slate-950/60 md:hidden"
          onClick={closeSidebar}
        />
      ) : null}
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-60 border-r border-slate-800 bg-slate-950 px-4 py-6 transition-transform md:static md:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <p className="px-2 text-xs uppercase tracking-wide text-slate-500">Northline</p>
        <p className="px-2 text-sm font-medium text-slate-100">Operations</p>
        <nav className="mt-8 flex flex-col gap-1" aria-label="Primary">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeSidebar}
                className={`rounded-md px-2 py-2 text-sm ${
                  active
                    ? "bg-slate-800 text-sky-300"
                    : "text-slate-300 hover:bg-slate-900 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
