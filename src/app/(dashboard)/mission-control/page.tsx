"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  CheckCircle2,
  FileText,
  Loader2,
  RotateCcw,
} from "lucide-react";
import { ActivityFeed } from "@/components/ActivityFeed";
import { AgentGraph } from "@/components/AgentGraph";
import { ApprovalBanner } from "@/components/ApprovalBanner";
import { CommandInput } from "@/components/CommandInput";
import { NodeInspector } from "@/components/NodeInspector";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  getMission,
  getPendingApprovals,
  isMocksEnabled,
} from "@/lib/api-client";
import type { ApprovalGate, Mission, TaskNode } from "@/lib/types";

function MissionControlContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryMissionId = searchParams.get("missionId");
  const presetInstruction = searchParams.get("preset") ?? "";

  // When in mock mode and no missionId is specified, load the live demo mission msn-gtm-001 so the full Command Center + DAG + Terminal matches the prototype immediately!
  const effectiveMissionId =
    queryMissionId ?? (isMocksEnabled() ? "msn-gtm-001" : null);

  const [mission, setMission] = useState<Mission | null>(null);
  const [matchingGate, setMatchingGate] = useState<ApprovalGate | null>(null);
  const [pendingCount, setPendingCount] = useState(2);
  const [selectedTask, setSelectedTask] = useState<TaskNode | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadMission = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const [data, gates] = await Promise.all([
        getMission(id),
        getPendingApprovals().catch(() => [] as ApprovalGate[]),
      ]);
      setMission(data);
      setPendingCount(gates.length);
      if (data.status === "AWAITING_APPROVAL") {
        setMatchingGate(
          gates.find((g) => g.missionId === id && g.status === "PENDING") ??
            null
        );
      } else {
        setMatchingGate(null);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load mission details."
      );
      setMission(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setSelectedTask(null);
    if (!effectiveMissionId) {
      setMission(null);
      setError(null);
      void getPendingApprovals()
        .then((gates) => setPendingCount(gates.length))
        .catch(() => {});
      return;
    }
    void loadMission(effectiveMissionId);
  }, [effectiveMissionId, loadMission]);

  const activeMissionsKpi =
    mission &&
    (mission.status === "RUNNING" || mission.status === "AWAITING_APPROVAL")
      ? 1
      : 0;
  const tasksCompletedKpi =
    142 +
    (mission
      ? mission.tasks.filter((t) => t.status === "COMPLETED").length
      : 0);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-cyan-400">
            Mission Control
          </span>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-50 sm:text-[1.65rem]">
            Autonomous Workforce Command
          </h1>
          <p className="text-sm text-slate-400">
            Issue a single instruction and monitor live multi-agent
            orchestration.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link href="/approvals">
            <Button variant="ghost" size="sm">
              Approvals Queue ({pendingCount})
            </Button>
          </Link>
          {effectiveMissionId ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => void loadMission(effectiveMissionId)}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Refresh Canvas
            </Button>
          ) : null}
        </div>
      </div>

      {/* 4 KPI Summary Cards (Matching Prototype) */}
      <section
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        aria-label="Key Performance Indicators"
      >
        <Card className="p-5 flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
            <span>Active Missions</span>
            <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#06b6d4] animate-pulse" />
          </div>
          <div className="text-3xl font-extrabold tracking-tight text-slate-50">
            {activeMissionsKpi}
          </div>
          <div className="font-mono text-xs text-emerald-400">
            Live state machine synced
          </div>
        </Card>

        <Card className="p-5 flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
            <span>Autonomous Tasks Completed</span>
            <span className="h-2 w-2 rounded-full bg-indigo-400 shadow-[0_0_10px_#6366f1] animate-pulse" />
          </div>
          <div className="text-3xl font-extrabold tracking-tight text-slate-50">
            {tasksCompletedKpi}
          </div>
          <div className="font-mono text-xs text-emerald-400">
            +14% vs last 7 days
          </div>
        </Card>

        <Card className="p-5 flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
            <span>Hours Saved</span>
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#10b981] animate-pulse" />
          </div>
          <div className="text-3xl font-extrabold tracking-tight text-slate-50">
            318.5h
          </div>
          <div className="font-mono text-xs text-emerald-400">
            Est. $47,775 labor value
          </div>
        </Card>

        <Card className="p-5 flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
            <span>Pending Human Approvals</span>
            <span className="h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_10px_#f59e0b] animate-pulse" />
          </div>
          <div className="text-3xl font-extrabold tracking-tight text-slate-50">
            {pendingCount}
          </div>
          <div
            className={`font-mono text-xs ${
              pendingCount > 0 ? "text-amber-400" : "text-emerald-400"
            }`}
          >
            {pendingCount > 0 ? "Requires operator review" : "All gates cleared"}
          </div>
        </Card>
      </section>

      {/* "One Instruction" Command Center */}
      <CommandInput
        initialInstruction={presetInstruction || mission?.instruction || ""}
        statusLabel={mission?.status ?? "STANDBY"}
        onMissionCreated={(newId) => {
          router.push(`/mission-control?missionId=${encodeURIComponent(newId)}`);
        }}
      />

      {/* Conditional HITL Approval Banner */}
      {mission ? (
        <ApprovalBanner
          mission={mission}
          approvalGate={matchingGate}
          onResolved={() => {
            void loadMission(mission.id);
          }}
        />
      ) : null}

      {/* Completed Banner */}
      {mission?.status === "COMPLETED" ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-5 w-5 text-emerald-400" />
            <p className="text-sm font-medium text-emerald-200">
              Mission {mission.id} completed — executive deliverable compiled
              and ready for PDF export.
            </p>
          </div>
          <Link href={`/deliverables/${encodeURIComponent(mission.id)}`}>
            <Button variant="emerald" size="sm">
              <FileText className="h-4 w-4" />
              View Deliverable
            </Button>
          </Link>
        </div>
      ) : null}

      {/* Lower Workspace: Live Agent DAG Canvas + Real-Time Activity Terminal */}
      {effectiveMissionId ? (
        loading && !mission ? (
          <Card className="flex min-h-[360px] flex-col items-center justify-center gap-3 p-8">
            <Loader2 className="h-8 w-8 animate-spin text-cyan-400" />
            <p className="font-mono text-xs text-slate-400">
              Syncing live DAG telemetry for {effectiveMissionId}...
            </p>
          </Card>
        ) : error || !mission ? (
          <Card className="border-red-500/40 p-6 text-center">
            <AlertTriangle className="mx-auto h-8 w-8 text-red-400" />
            <h2 className="mt-3 text-base font-semibold text-slate-100">
              Unable to Load Mission {effectiveMissionId}
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              {error ?? "Mission record was not found."}
            </p>
          </Card>
        ) : (
          <section className="grid grid-cols-1 gap-5 xl:grid-cols-[1.45fr_0.95fr]">
            {/* Left: Visual Node Graph */}
            <Card className="flex flex-col p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-cyan-400">
                    Live Multi-Agent Orchestration Canvas
                  </span>
                  <h2 className="text-base font-bold text-slate-100">
                    Execution Graph &amp; Delegation Paths ({mission.id})
                  </h2>
                </div>
                <span className="font-mono text-xs text-slate-400">
                  Click any node to inspect
                </span>
              </div>

              <AgentGraph
                tasks={mission.tasks}
                selectedTaskId={selectedTask?.id}
                onSelectTask={(task) => setSelectedTask(task)}
              />
            </Card>

            {/* Right: Real-Time Agent Activity Terminal */}
            <ActivityFeed missionId={mission.id} />
          </section>
        )
      ) : (
        <Card className="p-8 text-center">
          <p className="text-sm text-slate-400">
            Enter an instruction above and click{" "}
            <strong className="text-slate-100">Deploy Workforce</strong> to
            launch a live agent DAG and SSE telemetry stream.
          </p>
        </Card>
      )}

      {/* Right Slide-in Overlay NodeInspector */}
      <NodeInspector
        task={selectedTask}
        onClose={() => setSelectedTask(null)}
      />
    </div>
  );
}

export default function MissionControlPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <Loader2 className="h-7 w-7 animate-spin text-cyan-400" />
        </div>
      }
    >
      <MissionControlContent />
    </Suspense>
  );
}
