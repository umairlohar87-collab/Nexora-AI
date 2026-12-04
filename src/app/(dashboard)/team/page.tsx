import { Card } from "@/components/ui/Card";

const TEAM_MEMBERS = [
  {
    initials: "PA",
    name: "Pawan",
    role: "Lead Full-Stack & Frontend Architect",
    stack: ["Next.js App Router", "React Flow Canvas", "UI/UX"],
    summary:
      "Architected the Cyber-Obsidian design system, interactive multi-agent orchestration canvas, responsive workspace shell, and real-time telemetry interfaces.",
  },
  {
    initials: "UM",
    name: "Umair",
    role: "AI Orchestration & Multi-Agent Systems Lead",
    stack: ["LangGraph", "Agent State Machines", "Tool Calling"],
    summary:
      "Designed the deterministic multi-agent state machine, hierarchical task decomposition protocol, tool invocation sandboxes, and Human-in-the-Loop pause/resume gates.",
  },
  {
    initials: "ZA",
    name: "Zaheer",
    role: "Backend Infrastructure, Database & Real-Time Pipelines",
    stack: ["PostgreSQL", "Event Queues", "Auth & Security"],
    summary:
      "Engineered persistent mission state storage, low-latency event streaming pipelines, workspace RBAC isolation, and cryptographic audit logging.",
  },
  {
    initials: "AS",
    name: "Ashita",
    role: "AI Research, Prompt Engineering, Dataset Curation & QA Testing",
    stack: ["Agent Prompts", "Evaluation Benchmarks", "Documentation"],
    summary:
      "Crafted specialized system prompts, adversarial evaluation benchmarks, confidence calibration scoring, and end-to-end multi-agent QA validation.",
  },
];

const ARCH_LAYERS = [
  {
    tag: "01 • PRESENTATION",
    tone: "text-cyan-400",
    title: "Frontend & Flow Canvas",
    desc: "Next.js App Router, React Flow interactive node graph, glassmorphic dark UI, and live SSE telemetry.",
  },
  {
    tag: "02 • ORCHESTRATION",
    tone: "text-indigo-400",
    title: "LangGraph State Machines",
    desc: "Deterministic agent routing, structured tool calling, memory handoffs, and Human-in-the-Loop checkpointing.",
  },
  {
    tag: "03 • INFRASTRUCTURE",
    tone: "text-emerald-400",
    title: "Data & Event Pipelines",
    desc: "PostgreSQL state persistence, async event queues, RBAC authentication, and immutable audit logs.",
  },
  {
    tag: "04 • QUALITY & EVALS",
    tone: "text-amber-400",
    title: "Prompt & QA Benchmarks",
    desc: "Curated evaluation datasets, confidence calibration scoring, hallucination guardrails, and prompt versioning.",
  },
];

export default function TeamPage() {
  return (
    <div className="space-y-8">
      <div>
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-cyan-400">
          Engineering &amp; Core Architecture
        </span>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-50 sm:text-[1.65rem]">
          Team &amp; System Architecture
        </h1>
        <p className="text-sm text-slate-400">
          Meet the engineering leadership powering NEXORA AI&apos;s autonomous
          multi-agent infrastructure.
        </p>
      </div>

      <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {TEAM_MEMBERS.map((member) => (
          <Card key={member.name} className="flex flex-col gap-3.5 p-6">
            <div className="flex items-center gap-4">
              <div className="grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 text-lg font-extrabold text-white">
                {member.initials}
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-100">
                  {member.name}
                </h2>
                <div className="text-sm font-semibold text-cyan-400">
                  {member.role}
                </div>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-slate-400">
              {member.summary}
            </p>

            <div className="flex flex-wrap gap-2">
              {member.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-indigo-500/35 bg-indigo-500/15 px-2.5 py-1 font-mono text-xs text-indigo-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </section>

      <Card className="p-6">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-cyan-400">
          Reference System Topology
        </span>
        <h2 className="mt-1 text-xl font-bold text-slate-100">
          End-to-End Multi-Agent Runtime Stack
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {ARCH_LAYERS.map((layer) => (
            <div
              key={layer.tag}
              className="rounded-xl border border-white/[0.08] bg-[#06080F]/80 p-4"
            >
              <div className={`mb-1.5 font-mono text-xs ${layer.tone}`}>
                {layer.tag}
              </div>
              <h3 className="mb-1.5 text-sm font-bold text-slate-100">
                {layer.title}
              </h3>
              <p className="text-xs leading-relaxed text-slate-400">
                {layer.desc}
              </p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
