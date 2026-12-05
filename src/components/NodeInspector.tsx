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
        className="fixed inset-0 z-40 bg-[#122243]/70 backdrop-blur-[3px] transition-opacity"
      />

      {/* Slide-in Drawer */}
      <aside
        aria-label="Task Node Inspector"
        className="drawer-enter fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-[#6290C8]/35 bg-[#1D3461] shadow-2xl shadow-[#0E1B36]"
      >
        <div className="flex items-center justify-between border-b border-[#829CBC]/20 px-5 py-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#829CBC]">
              Node Inspector • {task.id}
            </p>
            <h2 className="mt-0.5 text-base font-semibold capitalize text-slate-50">
              {task.assignedAgent} Agent
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close inspector"
            className="rounded-lg border border-[#829CBC]/25 bg-[#1F487E]/60 p-1.5 text-[#B6CBE0] transition-colors hover:border-[#6290C8]/60 hover:text-white cursor-pointer"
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
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#829CBC]">
              Objective
            </h3>
            <p className="mt-1.5 rounded-lg border border-[#829CBC]/25 bg-[#15274A] p-3 text-sm leading-relaxed text-slate-100">
              {task.objective}
            </p>
          </div>

          {/* Dependencies */}
          <div>
            <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#829CBC]">
              <GitBranch className="h-3.5 w-3.5 text-[#6290C8]" />
              Depends On
            </h3>
            {task.dependsOn.length === 0 ? (
              <p className="mt-1.5 text-xs text-[#B6CBE0]">
                Root task — no upstream dependencies.
              </p>
            ) : (
              <div className="mt-2 flex flex-wrap gap-2">
                {task.dependsOn.map((depId) => (
                  <span
                    key={depId}
                    className="rounded-md border border-[#6290C8]/40 bg-[#1F487E]/60 px-2.5 py-1 font-mono text-xs text-[#E2EDF8]"
                  >
                    {depId}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Input Context JSON */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#829CBC]">
              Input Context (JSON)
            </h3>
            <pre className="mt-1.5 max-h-52 overflow-auto rounded-lg border border-[#829CBC]/25 bg-[#15274A] p-3 font-mono text-xs text-[#DCE9F7]">
              {JSON.stringify(task.input ?? {}, null, 2)}
            </pre>
          </div>

          {/* Output JSON */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#829CBC]">
              Output Payload (JSON)
            </h3>
            <pre className="mt-1.5 max-h-64 overflow-auto rounded-lg border border-[#829CBC]/25 bg-[#15274A] p-3 font-mono text-xs text-emerald-300">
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
