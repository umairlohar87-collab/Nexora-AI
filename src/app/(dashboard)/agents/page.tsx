"use client";

import { useEffect, useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { useToast } from "@/components/ToastProvider";
import { Badge, type BadgeTone } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { getAgentStatuses } from "@/lib/api-client";
import { MOCK_AGENTS } from "@/lib/mock-data";
import type { AgentStatusInfo, TaskStatus } from "@/lib/types";

interface ExtendedAgentCard extends AgentStatusInfo {
  code: string;
  codename: string;
  model: string;
  autonomy: "Full Auto" | "Ask Before Action";
  successRate: number;
  tools: string[];
  systemPrompt: string;
}

const ALL_TOOLS = [
  "Web Search",
  "Calculator",
  "PDF Exporter",
  "Calendar Sync",
  "SQL Engine",
  "CRM Connector",
];

const AGENT_DETAILS: Record<
  string,
  Omit<ExtendedAgentCard, keyof AgentStatusInfo>
> = {
  researcher: {
    code: "RES-02",
    codename: "Atlas Deep Researcher",
    model: "Gemini-2.5-Pro",
    autonomy: "Full Auto",
    successRate: 97.8,
    tools: ["Web Search", "PDF Exporter"],
    systemPrompt:
      "You are Atlas Deep Researcher. Gather verified market TAM, competitor pricing matrices, and primary citations.",
  },
  analyst: {
    code: "ANA-03",
    codename: "Quantis Financial Unit",
    model: "GPT-4o-Quant",
    autonomy: "Ask Before Action",
    successRate: 98.6,
    tools: ["Calculator", "SQL Engine", "PDF Exporter"],
    systemPrompt:
      "You are Quantis Financial Unit. Compute unit economics, CAC payback, and ROI sensitivity. Pause at HITL gates for allocations above threshold.",
  },
  writer: {
    code: "WRT-04",
    codename: "Scribe Executive",
    model: "Claude-3.7-Sonnet",
    autonomy: "Ask Before Action",
    successRate: 98.1,
    tools: ["PDF Exporter", "CRM Connector"],
    systemPrompt:
      "You are Scribe Executive. Synthesize verified research and financial tables into board-ready reports and external drafts.",
  },
  scheduler: {
    code: "SCH-05",
    codename: "Chronos Planner",
    model: "Nexora-Reasoning-4.5",
    autonomy: "Full Auto",
    successRate: 99.1,
    tools: ["Calendar Sync", "CRM Connector"],
    systemPrompt:
      "You are Chronos Planner. Build critical-path execution schedules, owner assignments, and weekly telemetry milestones.",
  },
};

const STATUS_TONE: Record<TaskStatus, BadgeTone> = {
  STANDBY: "neutral",
  EXECUTING: "cyan",
  AWAITING_APPROVAL: "amber",
  COMPLETED: "emerald",
  FAILED: "red",
};

function mergeAgents(list: AgentStatusInfo[]): ExtendedAgentCard[] {
  return list.map((agent) => ({
    ...agent,
    ...(AGENT_DETAILS[agent.role] ?? {
      code: "AGT-00",
      codename: agent.name,
      model: "Nexora-Reasoning-4.5",
      autonomy: "Full Auto",
      successRate: 98.5,
      tools: ["Web Search"],
      systemPrompt: agent.description,
    }),
  }));
}

export default function AgentsPage() {
  const { pushToast } = useToast();
  const [agents, setAgents] = useState<ExtendedAgentCard[]>(() =>
    mergeAgents(MOCK_AGENTS)
  );
  const [editing, setEditing] = useState<ExtendedAgentCard | null>(null);

  useEffect(() => {
    let active = true;
    void getAgentStatuses().then((data) => {
      if (active && data.length > 0) {
        setAgents(mergeAgents(data));
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const handleSave = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editing) return;
    setAgents((prev) =>
      prev.map((a) => (a.role === editing.role ? editing : a))
    );
    pushToast({
      title: "Agent Configuration Saved",
      description: `Updated policy and tools for ${editing.name}.`,
      type: "success",
    });
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#829CBC]">
          Workforce Roster
        </span>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-50 sm:text-[1.65rem]">
          Agent Workforce Directory &amp; Customizer
        </h1>
        <p className="text-sm text-[#B6CBE0]">
          Inspect model engines, toggle tool sandboxes, and calibrate autonomy
          policies.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {agents.map((agent) => (
          <Card key={agent.role} className="flex flex-col gap-4 p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[#6290C8]/50 bg-gradient-to-br from-[#376996]/60 to-[#6290C8]/35 font-mono text-sm font-bold text-white">
                  {agent.code.slice(0, 2)}
                </div>
                <div>
                  <div className="font-mono text-xs text-[#B6CBE0]">
                    {agent.code} • {agent.codename}
                  </div>
                  <h2 className="text-lg font-bold text-slate-50">
                    {agent.name}
                  </h2>
                </div>
              </div>

              <Badge tone={STATUS_TONE[agent.status]}>{agent.status}</Badge>
            </div>

            <p className="text-sm leading-relaxed text-[#DCE9F7]">
              {agent.description}
            </p>

            <div className="grid grid-cols-2 gap-3 rounded-lg border border-[#829CBC]/22 bg-[#15274A]/80 p-3">
              <div>
                <div className="text-xs text-[#B6CBE0]">Model Engine</div>
                <div className="mt-0.5 font-mono text-xs font-semibold text-slate-50">
                  {agent.model}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#B6CBE0]">Success Rate</div>
                <div className="mt-0.5 font-mono text-xs font-semibold text-emerald-300">
                  {agent.successRate}% ({agent.completedTasks} runs)
                </div>
              </div>
            </div>

            <div>
              <div className="mb-2 text-xs text-[#B6CBE0]">
                Equipped Tools &amp; Autonomy:{" "}
                <strong className="text-white">{agent.autonomy}</strong>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {agent.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md border border-[#829CBC]/25 bg-[#15274A]/65 px-2.5 py-1 font-mono text-[11px] text-[#DCE9F7]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <Button
              variant="ghost"
              className="mt-auto w-full"
              onClick={() => setEditing(agent)}
            >
              Configure Agent
            </Button>
          </Card>
        ))}
      </div>

      {/* Agent Customizer Slide-Over Drawer */}
      {editing ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-agent-title"
          className="fixed inset-0 z-50 flex justify-end bg-[#122243]/75 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditing(null);
          }}
        >
          <div className="drawer-enter flex h-full w-full max-w-[460px] flex-col border-l border-[#6290C8]/40 bg-[#1D3461]">
            <div className="flex items-center justify-between border-b border-[#829CBC]/20 px-6 py-5">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#829CBC]">
                  Agent Customizer
                </span>
                <h2
                  id="drawer-agent-title"
                  className="text-lg font-bold text-slate-50"
                >
                  Configure {editing.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setEditing(null)}
                aria-label="Close drawer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#829CBC]/25 bg-[#1F487E]/60 text-[#B6CBE0] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              onSubmit={handleSave}
              className="flex flex-1 flex-col overflow-y-auto p-6 space-y-5"
            >
              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-100">
                  Model Engine
                </label>
                <select
                  value={editing.model}
                  onChange={(e) =>
                    setEditing({ ...editing, model: e.target.value })
                  }
                  className="w-full rounded-lg border border-[#829CBC]/25 bg-[#15274A] px-3.5 py-2.5 text-sm text-slate-100 focus:border-[#6290C8] focus:outline-none"
                >
                  <option value="Nexora-Reasoning-4.5">
                    Nexora-Reasoning-4.5 (Flagship)
                  </option>
                  <option value="Claude-3.7-Sonnet">
                    Claude-3.7-Sonnet (Analytical)
                  </option>
                  <option value="GPT-4o-Quant">
                    GPT-4o-Quant (Structured Data)
                  </option>
                  <option value="Gemini-2.5-Pro">
                    Gemini-2.5-Pro (Deep Context)
                  </option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-100">
                  Autonomy Level
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {(["Full Auto", "Ask Before Action"] as const).map((mode) => (
                    <label
                      key={mode}
                      className={`flex gap-2.5 rounded-lg border p-3 cursor-pointer ${
                        editing.autonomy === mode
                          ? "border-[#6290C8] bg-[#376996]/45"
                          : "border-[#829CBC]/25 bg-[#15274A]/80"
                      }`}
                    >
                      <input
                        type="radio"
                        name="autonomy"
                        checked={editing.autonomy === mode}
                        onChange={() =>
                          setEditing({ ...editing, autonomy: mode })
                        }
                        className="mt-1 accent-[#6290C8]"
                      />
                      <span className="text-xs">
                        <strong className="block text-slate-100">{mode}</strong>
                        <span className="text-[#B6CBE0]">
                          {mode === "Full Auto"
                            ? "Executes subtasks independently"
                            : "Pauses at HITL approval gate"}
                        </span>
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-100">
                  Equipped Tools
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {ALL_TOOLS.map((tool) => {
                    const checked = editing.tools.includes(tool);
                    return (
                      <label
                        key={tool}
                        className="flex items-center gap-2 rounded-lg border border-[#829CBC]/25 bg-[#15274A]/80 px-3 py-2.5 text-xs text-slate-100 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) => {
                            const nextTools = e.target.checked
                              ? [...editing.tools, tool]
                              : editing.tools.filter((t) => t !== tool);
                            setEditing({
                              ...editing,
                              tools: nextTools.length
                                ? nextTools
                                : ["Web Search"],
                            });
                          }}
                          className="accent-[#6290C8]"
                        />
                        <span>{tool}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="config-agent-prompt"
                  className="mb-2 block text-xs font-semibold text-slate-100"
                >
                  System Instructions
                </label>
                <textarea
                  id="config-agent-prompt"
                  rows={5}
                  value={editing.systemPrompt}
                  onChange={(e) =>
                    setEditing({ ...editing, systemPrompt: e.target.value })
                  }
                  className="w-full rounded-lg border border-[#829CBC]/25 bg-[#15274A] p-3 font-mono text-xs leading-relaxed text-slate-100 focus:border-[#6290C8] focus:outline-none"
                />
              </div>

              <div className="mt-auto flex justify-end gap-2.5 border-t border-[#829CBC]/20 pt-4">
                <Button variant="ghost" onClick={() => setEditing(null)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary">
                  Save Configuration
                </Button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
