"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronLeft,
  FileText,
  Home,
  LayoutGrid,
  Settings,
  ShieldCheck,
  Users,
  UsersRound,
  Zap,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
  activeMissionsCount?: number;
  pendingApprovalsCount?: number;
}

interface NavGroup {
  label: string;
  items: {
    label: string;
    href: string;
    icon: typeof LayoutGrid;
    badge?: number;
    badgeTone?: "cyan" | "amber";
  }[];
}

export function Sidebar({
  collapsed,
  mobileOpen,
  onToggleCollapse,
  onCloseMobile,
  activeMissionsCount = 1,
  pendingApprovalsCount = 2,
}: SidebarProps) {
  const pathname = usePathname();

  const groups: NavGroup[] = [
    {
      label: "Command",
      items: [
        {
          label: "Dashboard",
          href: "/mission-control",
          icon: LayoutGrid,
        },
        {
          label: "Active Missions",
          href: "/missions",
          icon: Zap,
          badge: activeMissionsCount,
          badgeTone: "cyan",
        },
        {
          label: "Agent Workforce",
          href: "/agents",
          icon: Users,
        },
      ],
    },
    {
      label: "Governance",
      items: [
        {
          label: "Approvals Queue",
          href: "/approvals",
          icon: ShieldCheck,
          badge: pendingApprovalsCount,
          badgeTone: "amber",
        },
        {
          label: "Deliverables Vault",
          href: "/deliverables",
          icon: FileText,
        },
      ],
    },
    {
      label: "System",
      items: [
        {
          label: "Team & Architecture",
          href: "/team",
          icon: UsersRound,
        },
        {
          label: "Settings",
          href: "/settings",
          icon: Settings,
        },
      ],
    },
  ];

  return (
    <>
      {mobileOpen ? (
        <div
          onClick={onCloseMobile}
          aria-hidden="true"
          className="fixed inset-0 z-40 bg-[#122243]/70 backdrop-blur-xs lg:hidden"
        />
      ) : null}

      <aside
        data-print-hide="true"
        aria-label="Workspace Navigation"
        className={`no-print fixed lg:sticky top-0 left-0 z-50 flex h-screen shrink-0 flex-col border-r border-[#829CBC]/20 bg-[#182E57]/95 backdrop-blur-md transition-all duration-200 ${
          collapsed ? "lg:w-[78px]" : "lg:w-[264px]"
        } w-[264px] ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Header */}
        <div className="flex h-[68px] items-center justify-between border-b border-[#829CBC]/20 px-4">
          <Link href="/mission-control" onClick={onCloseMobile}>
            <BrandLogo compact={collapsed} />
          </Link>

          <button
            type="button"
            onClick={onToggleCollapse}
            title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
            aria-label={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
            className="hidden lg:inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#829CBC]/25 bg-[#1F487E]/50 text-[#B6CBE0] hover:bg-[#376996]/60 hover:text-white transition-colors cursor-pointer"
          >
            <ChevronLeft
              className={`h-4 w-4 transition-transform duration-200 ${
                collapsed ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        {/* Navigation Groups */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {groups.map((group) => (
            <div key={group.label} className="pb-2">
              {!collapsed ? (
                <div className="px-3 pt-2 pb-1.5 font-mono text-[11px] uppercase tracking-[0.09em] text-[#829CBC]">
                  {group.label}
                </div>
              ) : null}

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive =
                    pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onCloseMobile}
                      title={item.label}
                      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
                        collapsed ? "lg:justify-center lg:px-2.5" : ""
                      } ${
                        isActive
                          ? "border border-[#6290C8]/50 bg-gradient-to-r from-[#376996]/60 to-[#6290C8]/25 text-white shadow-sm shadow-[#6290C8]/15"
                          : "border border-transparent text-[#B6CBE0] hover:bg-[#1F487E]/55 hover:text-white"
                      }`}
                    >
                      <Icon className="h-[18px] w-[18px] shrink-0" />
                      {!collapsed ? (
                        <span className="truncate">{item.label}</span>
                      ) : null}
                      {!collapsed &&
                      item.badge !== undefined &&
                      item.badge > 0 ? (
                        <span
                          className={`ml-auto rounded-full border px-2 py-0.5 font-mono text-[11px] font-bold ${
                            item.badgeTone === "amber"
                              ? "border-amber-400/45 bg-amber-500/20 text-amber-300"
                              : "border-[#6290C8]/50 bg-[#6290C8]/25 text-[#E2EDF8]"
                          }`}
                        >
                          {item.badge}
                        </span>
                      ) : null}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="space-y-2 border-t border-[#829CBC]/20 p-3">
          {!collapsed ? (
            <div className="rounded-lg border border-emerald-400/25 bg-emerald-500/10 px-3 py-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#10b981] animate-pulse" />
                <span>Orchestrator Online</span>
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-[#B6CBE0]">
                Cluster: us-east-nexora-01
              </div>
            </div>
          ) : null}

          <Link
            href="/"
            onClick={onCloseMobile}
            title="Public Landing"
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-[#B6CBE0] hover:bg-[#1F487E]/55 hover:text-white transition-colors ${
              collapsed ? "lg:justify-center lg:px-2.5" : ""
            }`}
          >
            <Home className="h-[18px] w-[18px] shrink-0" />
            {!collapsed ? <span>Public Landing</span> : null}
          </Link>
        </div>
      </aside>
    </>
  );
}
