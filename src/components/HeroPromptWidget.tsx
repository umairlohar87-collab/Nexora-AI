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
    <div className="glass-panel rounded-3xl p-6 shadow-[0_0_40px_-10px_rgba(99,102,241,0.3)]">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
        </div>
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-cyan-400">
          Try a Mission Prompt
        </span>
      </div>

      <label
        htmlFor="hero-prompt-input"
        className="mb-2 block text-xs font-semibold text-slate-200"
      >
        Single Executive Instruction
      </label>
      <textarea
        id="hero-prompt-input"
        rows={3}
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        className="w-full rounded-lg border border-white/[0.08] bg-[#06080F]/80 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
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
                ? "border-indigo-500 bg-indigo-500/20 text-slate-100"
                : "border-white/[0.08] bg-white/[0.04] text-slate-400 hover:border-indigo-500/60 hover:text-slate-100"
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>

      {/* Live Preview Stream */}
      <div className="space-y-2 rounded-xl border border-white/[0.08] bg-[#06080F]/85 p-3.5 font-mono text-xs">
        <div className="flex items-start gap-2 text-slate-400">
          <span className="shrink-0 font-semibold text-indigo-400">
            [Orchestrator]
          </span>
          <span>Scoped mission: &ldquo;{activeLabel}&rdquo;</span>
        </div>
        <div className="flex items-start gap-2 text-slate-400">
          <span className="shrink-0 font-semibold text-cyan-400">
            [Researcher]
          </span>
          <span>Extracting TAM benchmarks &amp; competitor pricing tiers.</span>
        </div>
        <div className="flex items-start gap-2 text-slate-400">
          <span className="shrink-0 font-semibold text-emerald-400">
            [Data Analyst]
          </span>
          <span>Modeling budget ROI &amp; payback sensitivity.</span>
        </div>
        <div className="flex items-start gap-2 text-slate-400">
          <span className="shrink-0 font-semibold text-amber-400">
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
