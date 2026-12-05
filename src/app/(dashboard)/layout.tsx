"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Topbar } from "@/components/Topbar";
import { getPendingApprovals } from "@/lib/api-client";

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pendingApprovals, setPendingApprovals] = useState(2);

  useEffect(() => {
    void getPendingApprovals()
      .then((gates) => setPendingApprovals(gates.length))
      .catch(() => {
        // Ignore badge count errors when backend is offline
      });
  }, []);

  return (
    <div className="flex min-h-screen bg-transparent text-[#F8FAFC]">
      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onToggleCollapse={() => setCollapsed((prev) => !prev)}
        onCloseMobile={() => setMobileOpen(false)}
        activeMissionsCount={1}
        pendingApprovalsCount={pendingApprovals}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar onOpenMobileSidebar={() => setMobileOpen(true)} />

        <main className="view-enter mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-7">
          {children}
        </main>
      </div>
    </div>
  );
}
