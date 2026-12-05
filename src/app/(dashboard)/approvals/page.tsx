"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { Check, ExternalLink, Loader2, X } from "lucide-react";
import { useToast } from "@/components/ToastProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { getPendingApprovals, submitApproval } from "@/lib/api-client";
import type { ApprovalGate } from "@/lib/types";

export default function ApprovalsPage() {
  const { pushToast } = useToast();
  const [gates, setGates] = useState<ApprovalGate[]>([]);
  const [resolvedGates, setResolvedGates] = useState<ApprovalGate[]>([]);
  const [tab, setTab] = useState<"Pending" | "Resolved">("Pending");
  const [editingGate, setEditingGate] = useState<ApprovalGate | null>(null);
  const [editBudget, setEditBudget] = useState("");
  const [editAction, setEditAction] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const loadGates = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getPendingApprovals();
      setGates(data);
    } catch (error) {
      pushToast({
        title: "Failed to Fetch Approvals",
        description:
          error instanceof Error ? error.message : "Could not load queue.",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  }, [pushToast]);

  useEffect(() => {
    void loadGates();
  }, [loadGates]);

  const handleDecision = async (
    gate: ApprovalGate,
    decision: "approved" | "rejected",
    overrideBudget?: number
  ) => {
    setBusyId(gate.id);
    try {
      await submitApproval({
        gateId: gate.id,
        decision,
        editedBudget: overrideBudget ?? gate.proposedBudget,
      });

      const resolvedItem: ApprovalGate = {
        ...gate,
        proposedBudget: overrideBudget ?? gate.proposedBudget,
        status: decision === "approved" ? "APPROVED" : "REJECTED",
      };
      setGates((prev) => prev.filter((item) => item.id !== gate.id));
      setResolvedGates((prev) => [resolvedItem, ...prev]);

      pushToast({
        title:
          decision === "approved"
            ? `Approved ${gate.id}`
            : `Rejected ${gate.id}`,
        description:
          decision === "approved"
            ? `Mission ${gate.missionId} resumed.`
            : `Mission ${gate.missionId} halted safely.`,
        type: decision === "approved" ? "success" : "info",
      });
    } catch (error) {
      pushToast({
        title: "Action Failed",
        description:
          error instanceof Error ? error.message : "Failed to submit decision.",
        type: "error",
      });
    } finally {
      setBusyId(null);
    }
  };

  const handleEditSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingGate) return;
    const parsed = Number(editBudget);
    const updatedGate: ApprovalGate = {
      ...editingGate,
      proposedBudget: Number.isFinite(parsed)
        ? parsed
        : editingGate.proposedBudget,
      proposedAction: editAction.trim() || editingGate.proposedAction,
    };
    setEditingGate(null);
    await handleDecision(updatedGate, "approved", updatedGate.proposedBudget);
  };

  const visibleList = tab === "Pending" ? gates : resolvedGates;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#829CBC]">
            Human-in-the-Loop Governance
          </span>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-50 sm:text-[1.65rem]">
            Approvals Queue
          </h1>
          <p className="text-sm text-[#B6CBE0]">
            High-stakes agent actions pause here for human authorization,
            parameter edits, or rejection.
          </p>
        </div>

        <div
          role="tablist"
          className="inline-flex gap-1.5 rounded-xl border border-[#829CBC]/25 bg-[#1F487E]/65 p-1"
        >
          {(["Pending", "Resolved"] as const).map((name) => {
            const count =
              name === "Pending" ? gates.length : resolvedGates.length;
            return (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={tab === name}
                onClick={() => setTab(name)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  tab === name
                    ? "bg-[#6290C8]/45 text-white"
                    : "text-[#B6CBE0] hover:text-white"
                }`}
              >
                {name} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {loading ? (
        <div className="flex min-h-[40vh] items-center justify-center">
          <Loader2 className="h-7 w-7 animate-spin text-[#6290C8]" />
        </div>
      ) : visibleList.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#829CBC]/35 p-12 text-center text-[#B6CBE0]">
          <h2 className="text-base font-semibold text-white">
            No {tab.toLowerCase()} approvals
          </h2>
          <p className="mt-1 text-sm">
            Deploy a mission in{" "}
            <Link
              href="/mission-control"
              className="text-[#829CBC] underline hover:text-white"
            >
              Mission Control
            </Link>{" "}
            to trigger a Human-in-the-Loop gate.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {visibleList.map((gate) => {
            const isBusy = busyId === gate.id;
            const isPending = gate.status === "PENDING";

            return (
              <Card key={gate.id} className="flex flex-col gap-4 p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[#B6CBE0]">
                    {gate.id} • Mission {gate.missionId}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full border border-red-400/40 bg-red-500/18 px-2.5 py-0.5 font-mono text-[11px] font-bold text-red-200">
                      High Risk
                    </span>
                    <Badge
                      tone={
                        gate.status === "PENDING"
                          ? "amber"
                          : gate.status === "APPROVED"
                            ? "emerald"
                            : "red"
                      }
                    >
                      {gate.status}
                    </Badge>
                  </div>
                </div>

                <div>
                  <h2 className="text-lg font-bold text-slate-50">
                    Approve ${gate.proposedBudget.toLocaleString()} Allocation
                  </h2>
                  <p className="mt-1 text-sm text-[#DCE9F7]">
                    {gate.proposedAction}
                  </p>
                </div>

                <div className="space-y-1.5 rounded-xl border border-[#829CBC]/22 bg-[#15274A]/85 p-3.5 font-mono text-xs">
                  <div className="flex justify-between gap-3">
                    <span className="text-[#829CBC]">Proposed Allocation</span>
                    <span className="text-slate-100">
                      ${gate.proposedBudget.toLocaleString()} USD
                    </span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-[#829CBC]">Target Task</span>
                    <span className="text-slate-100">{gate.taskId}</span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-[#829CBC]">Mission Link</span>
                    <Link
                      href={`/mission-control?missionId=${encodeURIComponent(gate.missionId)}`}
                      className="inline-flex items-center gap-1 text-[#6290C8] hover:underline"
                    >
                      Inspect DAG
                      <ExternalLink className="h-3 w-3" />
                    </Link>
                  </div>
                </div>

                {isPending ? (
                  <div className="mt-auto flex flex-wrap gap-2.5">
                    <Button
                      variant="emerald"
                      size="sm"
                      disabled={isBusy}
                      onClick={() => void handleDecision(gate, "approved")}
                    >
                      {isBusy ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Check className="h-3.5 w-3.5" />
                      )}
                      Approve &amp; Resume Mission
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled={isBusy}
                      onClick={() => {
                        setEditingGate(gate);
                        setEditBudget(String(gate.proposedBudget));
                        setEditAction(gate.proposedAction);
                      }}
                    >
                      Edit Parameters
                    </Button>
                    <Button
                      variant="danger-outline"
                      size="sm"
                      disabled={isBusy}
                      onClick={() => void handleDecision(gate, "rejected")}
                    >
                      <X className="h-3.5 w-3.5" />
                      Reject
                    </Button>
                  </div>
                ) : (
                  <div className="mt-auto font-mono text-xs text-[#B6CBE0]">
                    Decision recorded • {gate.status}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}

      {/* Edit Parameters Modal */}
      {editingGate ? (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#122243]/75 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditingGate(null);
          }}
        >
          <div className="modal-enter w-full max-w-[540px] overflow-hidden rounded-2xl border border-[#6290C8]/45 bg-[#1D3461] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#829CBC]/20 px-6 py-5">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#829CBC]">
                  Human-in-the-Loop Override
                </span>
                <h2 className="text-lg font-bold text-slate-50">
                  Edit Action Parameters
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setEditingGate(null)}
                aria-label="Close modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#829CBC]/25 bg-[#1F487E]/60 text-[#B6CBE0] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="space-y-4 p-6">
              <div>
                <label
                  htmlFor="edit-budget"
                  className="mb-1.5 block text-xs font-semibold text-slate-100"
                >
                  Allocated Budget Parameter (USD)
                </label>
                <input
                  id="edit-budget"
                  type="number"
                  min={0}
                  step={100}
                  value={editBudget}
                  onChange={(e) => setEditBudget(e.target.value)}
                  required
                  className="w-full rounded-lg border border-[#829CBC]/25 bg-[#15274A] px-3.5 py-2.5 font-mono text-sm text-slate-100 focus:border-[#6290C8] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-action"
                  className="mb-1.5 block text-xs font-semibold text-slate-100"
                >
                  Execution Scope &amp; Constraints
                </label>
                <textarea
                  id="edit-action"
                  rows={3}
                  value={editAction}
                  onChange={(e) => setEditAction(e.target.value)}
                  required
                  className="w-full rounded-lg border border-[#829CBC]/25 bg-[#15274A] px-3.5 py-2.5 text-sm text-slate-100 focus:border-[#6290C8] focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2.5 border-t border-[#829CBC]/20 pt-4">
                <Button variant="ghost" onClick={() => setEditingGate(null)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary">
                  Save &amp; Approve Action
                </Button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
