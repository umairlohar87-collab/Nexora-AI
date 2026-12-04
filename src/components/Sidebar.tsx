"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Cpu,
  FileText,
  Rocket,
  ShieldCheck,
  Users,
} from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  icon: typeof Rocket;
}

const NAV_ITEMS: NavItem[] = [
  {
    label: "Mission Control",
    href: "/mission-control",
    icon: Rocket,
  },
  {
    label: "Agent Workforce",
    href: "/agents",
    icon: Users,
  },
  {
    label: "Approvals Queue",
    href: "/approvals",
    icon: ShieldCheck,
  },
  {
    label: "Deliverables Vault",
    href: "/deliverables",
    icon: FileText,
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      data-print-hide="true"
      aria-label="Primary Sidebar"
      className="no-print flex h-screen sticky top-0 w-16 md:w-[240px] shrink-0 flex-col border-r border-slate-800 bg-slate-900/95 backdrop-blur transition-all duration-150"
    >
      {/* Brand Header */}
      <Link
        href="/"
        className="flex items-center gap-3 border-b border-slate-800 px-3 md:px-5 py-4 transition-colors hover:bg-slate-800/40"
      >
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 text-cyan-400 shadow-lg shadow-cyan-500/10">
          <Cpu className="h-5 w-5" />
        </div>
        <div className="hidden md:block min-w-0">
          <p className="text-sm font-bold tracking-wider text-slate-100">
            NEXORA <span className="text-cyan-400">AI</span>
          </p>
          <p className="truncate text-[11px] text-slate-400">
            Autonomous Workforce
          </p>
        </div>
      </Link>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-1.5 px-2 md:px-3 py-4">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              title={item.label}
              className={`group flex items-center justify-center md:justify-start gap-3 rounded-lg px-2.5 md:px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
                isActive
                  ? "bg-cyan-400/10 text-cyan-300 border border-cyan-400/30 shadow-sm shadow-cyan-500/10"
                  : "text-slate-400 border border-transparent hover:bg-slate-800/70 hover:text-slate-100"
              }`}
            >
              <Icon
                className={`h-4 w-4 shrink-0 transition-colors ${
                  isActive
                    ? "text-cyan-400"
                    : "text-slate-400 group-hover:text-slate-200"
                }`}
              />
              <span className="hidden md:inline truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Status Footer */}
      <div className="border-t border-slate-800 p-3 md:px-4">
        <div className="flex items-center justify-center md:justify-start gap-2.5 rounded-lg bg-slate-950/70 px-2.5 py-2 border border-slate-800/80">
          <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 animate-pulse" />
          <div className="hidden md:block min-w-0">
            <p className="text-xs font-medium text-slate-200">Orchestrator Online</p>
            <p className="text-[10px] font-mono text-slate-500">v1.0 • SSE Ready</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
