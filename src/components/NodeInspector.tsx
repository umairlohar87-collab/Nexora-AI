"use client";

import { GitBranch, ShieldAlert, X } from "lucide-react";
import type { TaskNode, TaskStatus } from "@/lib/types";
import { Badge, type BadgeTone } from "./ui/Badge";

interface NodeInspectorProps {
  task: TaskNode | null;
  onClose: () => void;
}

const STATUS_TONE: Record<TaskStatus, BadgeTone> = {
  STANDBY: "neutral",
  EXECUTING: "cyan",
  AWAITING_APPROVAL: "amber",
  COMPLETED: "emerald",
  FAILED: "red",
};

export function NodeInspector({ task, onClose }: NodeInspectorProps) {
  if (!task) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-[2px] transition-opacity"
      />

      {/* Slide-in Drawer */}
      <aside
        aria-label="Task Node Inspector"
        className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-slate-800 bg-slate-900 shadow-2xl shadow-slate-950"
      >
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
              Node Inspector • {task.id}
            </p>
            <h2 className="mt-0.5 text-base font-semibold capitalize text-slate-100">
              {task.assignedAgent} Agent
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close inspector"
            className="rounded-lg border border-slate-800 bg-slate-950 p-1.5 text-slate-400 transition-colors hover:border-slate-700 hover:text-slate-100 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          {/* Status + Approval Flag */}
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={STATUS_TONE[task.status]}>{task.status}</Badge>
            {task.requiresApproval ? (
              <Badge tone="amber">
                <ShieldAlert className="h-3 w-3" />
                HITL Gate Enabled
              </Badge>
            ) : null}
          </div>

          {/* Objective */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Objective
            </h3>
            <p className="mt-1.5 rounded-lg border border-slate-800 bg-slate-950 p-3 text-sm leading-relaxed text-slate-200">
              {task.objective}
            </p>
          </div>

          {/* Dependencies */}
          <div>
            <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <GitBranch className="h-3.5 w-3.5 text-cyan-400" />
              Depends On
            </h3>
            {task.dependsOn.length === 0 ? (
              <p className="mt-1.5 text-xs text-slate-500">
                Root task — no upstream dependencies.
              </p>
            ) : (
              <div className="mt-2 flex flex-wrap gap-2">
                {task.dependsOn.map((depId) => (
                  <span
                    key={depId}
                    className="rounded-md border border-slate-700 bg-slate-950 px-2.5 py-1 font-mono text-xs text-cyan-300"
                  >
                    {depId}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Input Context JSON */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Input Context (JSON)
            </h3>
            <pre className="mt-1.5 max-h-52 overflow-auto rounded-lg border border-slate-800 bg-slate-950 p-3 font-mono text-xs text-slate-300">
              {JSON.stringify(task.input ?? {}, null, 2)}
            </pre>
          </div>

          {/* Output JSON */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Output Payload (JSON)
            </h3>
            <pre className="mt-1.5 max-h-64 overflow-auto rounded-lg border border-slate-800 bg-slate-950 p-3 font-mono text-xs text-emerald-300">
              {task.output
                ? JSON.stringify(task.output, null, 2)
                : "// Awaiting agent execution output..."}
            </pre>
          </div>
        </div>
      </aside>
    </>
  );
}
