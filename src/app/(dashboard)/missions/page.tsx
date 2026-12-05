"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Badge, type BadgeTone } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { loadStoredMockMissions } from "@/lib/mock-data";
import type { Mission, MissionStatus } from "@/lib/types";

const STATUS_TONE: Record<MissionStatus, BadgeTone> = {
  PENDING: "neutral",
  RUNNING: "cyan",
  AWAITING_APPROVAL: "amber",
  COMPLETED: "emerald",
  FAILED: "red",
};

function computeProgress(mission: Mission): number {
  if (mission.status === "COMPLETED") return 100;
  if (mission.tasks.length === 0) return 0;
  const done = mission.tasks.filter((t) => t.status === "COMPLETED").length;
  return Math.max(15, Math.round((done / mission.tasks.length) * 100));
}

export default function MissionsPage() {
  const [missions, setMissions] = useState<Mission[]>([]);

  useEffect(() => {
    setMissions(Object.values(loadStoredMockMissions()));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#829CBC]">
            Mission Ledger
          </span>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-50 sm:text-[1.65rem]">
            Active &amp; Recent Missions
          </h1>
          <p className="text-sm text-[#B6CBE0]">
            Track live runs, paused governance gates, and completed mission
            deliverables.
          </p>
        </div>

        <Link href="/mission-control">
          <Button variant="primary" size="sm">
            + Launch New Mission
          </Button>
        </Link>
      </div>

      <div className="grid gap-4">
        {missions.map((m) => {
          const progress = computeProgress(m);
          const barClass =
            m.status === "COMPLETED"
              ? "bg-emerald-400"
              : m.status === "AWAITING_APPROVAL"
                ? "bg-amber-400"
                : "bg-gradient-to-r from-[#6290C8] to-[#829CBC]";

          return (
            <Card
              key={m.id}
              className="flex flex-wrap items-center justify-between gap-4 p-5 sm:px-6"
            >
              <div className="min-w-[240px] flex-1">
                <div className="mb-1.5 flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs text-[#B6CBE0]">
                    {m.id}
                  </span>
                  <Badge tone={STATUS_TONE[m.status]}>{m.status}</Badge>
                  <span className="font-mono text-xs text-[#829CBC]">
                    {new Date(m.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <h2 className="text-base font-bold text-slate-50 line-clamp-1">
                  {m.instruction}
                </h2>
                <p className="mt-1 text-xs text-[#B6CBE0]">
                  {m.tasks.length} orchestrated DAG tasks
                </p>
              </div>

              <div className="w-full sm:w-44">
                <div className="mb-1.5 text-xs text-[#B6CBE0]">
                  Progress:{" "}
                  <strong className="text-white">{progress}%</strong>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#15274A]">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${barClass}`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Link
                  href={`/mission-control?missionId=${encodeURIComponent(m.id)}`}
                >
                  <Button variant="ghost" size="sm">
                    Inspect Canvas
                  </Button>
                </Link>
                {m.status === "AWAITING_APPROVAL" ? (
                  <Link href="/approvals">
                    <Button variant="secondary" size="sm">
                      Review Gate
                    </Button>
                  </Link>
                ) : null}
                {m.status === "COMPLETED" ? (
                  <Link href={`/deliverables/${encodeURIComponent(m.id)}`}>
                    <Button variant="emerald" size="sm">
                      Open Report
                    </Button>
                  </Link>
                ) : null}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
