import Link from "next/link";
import {
  ArrowRight,
  Cpu,
  GitBranch,
  Layers,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

interface PreviewScenario {
  title: string;
  badge: string;
  summary: string;
  agents: string[];
  mockMissionId: string;
  instruction: string;
}

const PREVIEW_SCENARIOS: PreviewScenario[] = [
  {
    title: "SaaS GTM Campaign",
    badge: "HITL Gate Demo",
    summary:
      "Orchestrate ICP research, $25k paid channel modeling, launch copy, and a 6-week GTM rollout calendar.",
    agents: ["Researcher", "Analyst", "Writer", "Scheduler"],
    mockMissionId: "msn-gtm-001",
    instruction:
      "Design a Q3 B2B SaaS go-to-market campaign for an AI observability platform with a $25,000 paid acquisition budget, competitive positioning, launch copy, and a 6-week rollout schedule.",
  },
  {
    title: "Competitor Architecture Audit",
    badge: "Completed Report",
    summary:
      "Benchmark 4 autonomous agent platforms across latency, pricing, and governance to produce a board battlecard.",
    agents: ["Researcher", "Analyst", "Writer", "Scheduler"],
    mockMissionId: "msn-audit-002",
    instruction:
      "Conduct a deep technical and pricing audit of our top 4 autonomous agent orchestration competitors, synthesize differentiation gaps, and draft an executive battlecard.",
  },
  {
    title: "Hackathon Operations Plan",
    badge: "Multi-Stage DAG",
    summary:
      "Plan a 48-hour global developer hackathon for 500 builders with GPU budget caps, rubric, and run-of-show.",
    agents: ["Researcher", "Analyst", "Writer", "Scheduler"],
    mockMissionId: "msn-hack-003",
    instruction:
      "Plan a 48-hour global AI developer hackathon for 500 participants including sponsor outreach, cloud credit budgeting, judging rubric, and run-of-show schedule.",
  },
];

export default function LandingPage() {
  const useMocks = process.env.NEXT_PUBLIC_USE_MOCKS === "true";

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100">
      {/* Subtle Top Grid Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 text-cyan-400 shadow-lg shadow-cyan-500/10">
              <Cpu className="h-5 w-5" />
            </div>
            <div>
              <span className="text-sm font-bold tracking-wider text-slate-100">
                NEXORA <span className="text-cyan-400">AI</span>
              </span>
              <span className="ml-2 hidden rounded border border-slate-800 bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] text-slate-400 sm:inline-block">
                AUTONOMOUS WORKFORCE
              </span>
            </div>
          </div>

          <Link href="/mission-control">
            <Button size="sm">
              Enter Workspace
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Hero */}
      <main className="relative z-10 flex-1">
        <section className="mx-auto max-w-6xl px-4 pb-14 pt-16 sm:px-6 sm:pt-24">
          <div className="mx-auto max-w-3xl text-center">
            <Badge tone="cyan" className="mb-5">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
              Deterministic DAG Orchestration + HITL Governance
            </Badge>

            <h1 className="text-4xl font-extrabold tracking-tight text-slate-50 sm:text-6xl">
              NEXORA <span className="text-cyan-400">AI</span>
            </h1>

            <p className="mt-3 text-lg font-medium text-cyan-300/90 sm:text-xl">
              The Autonomous AI Workforce
            </p>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Issue a single strategic directive and watch specialized Researcher,
              Analyst, Writer, and Scheduler agents collaborate across a live
              dependency graph — with real-time SSE telemetry and Human-in-the-Loop
              budget approval gates.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href="/mission-control">
                <Button size="lg">
                  Enter Workspace
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/agents">
                <Button variant="secondary" size="lg">
                  Explore Workforce
                </Button>
              </Link>
            </div>
          </div>

          {/* Core Capabilities Strip */}
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Card className="p-4 bg-slate-900/60">
              <div className="flex items-center gap-2.5 text-cyan-400">
                <GitBranch className="h-4 w-4" />
                <h2 className="text-sm font-semibold text-slate-100">
                  Live Agent DAG
                </h2>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Inspect every node&apos;s execution state, upstream dependencies, and
                structured JSON payloads in real time.
              </p>
            </Card>

            <Card className="p-4 bg-slate-900/60">
              <div className="flex items-center gap-2.5 text-amber-400">
                <ShieldCheck className="h-4 w-4" />
                <h2 className="text-sm font-semibold text-slate-100">
                  HITL Approval Gates
                </h2>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Pause high-stakes budget commitments for human review, adjust
                spend caps inline, and resume safely.
              </p>
            </Card>

            <Card className="p-4 bg-slate-900/60">
              <div className="flex items-center gap-2.5 text-emerald-400">
                <Terminal className="h-4 w-4" />
                <h2 className="text-sm font-semibold text-slate-100">
                  SSE Stream &amp; Print Vault
                </h2>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Follow millisecond agent logs via Server-Sent Events and export
                final strategic deliverables to PDF.
              </p>
            </Card>
          </div>
        </section>

        {/* Interactive Mission Preview Cards */}
        <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-100 sm:text-xl">
                Interactive Mission Scenarios
              </h2>
              <p className="text-xs text-slate-400 sm:text-sm">
                Select a preset workflow to inspect its live DAG or launch directly
                in Mission Control.
              </p>
            </div>
            <Layers className="hidden h-5 w-5 text-slate-500 sm:block" />
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {PREVIEW_SCENARIOS.map((scenario) => {
              const targetHref = useMocks
                ? `/mission-control?missionId=${encodeURIComponent(scenario.mockMissionId)}`
                : `/mission-control?preset=${encodeURIComponent(scenario.instruction)}`;

              return (
                <Link key={scenario.title} href={targetHref} className="group block">
                  <Card
                    elevated
                    className="flex h-full flex-col justify-between p-5 hover:border-cyan-400/50 hover:shadow-cyan-500/10"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <Badge tone="cyan">{scenario.badge}</Badge>
                        <ArrowRight className="h-4 w-4 text-slate-500 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-cyan-400" />
                      </div>
                      <h3 className="mt-4 text-base font-semibold text-slate-100 group-hover:text-cyan-300 transition-colors">
                        {scenario.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-400">
                        {scenario.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-800/80 pt-3.5">
                      {scenario.agents.map((agent) => (
                        <span
                          key={agent}
                          className="rounded-md border border-slate-800 bg-slate-950 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                        >
                          {agent}
                        </span>
                      ))}
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800/80 bg-slate-950">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:px-6">
          <p>NEXORA AI — Autonomous Multi-Agent Orchestration</p>
          <p className="font-mono text-slate-400">v1.0.0 • Next.js 15 App Router</p>
        </div>
      </footer>
    </div>
  );
}
