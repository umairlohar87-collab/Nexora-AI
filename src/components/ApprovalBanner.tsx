"use client";

import { useEffect, useState } from "react";
import { Check, Loader2, ShieldAlert, X } from "lucide-react";
import { submitApproval } from "@/lib/api-client";
import type { ApprovalGate, Mission } from "@/lib/types";
import { useToast } from "./ToastProvider";
import { Button } from "./ui/Button";

interface ApprovalBannerProps {
  mission: Mission;
  approvalGate?: ApprovalGate | null;
  onResolved?: (decision: "approved" | "rejected", editedBudget?: number) => void;
}

export function ApprovalBanner({
  mission,
  approvalGate,
  onResolved,
}: ApprovalBannerProps) {
  const { pushToast } = useToast();
  const [hidden, setHidden] = useState(false);
  const [submitting, setSubmitting] = useState<"approved" | "rejected" | null>(
    null
  );

  const pendingTask = mission.tasks.find(
    (task) => task.status === "AWAITING_APPROVAL"
  );

  const derivedBudget =
    approvalGate?.proposedBudget ??
    (typeof pendingTask?.output?.proposedBudget === "number"
      ? pendingTask.output.proposedBudget
      : typeof pendingTask?.input?.proposedBudgetCap === "number"
        ? pendingTask.input.proposedBudgetCap
        : 25000);

  const [budget, setBudget] = useState<string>(String(derivedBudget));

  useEffect(() => {
    setBudget(String(derivedBudget));
    setHidden(false);
  }, [derivedBudget, mission.id]);

  if (mission.status !== "AWAITING_APPROVAL" || hidden) {
    return null;
  }

  const gateId = approvalGate?.id ?? `gate-${mission.id}`;
  const proposedAction =
    approvalGate?.proposedAction ??
    pendingTask?.objective ??
    "Agent execution paused at a financial Human-in-the-Loop governance checkpoint.";

  const handleDecision = async (decision: "approved" | "rejected") => {
    const parsedBudget = Number(budget);
    const editedBudget =
      Number.isFinite(parsedBudget) && parsedBudget >= 0
        ? parsedBudget
        : undefined;

    setSubmitting(decision);
    try {
      await submitApproval({
        gateId,
        decision,
        editedBudget,
      });
      setHidden(true);
      pushToast({
        title:
          decision === "approved"
            ? "Approval Granted — Resuming DAG"
            : "Gate Rejected — Mission Halted",
        description:
          decision === "approved" && editedBudget !== undefined
            ? `Authorized budget cap: $${editedBudget.toLocaleString()}`
            : undefined,
        type: decision === "approved" ? "success" : "info",
      });
      onResolved?.(decision, editedBudget);
    } catch (error) {
      pushToast({
        title: "Approval Submission Failed",
        description:
          error instanceof Error ? error.message : "Could not submit decision.",
        type: "error",
      });
    } finally {
      setSubmitting(null);
    }
  };

  return (
    <div
      role="alert"
      className="view-enter rounded-xl border border-amber-400/60 bg-amber-400/12 p-4 shadow-lg shadow-amber-500/10 sm:p-5"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-400/45 bg-amber-400/18 text-amber-300">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm font-semibold text-amber-200">
                Human-in-the-Loop Approval Required
              </h2>
              <span className="rounded border border-amber-400/35 bg-[#15274A]/85 px-2 py-0.5 font-mono text-[11px] text-amber-300">
                {gateId}
              </span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-100 sm:text-sm">
              {proposedAction}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-end lg:shrink-0">
          <div>
            <label
              htmlFor={`budget-${gateId}`}
              className="mb-1 block text-[11px] font-medium uppercase tracking-wider text-amber-200/90"
            >
              Proposed Budget (USD)
            </label>
            <input
              id={`budget-${gateId}`}
              type="number"
              min={0}
              step={100}
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              disabled={submitting !== null}
              className="w-full sm:w-36 rounded-lg border border-amber-400/45 bg-[#15274A] px-3 py-2 font-mono text-sm text-slate-100 focus:border-amber-300 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="emerald"
              disabled={submitting !== null}
              onClick={() => void handleDecision("approved")}
            >
              {submitting === "approved" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Check className="h-4 w-4" />
              )}
              Approve &amp; Resume
            </Button>

            <Button
              variant="danger-outline"
              disabled={submitting !== null}
              onClick={() => void handleDecision("rejected")}
            >
              {submitting === "rejected" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <X className="h-4 w-4" />
              )}
              Reject
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
