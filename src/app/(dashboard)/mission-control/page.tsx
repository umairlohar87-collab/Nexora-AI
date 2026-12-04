"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  FileText,
  Layers,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { ActivityFeed } from "@/components/ActivityFeed";
import { AgentGraph } from "@/components/AgentGraph";
import { ApprovalBanner } from "@/components/ApprovalBanner";
import { CommandInput } from "@/components/CommandInput";
import { NodeInspector } from "@/components/NodeInspector";
import { Badge, type BadgeTone } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { getMission, getPendingApprovals } from "@/lib/api-client";
import type {
  ApprovalGate,
  Mission,
  MissionStatus,
  TaskNode,
} from "@/lib/types";

const MISSION_STATUS_TONE: Record<MissionStatus, BadgeTone> = {
  PENDING: "neutral",
  RUNNING: "cyan",
  AWAITING_APPROVAL: "amber",
  COMPLETED: "emerald",
  FAILED: "red",
};

function MissionControlContent() {
  const searchParams = useSearchParams();
  const missionId = searchParams.get("missionId");
  const presetInstruction = searchParams.get("preset") ?? "";

  const [mission, setMission] = useState<Mission | null>(null);
  const [matchingGate, setMatchingGate] = useState<ApprovalGate | null>(null);
  const [selectedTask, setSelectedTask] = useState<TaskNode | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadMission = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getMission(id);
      setMission(data);
      if (data.status === "AWAITING_APPROVAL") {
        const gates = await getPendingApprovals().catch(() => []);
        const foundGate =
          gates.find((g) => g.missionId === id && g.status === "PENDING") ?? null;
        setMatchingGate(foundGate);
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
    if (!missionId) {
      setMission(null);
      setError(null);
      return;
    }
    void loadMission(missionId);
  }, [missionId, loadMission]);

  // Empty missionId -> centered CommandInput hero
  if (!missionId) {
    return (
      <div className="flex min-h-[calc(100vh-5rem)] flex-col items-center justify-center py-6">
        <CommandInput initialInstruction={presetInstruction} />
      </div>
    );
  }

  if (loading && !mission) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-cyan-400" />
        <p className="font-mono text-xs text-slate-400">
          Loading DAG telemetry for {missionId}...
        </p>
      </div>
    );
  }

  if (error || !mission) {
    return (
      <Card className="mx-auto mt-10 max-w-xl border-red-500/40 p-6 text-center">
        <AlertTriangle className="mx-auto h-8 w-8 text-red-400" />
        <h1 className="mt-3 text-lg font-semibold text-slate-100">
          Unable to Load Mission
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          {error ?? "Mission record was not found."}
        </p>
        <div className="mt-5 flex items-center justify-center gap-3">
          <Link href="/mission-control">
            <Button variant="secondary" size="sm">
              <ArrowLeft className="h-4 w-4" />
              New Mission
            </Button>
          </Link>
          <Button size="sm" onClick={() => void loadMission(missionId)}>
            <RefreshCw className="h-4 w-4" />
            Retry
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-5">
      {/* Mission Header */}
      <div className="flex flex-col gap-4 border-b border-slate-800 pb-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/mission-control"
              className="inline-flex items-center gap-1 rounded-md border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs text-slate-300 transition-colors hover:border-slate-700 hover:text-slate-100"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              New Mission
            </Link>
            <span className="font-mono text-xs text-slate-400">
              {mission.id}
            </span>
            <Badge tone={MISSION_STATUS_TONE[mission.status]}>
              {mission.status}
            </Badge>
          </div>
          <h1 className="mt-2.5 text-base font-semibold text-slate-100 sm:text-lg">
            {mission.instruction}
          </h1>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => void loadMission(mission.id)}
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </Button>

          {mission.status === "COMPLETED" ? (
            <Link href={`/deliverables/${encodeURIComponent(mission.id)}`}>
              <Button variant="emerald" size="sm">
                <FileText className="h-4 w-4" />
                View Deliverable
              </Button>
            </Link>
          ) : null}
        </div>
      </div>

      {/* Top Conditional HITL Approval Banner */}
      <ApprovalBanner
        mission={mission}
        approvalGate={matchingGate}
        onResolved={() => {
          void loadMission(mission.id);
        }}
      />

      {/* Completed Banner */}
      {mission.status === "COMPLETED" ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-400/40 bg-emerald-400/10 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-5 w-5 text-emerald-400" />
            <p className="text-sm font-medium text-emerald-200">
              Mission completed — all agent nodes succeeded and deliverable report
              is ready.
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

      {/* Middle: Live Agent DAG Graph */}
      <section aria-label="Agent Execution DAG">
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-cyan-400" />
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Agent Execution DAG ({mission.tasks.length} Nodes)
            </h2>
          </div>
          <span className="text-xs text-slate-500">
            Click any node to inspect inputs &amp; outputs
          </span>
        </div>

        <AgentGraph
          tasks={mission.tasks}
          selectedTaskId={selectedTask?.id}
          onSelectTask={(task) => setSelectedTask(task)}
        />
      </section>

      {/* Bottom Split: ActivityFeed + Task Summary / Inspector trigger */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ActivityFeed missionId={mission.id} />
        </div>

        <Card className="flex h-72 flex-col justify-between p-4">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Node Quick Inspector
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Select a task node from the DAG or list below to inspect JSON
              context and outputs.
            </p>

            <div className="mt-3 space-y-2 overflow-y-auto max-h-40 pr-1">
              {mission.tasks.map((task) => (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => setSelectedTask(task)}
                  className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                    selectedTask?.id === task.id
                      ? "border-cyan-400/60 bg-cyan-400/10 text-cyan-200"
                      : "border-slate-800 bg-slate-950/70 text-slate-300 hover:border-slate-700"
                  }`}
                >
                  <span className="font-medium capitalize">
                    {task.assignedAgent}{" "}
                    <span className="font-mono text-[10px] text-slate-500">
                      ({task.id})
                    </span>
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">
                    {task.status}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <p className="border-t border-slate-800 pt-2.5 font-mono text-[11px] text-slate-500">
            Drawer opens as overlay on node selection
          </p>
        </Card>
      </div>

      {/* Right Slide-in Overlay Drawer */}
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
