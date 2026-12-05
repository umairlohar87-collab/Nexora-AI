"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";
import { createMission } from "@/lib/api-client";
import { useToast } from "./ToastProvider";
import { Button } from "./ui/Button";

const HERO_PRESETS = [
  {
    id: "preset-gtm",
    label: "Launch SaaS Go-To-Market & Budget Plan",
    prompt:
      "Launch SaaS Go-To-Market & Budget Plan for our Q3 enterprise AI launch across North America and EMEA, including CAC modeling and 12-week rollout timeline.",
  },
  {
    id: "preset-intel",
    label: "Competitor & Market Intelligence Report",
    prompt:
      "Generate a comprehensive Competitor & Market Intelligence Report benchmarking top 5 autonomous agent platforms, pricing tiers, and whitespace opportunities.",
  },
  {
    id: "preset-hiring",
    label: "Enterprise Hiring & Onboarding Roadmap",
    prompt:
      "Design an Enterprise Hiring & Onboarding Roadmap for 18 engineering and GTM hires over Q3-Q4 with compensation bands and 30-60-90 day milestones.",
  },
];

export function HeroPromptWidget() {
  const router = useRouter();
  const { pushToast } = useToast();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [prompt, setPrompt] = useState(HERO_PRESETS[0].prompt);
  const [launching, setLaunching] = useState(false);

  const activeLabel = HERO_PRESETS[selectedIdx]?.label ?? "Custom Directive";

  const handleDeploy = async () => {
    const trimmed = prompt.trim();
    if (!trimmed || launching) return;
    setLaunching(true);
    try {
      const { id } = await createMission(trimmed);
      router.push(`/mission-control?missionId=${encodeURIComponent(id)}`);
    } catch (error) {
      pushToast({
        title: "Mission Launch Failed",
        description:
          error instanceof Error
            ? error.message
            : "Falling back to Mission Control workspace.",
        type: "error",
      });
      router.push(`/mission-control?preset=${encodeURIComponent(trimmed)}`);
    } finally {
      setLaunching(false);
    }
  };

  return (
    <div className="glass-panel view-enter rounded-3xl p-6 shadow-[0_0_45px_-10px_rgba(98,144,200,0.38)]">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </div>
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#829CBC]">
          Try a Mission Prompt
        </span>
      </div>

      <label
        htmlFor="hero-prompt-input"
        className="mb-2 block text-xs font-semibold text-slate-100"
      >
        Single Executive Instruction
      </label>
      <textarea
        id="hero-prompt-input"
        rows={3}
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        className="w-full rounded-lg border border-[#829CBC]/25 bg-[#15274A]/90 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-[#829CBC] focus:border-[#6290C8] focus:outline-none focus:ring-2 focus:ring-[#6290C8]/25"
      />

      {/* Preset Pills */}
      <div className="my-3.5 flex flex-wrap gap-2">
        {HERO_PRESETS.map((preset, idx) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => {
              setSelectedIdx(idx);
              setPrompt(preset.prompt);
            }}
            className={`rounded-full border px-3 py-1.5 text-left text-xs font-medium leading-snug transition-all duration-150 cursor-pointer ${
              selectedIdx === idx
                ? "border-[#6290C8] bg-[#376996]/55 text-white"
                : "border-[#829CBC]/25 bg-[#1F487E]/35 text-[#B6CBE0] hover:border-[#6290C8]/70 hover:text-white"
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>

      {/* Live Preview Stream */}
      <div className="space-y-2 rounded-xl border border-[#829CBC]/22 bg-[#142548]/95 p-3.5 font-mono text-xs">
        <div className="flex items-start gap-2 text-[#B6CBE0]">
          <span className="shrink-0 font-semibold text-[#6290C8]">
            [Orchestrator]
          </span>
          <span>Scoped mission: &ldquo;{activeLabel}&rdquo;</span>
        </div>
        <div className="flex items-start gap-2 text-[#B6CBE0]">
          <span className="shrink-0 font-semibold text-[#829CBC]">
            [Researcher]
          </span>
          <span>Extracting TAM benchmarks &amp; competitor pricing tiers.</span>
        </div>
        <div className="flex items-start gap-2 text-[#B6CBE0]">
          <span className="shrink-0 font-semibold text-emerald-300">
            [Data Analyst]
          </span>
          <span>Modeling budget ROI &amp; payback sensitivity.</span>
        </div>
        <div className="flex items-start gap-2 text-[#B6CBE0]">
          <span className="shrink-0 font-semibold text-amber-300">
            [HITL Gate]
          </span>
          <span>Pausing budget commitment for human authorization.</span>
        </div>
      </div>

      <div className="mt-4">
        <Button
          onClick={() => void handleDeploy()}
          disabled={!prompt.trim() || launching}
          className="w-full"
        >
          {launching ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Deploying to Mission Control...
            </>
          ) : (
            <>
              Deploy This Prompt in Live Dashboard
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
