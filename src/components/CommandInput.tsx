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
    <Card className="border-[#6290C8]/35 bg-gradient-to-b from-[#1F487E]/85 to-[#1D3461]/95 p-6">
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#829CBC]">
            One Instruction Command Center
          </span>
          <h2 className="mt-0.5 text-lg font-bold text-slate-50">
            Deploy Autonomous Multi-Agent Mission
          </h2>
        </div>

        <span className="font-mono text-xs text-[#B6CBE0]">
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
          className="min-h-[92px] w-full resize-y rounded-xl border border-[#829CBC]/30 bg-[#15274A]/90 px-4 py-3.5 text-[0.95rem] text-slate-100 placeholder:text-[#829CBC] focus:border-[#6290C8] focus:outline-none focus:ring-2 focus:ring-[#6290C8]/25"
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
                      ? "border-[#6290C8] bg-[#376996]/60 text-white"
                      : "border-[#829CBC]/25 bg-[#1F487E]/35 text-[#B6CBE0] hover:border-[#6290C8]/70 hover:text-white"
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
