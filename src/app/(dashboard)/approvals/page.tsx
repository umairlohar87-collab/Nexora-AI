"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Check,
  ExternalLink,
  Loader2,
  ShieldCheck,
  X,
} from "lucide-react";
import { useToast } from "@/components/ToastProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { getPendingApprovals, submitApproval } from "@/lib/api-client";
import type { ApprovalGate } from "@/lib/types";

export default function ApprovalsPage() {
  const { pushToast } = useToast();
  const [gates, setGates] = useState<ApprovalGate[]>([]);
  const [budgetEdits, setBudgetEdits] = useState<Record<string, string>>({});
  const [busyId, setBusyId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const loadGates = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getPendingApprovals();
      setGates(data);
      const nextBudgets: Record<string, string> = {};
      for (const gate of data) {
        nextBudgets[gate.id] = String(gate.proposedBudget);
      }
      setBudgetEdits(nextBudgets);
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
    decision: "approved" | "rejected"
  ) => {
    const rawBudget = Number(budgetEdits[gate.id]);
    const editedBudget =
      Number.isFinite(rawBudget) && rawBudget >= 0 ? rawBudget : undefined;

    setBusyId(gate.id);
    try {
      await submitApproval({
        gateId: gate.id,
        decision,
        editedBudget,
      });
      setGates((prev) => prev.filter((item) => item.id !== gate.id));
      pushToast({
        title:
          decision === "approved"
            ? "Approval Gate Cleared"
            : "Approval Gate Rejected",
        description: `Gate ${gate.id} marked as ${decision}.`,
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

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 text-amber-400">
            <ShieldCheck className="h-4 w-4" />
            <span className="font-mono text-xs uppercase tracking-wider">
              Human-in-the-Loop Governance
            </span>
          </div>
          <h1 className="mt-1.5 text-2xl font-bold text-slate-100">
            Approvals Queue
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Review and authorize high-impact budget commitments before
            autonomous execution resumes.
          </p>
        </div>

        <Badge tone={gates.length > 0 ? "amber" : "emerald"}>
          {gates.length} Pending {gates.length === 1 ? "Gate" : "Gates"}
        </Badge>
      </div>

      {loading ? (
        <div className="flex min-h-[40vh] items-center justify-center">
          <Loader2 className="h-7 w-7 animate-spin text-cyan-400" />
        </div>
      ) : gates.length === 0 ? (
        <Card className="p-10 text-center">
          <ShieldCheck className="mx-auto h-10 w-10 text-emerald-400" />
          <h2 className="mt-3 text-lg font-semibold text-slate-100">
            All Clear — No Pending Approvals
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            All active missions are executing within approved guardrails.
          </p>
          <div className="mt-5">
            <Link href="/mission-control">
              <Button size="sm">Open Mission Control</Button>
            </Link>
          </div>
        </Card>
      ) : (
        <div className="space-y-4">
          {gates.map((gate) => {
            const isBusy = busyId === gate.id;

            return (
              <Card
                key={gate.id}
                className="border-amber-400/40 bg-slate-900/95 p-5 sm:p-6"
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone="amber">{gate.status}</Badge>
                      <span className="font-mono text-xs text-slate-400">
                        Gate: {gate.id} • Task: {gate.taskId}
                      </span>
                      <Link
                        href={`/mission-control?missionId=${encodeURIComponent(gate.missionId)}`}
                        className="inline-flex items-center gap-1 font-mono text-xs text-cyan-400 hover:text-cyan-300"
                      >
                        Mission {gate.missionId}
                        <ExternalLink className="h-3 w-3" />
                      </Link>
                    </div>

                    {gate.missionInstruction ? (
                      <p className="text-xs text-slate-400 line-clamp-2">
                        Mission: &ldquo;{gate.missionInstruction}&rdquo;
                      </p>
                    ) : null}

                    <p className="text-sm font-medium text-slate-100">
                      {gate.proposedAction}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-end lg:shrink-0">
                    <div>
                      <label
                        htmlFor={`queue-budget-${gate.id}`}
                        className="mb-1 block text-[11px] font-medium uppercase tracking-wider text-slate-400"
                      >
                        Proposed Budget (USD)
                      </label>
                      <input
                        id={`queue-budget-${gate.id}`}
                        type="number"
                        min={0}
                        step={100}
                        value={budgetEdits[gate.id] ?? String(gate.proposedBudget)}
                        onChange={(e) =>
                          setBudgetEdits((prev) => ({
                            ...prev,
                            [gate.id]: e.target.value,
                          }))
                        }
                        disabled={isBusy}
                        className="w-full sm:w-36 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
                      />
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        variant="emerald"
                        disabled={isBusy}
                        onClick={() => void handleDecision(gate, "approved")}
                      >
                        {isBusy ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Check className="h-4 w-4" />
                        )}
                        Approve &amp; Resume
                      </Button>
                      <Button
                        variant="danger-outline"
                        disabled={isBusy}
                        onClick={() => void handleDecision(gate, "rejected")}
                      >
                        <X className="h-4 w-4" />
                        Reject
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
