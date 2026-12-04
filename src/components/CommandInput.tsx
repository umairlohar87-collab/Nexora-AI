"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Zap } from "lucide-react";
import { createMission } from "@/lib/api-client";
import { PRESET_MISSIONS } from "@/lib/mock-data";
import { useToast } from "./ToastProvider";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";

interface CommandInputProps {
  initialInstruction?: string;
  statusLabel?: string;
  onMissionCreated?: (id: string) => void;
}

export function CommandInput({
  initialInstruction = "",
  statusLabel = "READY",
  onMissionCreated,
}: CommandInputProps) {
  const router = useRouter();
  const { pushToast } = useToast();
  const [instruction, setInstruction] = useState(
    initialInstruction || PRESET_MISSIONS[0].instruction
  );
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
        description: `Orchestrator initialized workflow ${id} across specialist agents.`,
        type: "success",
      });
      if (onMissionCreated) {
        onMissionCreated(id);
      } else {
        router.push(`/mission-control?missionId=${encodeURIComponent(id)}`);
      }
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
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="border-indigo-500/30 bg-gradient-to-b from-[#0D121F]/95 to-[#0A0E18]/98 p-6">
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-cyan-400">
            One Instruction Command Center
          </span>
          <h2 className="mt-0.5 text-lg font-bold text-slate-100">
            Deploy Autonomous Multi-Agent Mission
          </h2>
        </div>

        <span className="font-mono text-xs text-slate-400">
          STATUS: {statusLabel}
        </span>
      </div>

      <form onSubmit={handleSubmit}>
        <label htmlFor="mission-instruction" className="sr-only">
          Mission Instruction
        </label>
        <textarea
          id="mission-instruction"
          rows={3}
          value={instruction}
          onChange={(e) => setInstruction(e.target.value)}
          placeholder="Describe your end-to-end objective (e.g., Launch SaaS Go-To-Market & Budget Plan)..."
          className="min-h-[92px] w-full resize-y rounded-xl border border-white/15 bg-[#06080F]/85 px-4 py-3.5 text-[0.95rem] text-slate-100 placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
        />

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3.5">
          <div className="flex flex-wrap gap-2">
            {PRESET_MISSIONS.map((preset) => {
              const isSelected = instruction === preset.instruction;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setInstruction(preset.instruction)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-150 cursor-pointer ${
                    isSelected
                      ? "border-indigo-500 bg-indigo-500/20 text-slate-100"
                      : "border-white/[0.08] bg-white/[0.04] text-slate-400 hover:border-indigo-500/60 hover:text-slate-100"
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          <Button
            type="submit"
            disabled={!instruction.trim() || isSubmitting}
            variant="primary"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Deploying...
              </>
            ) : (
              <>
                <Zap className="h-4 w-4" />
                Deploy Workforce
              </>
            )}
          </Button>
        </div>
      </form>
    </Card>
  );
}
