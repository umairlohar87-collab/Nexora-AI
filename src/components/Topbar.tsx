"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Bell, ChevronDown, Menu, Search } from "lucide-react";
import { MOCK_AGENTS, MOCK_DELIVERABLES, MOCK_MISSIONS } from "@/lib/mock-data";
import { useToast } from "./ToastProvider";

interface TopbarProps {
  onOpenMobileSidebar: () => void;
}

interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  unread: boolean;
  href: string;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "NTF-1",
    title: "Approval Required: $25,000 Q3 Budget",
    detail: "Analyst Agent paused at HITL gate gate-gtm-001.",
    time: "6m ago",
    unread: true,
    href: "/approvals",
  },
  {
    id: "NTF-2",
    title: "Compliance License Gate Queued",
    detail: "SOC 2 Type II gate awaiting operator sign-off.",
    time: "14m ago",
    unread: true,
    href: "/approvals",
  },
  {
    id: "NTF-3",
    title: "Deliverable Archived: msn-audit-002",
    detail: "Competitive Architecture Audit ready in Vault.",
    time: "2h ago",
    unread: true,
    href: "/deliverables/msn-audit-002",
  },
];

export function Topbar({ onOpenMobileSidebar }: TopbarProps) {
  const { pushToast } = useToast();
  const [workspace, setWorkspace] = useState("Nexora Enterprise HQ");
  const [searchQuery, setSearchQuery] = useState("");
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS
  );

  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setNotifOpen(false);
        setProfileOpen(false);
        setSearchQuery("");
      }
    };
    document.addEventListener("click", handleOutside);
    return () => document.removeEventListener("click", handleOutside);
  }, []);

  const searchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: { label: string; tag: string; href: string }[] = [];

    for (const agent of MOCK_AGENTS) {
      if (
        agent.name.toLowerCase().includes(q) ||
        agent.role.toLowerCase().includes(q)
      ) {
        results.push({ label: agent.name, tag: "Agent", href: "/agents" });
      }
    }
    for (const mission of Object.values(MOCK_MISSIONS)) {
      if (
        mission.instruction.toLowerCase().includes(q) ||
        mission.id.toLowerCase().includes(q)
      ) {
        results.push({
          label: `${mission.id}: ${mission.instruction.slice(0, 42)}...`,
          tag: "Mission",
          href: `/mission-control?missionId=${encodeURIComponent(mission.id)}`,
        });
      }
    }
    for (const del of Object.values(MOCK_DELIVERABLES)) {
      if (del.title.toLowerCase().includes(q)) {
        results.push({
          label: del.title,
          tag: "Report",
          href: `/deliverables/${encodeURIComponent(del.id)}`,
        });
      }
    }
    return results.slice(0, 6);
  }, [searchQuery]);

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <header
      ref={containerRef}
      data-print-hide="true"
      className="no-print glass-panel sticky top-0 z-40 flex h-[68px] items-center justify-between gap-4 border-x-0 border-t-0 px-4 sm:px-6"
    >
      {/* Left: Mobile Drawer Button + Workspace Selector */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          aria-label="Open Navigation Drawer"
          className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-lg border border-[#829CBC]/25 bg-[#1F487E]/50 text-[#DCE9F7] hover:text-white cursor-pointer"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div>
          <label htmlFor="workspace-select" className="sr-only">
            Active Workspace
          </label>
          <select
            id="workspace-select"
            value={workspace}
            onChange={(e) => {
              setWorkspace(e.target.value);
              pushToast({
                title: "Workspace Switched",
                description: `Active context set to ${e.target.value}.`,
                type: "info",
              });
            }}
            className="max-w-[165px] sm:max-w-none truncate rounded-lg border border-[#829CBC]/25 bg-[#15274A]/85 px-3 py-2 text-xs sm:text-sm font-semibold text-slate-100 focus:border-[#6290C8] focus:outline-none cursor-pointer"
          >
            <option value="Nexora Enterprise HQ">Nexora Enterprise HQ</option>
            <option value="Q3 Growth Lab">Q3 Growth Lab</option>
            <option value="Autonomous Ops Sandbox">
              Autonomous Ops Sandbox
            </option>
          </select>
        </div>
      </div>

      {/* Center: Global Search */}
      <div className="relative hidden md:block flex-1 max-w-[420px]">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#829CBC]" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search missions, agents, deliverables..."
          className="w-full rounded-lg border border-[#829CBC]/25 bg-[#15274A]/80 py-2 pr-3.5 pl-9 text-sm text-slate-100 placeholder:text-[#829CBC] focus:border-[#6290C8] focus:outline-none"
        />

        {searchQuery.trim() ? (
          <div className="view-enter absolute left-0 right-0 top-[calc(100%+8px)] z-50 max-h-80 overflow-y-auto rounded-xl border border-[#6290C8]/40 bg-[#1F487E] p-1.5 shadow-2xl">
            {searchMatches.length > 0 ? (
              searchMatches.map((item) => (
                <Link
                  key={`${item.tag}-${item.label}`}
                  href={item.href}
                  onClick={() => setSearchQuery("")}
                  className="flex items-center justify-between gap-2.5 rounded-lg px-3 py-2.5 text-sm text-slate-100 hover:bg-[#376996]/60"
                >
                  <span className="truncate">{item.label}</span>
                  <span className="shrink-0 font-mono text-xs text-[#B6CBE0]">
                    {item.tag}
                  </span>
                </Link>
              ))
            ) : (
              <div className="px-3 py-2.5 text-sm text-[#B6CBE0]">
                No matching records found.
              </div>
            )}
          </div>
        ) : null}
      </div>

      {/* Right: Notification Bell & User Profile */}
      <div className="flex items-center gap-3">
        <div className="relative">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setProfileOpen(false);
              setNotifOpen((prev) => !prev);
            }}
            aria-label="Notifications"
            aria-expanded={notifOpen}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#829CBC]/25 bg-[#1F487E]/50 text-[#DCE9F7] hover:border-[#6290C8]/60 hover:text-white cursor-pointer"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 ? (
              <span className="absolute -top-1 -right-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-[#6290C8] px-1 font-mono text-[10px] font-bold text-white">
                {unreadCount}
              </span>
            ) : null}
          </button>

          {notifOpen ? (
            <div className="view-enter absolute right-0 top-[calc(100%+10px)] z-50 w-72 sm:w-80 overflow-hidden rounded-xl border border-[#6290C8]/40 bg-[#1F487E] shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#829CBC]/20 px-3.5 py-3 text-xs font-semibold text-slate-100">
                <span>Agent Telemetry Alerts</span>
                <button
                  type="button"
                  onClick={() =>
                    setNotifications((prev) =>
                      prev.map((n) => ({ ...n, unread: false }))
                    )
                  }
                  className="text-[#829CBC] hover:text-white hover:underline cursor-pointer"
                >
                  Mark all read
                </button>
              </div>
              <div className="max-h-72 overflow-y-auto">
                {notifications.map((n) => (
                  <Link
                    key={n.id}
                    href={n.href}
                    onClick={() => setNotifOpen(false)}
                    className={`block border-b border-[#829CBC]/15 px-3.5 py-2.5 text-xs hover:bg-[#376996]/45 ${
                      n.unread ? "bg-[#6290C8]/15" : ""
                    }`}
                  >
                    <div className="font-semibold text-slate-100">{n.title}</div>
                    <div className="mt-0.5 text-[#B6CBE0]">{n.detail}</div>
                    <div className="mt-1 font-mono text-[10px] text-[#829CBC]">
                      {n.time}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setNotifOpen(false);
              setProfileOpen((prev) => !prev);
            }}
            aria-expanded={profileOpen}
            className="flex items-center gap-2.5 rounded-full border border-[#829CBC]/25 bg-[#1F487E]/50 p-1 sm:pr-3 hover:border-[#6290C8]/60 transition-colors cursor-pointer"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-[#6290C8] to-[#376996] text-xs font-bold text-white">
              DU
            </span>
            <span className="hidden sm:flex flex-col text-left leading-tight">
              <span className="text-xs font-semibold text-slate-100">
                Demo Commander
              </span>
              <span className="text-[11px] text-[#B6CBE0]">VP Operations</span>
            </span>
            <ChevronDown className="hidden sm:block h-3.5 w-3.5 text-[#B6CBE0]" />
          </button>

          {profileOpen ? (
            <div className="view-enter absolute right-0 top-[calc(100%+10px)] z-50 w-56 rounded-xl border border-[#6290C8]/40 bg-[#1F487E] p-1.5 shadow-2xl">
              <div className="mb-1 border-b border-[#829CBC]/20 px-3 py-2.5">
                <div className="font-mono text-xs text-slate-100">
                  commander@nexora.ai
                </div>
                <div className="mt-0.5 text-[11px] text-[#B6CBE0]">
                  Workspace: {workspace}
                </div>
              </div>
              <Link
                href="/settings"
                onClick={() => setProfileOpen(false)}
                className="block rounded-lg px-3 py-2 text-xs text-slate-100 hover:bg-[#376996]/60"
              >
                Workspace Settings
              </Link>
              <Link
                href="/approvals"
                onClick={() => setProfileOpen(false)}
                className="block rounded-lg px-3 py-2 text-xs text-slate-100 hover:bg-[#376996]/60"
              >
                Pending Approvals
              </Link>
              <Link
                href="/"
                onClick={() => setProfileOpen(false)}
                className="block rounded-lg px-3 py-2 text-xs text-slate-100 hover:bg-[#376996]/60"
              >
                Public Landing Page
              </Link>
              <Link
                href="/login"
                onClick={() => setProfileOpen(false)}
                className="block rounded-lg px-3 py-2 text-xs text-red-300 hover:bg-red-500/15"
              >
                Sign Out
              </Link>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
