"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Rocket, Sparkles } from "lucide-react";
import { createMission } from "@/lib/api-client";
import { PRESET_MISSIONS } from "@/lib/mock-data";
import { useToast } from "./ToastProvider";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";

interface CommandInputProps {
  initialInstruction?: string;
}

export function CommandInput({ initialInstruction = "" }: CommandInputProps) {
  const router = useRouter();
  const { pushToast } = useToast();
  const [instruction, setInstruction] = useState(initialInstruction);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialInstruction) {
      setInstruction(initialInstruction);
    }
  }, [initialInstruction]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = instruction.trim();
    if (!trimmed || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const { id } = await createMission(trimmed);
      pushToast({
        title: "Mission Dispatched",
        description: `Orchestrator initialized workflow ${id}.`,
        type: "success",
      });
      router.push(`/mission-control?missionId=${encodeURIComponent(id)}`);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to dispatch mission. Please retry.";
      pushToast({
        title: "Mission Launch Failed",
        description: message,
        type: "error",
      });
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="mx-auto w-full max-w-3xl border-slate-800 bg-slate-900/95 p-6 shadow-2xl shadow-slate-950/80 sm:p-8">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" />
            Command Center
          </div>
          <h1 className="mt-3 text-xl font-bold text-slate-100 sm:text-2xl">
            Dispatch Autonomous Mission
          </h1>
          <p className="mt-1 text-xs text-slate-400 sm:text-sm">
            Describe your objective, budget constraints, and timeline. NEXORA
            will decompose the goal into an executable multi-agent DAG.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="mission-instruction"
            className="mb-2 block text-xs font-medium uppercase tracking-wider text-slate-400"
          >
            Mission Directive
          </label>
          <textarea
            id="mission-instruction"
            rows={4}
            value={instruction}
            onChange={(e) => setInstruction(e.target.value)}
            placeholder="e.g., Plan a Q3 enterprise launch campaign with a $25,000 ad budget, competitive audit, messaging brief, and 6-week milestone schedule..."
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
          />
        </div>

        {/* Preset Mission Pills */}
        <div>
          <p className="mb-2 text-xs font-medium text-slate-400">
            Quick-fill presets:
          </p>
          <div className="flex flex-wrap gap-2">
            {PRESET_MISSIONS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => setInstruction(preset.instruction)}
                className="rounded-full border border-slate-700 bg-slate-950/90 px-3 py-1.5 text-xs font-medium text-slate-300 transition-all duration-150 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-300 cursor-pointer"
              >
                + {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col-reverse items-stretch justify-between gap-3 border-t border-slate-800 pt-4 sm:flex-row sm:items-center">
          <span className="font-mono text-xs text-slate-500">
            Agents ready: Researcher • Analyst • Writer • Scheduler
          </span>

          <Button
            type="submit"
            disabled={!instruction.trim() || isSubmitting}
            size="lg"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Initializing DAG...
              </>
            ) : (
              <>
                <Rocket className="h-4 w-4" />
                Launch Mission
              </>
            )}
          </Button>
        </div>
      </form>
    </Card>
  );
}
