import Link from "next/link";
import {
  Activity,
  BarChart3,
  FileText,
  Layers,
  Search,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";
import { HeroPromptWidget } from "@/components/HeroPromptWidget";
import { PublicFooter } from "@/components/PublicFooter";
import { PublicNavbar } from "@/components/PublicNavbar";
import { Button } from "@/components/ui/Button";

const CAPABILITIES = [
  {
    title: "Multi-Agent Collaboration",
    desc: "Orchestrator and specialized agents share live context graphs to solve complex initiatives concurrently.",
    icon: Users,
  },
  {
    title: "Intelligent Delegation",
    desc: "Hierarchical state machine decomposes vague executive goals into deterministic, verifiable subtasks.",
    icon: Layers,
  },
  {
    title: "Automated Research",
    desc: "Deep Researcher synthesizes market TAM, competitor pricing, and regulatory filings with citations.",
    icon: Search,
  },
  {
    title: "Document Generation",
    desc: "Executive Writer produces board-ready memos, financial tables, and RFP packets exportable to PDF.",
    icon: FileText,
  },
  {
    title: "Smart Workflows",
    desc: "Dynamic dependency routing coordinates Research, Analysis, Writing, and Scheduling in parallel.",
    icon: Zap,
  },
  {
    title: "Real-Time Monitoring",
    desc: "Watch every node transition and inter-agent message inside a live React Flow canvas and SSE terminal.",
    icon: Activity,
  },
  {
    title: "Human-in-the-Loop Control",
    desc: "High-stakes budgets and external communications pause automatically for operator sign-off or parameter edits.",
    icon: ShieldCheck,
  },
  {
    title: "Automated Reports",
    desc: "Completed missions archive structured spreadsheets, roadmaps, and printable executive summaries.",
    icon: BarChart3,
  },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicNavbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-14 sm:py-20">
          <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-11 px-4 sm:px-6 lg:grid-cols-[1.08fr_0.92fr]">
            <div>
              <div className="hero-pill-shimmer mb-5 inline-flex items-center gap-2.5 rounded-full border border-indigo-500/40 bg-gradient-to-r from-indigo-500/15 to-cyan-500/15 px-3.5 py-1.5 text-xs font-semibold text-indigo-200">
                <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#06b6d4] animate-pulse" />
                <span>NEXORA v4.5 • Autonomous Multi-Agent OS</span>
              </div>

              <h1 className="text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-slate-50 sm:text-5xl lg:text-[3.55rem]">
                Deploy an Entire{" "}
                <span className="gradient-text">Autonomous AI Workforce</span>{" "}
                in One Prompt.
              </h1>

              <p className="mt-4 text-lg font-semibold text-slate-200">
                One Instruction. Multiple Intelligent Agents. One Completed
                Mission.
              </p>

              <p className="mt-3 max-w-[560px] text-base leading-relaxed text-slate-400">
                NEXORA AI turns a single strategic instruction into coordinated
                research, financial modeling, executive writing, and timeline
                scheduling — governed by Human-in-the-Loop approval gates.
              </p>

              <div className="mt-7 flex flex-wrap gap-3.5">
                <Link href="/signup">
                  <Button variant="primary" size="lg">
                    Get Started Free
                  </Button>
                </Link>
                <Link href="/mission-control">
                  <Button variant="secondary" size="lg">
                    <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#06b6d4] animate-pulse" />
                    Launch Live Mission Control
                  </Button>
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap gap-8 border-t border-white/[0.08] pt-5">
                <div>
                  <strong className="block text-xl font-extrabold text-slate-50">
                    5 Agents
                  </strong>
                  <span className="text-xs text-slate-400">
                    Coordinated in Real Time
                  </span>
                </div>
                <div>
                  <strong className="block text-xl font-extrabold text-slate-50">
                    100% HITL
                  </strong>
                  <span className="text-xs text-slate-400">
                    Human Approval Governance
                  </span>
                </div>
                <div>
                  <strong className="block text-xl font-extrabold text-slate-50">
                    12.4x
                  </strong>
                  <span className="text-xs text-slate-400">
                    Faster Strategy Execution
                  </span>
                </div>
              </div>
            </div>

            <HeroPromptWidget />
          </div>
        </section>

        {/* How It Works 3-Step Flow */}
        <section id="how-it-works" className="py-16">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-cyan-400">
                Orchestration Lifecycle
              </span>
              <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-slate-50 sm:text-4xl">
                How NEXORA Executes Every Mission
              </h2>
              <p className="mt-3 text-base text-slate-400">
                From plain-English intent to governed, board-ready output in
                three deterministic stages.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <article className="surface-card p-7">
                <span className="mb-4 inline-block rounded-full border border-cyan-500/30 bg-cyan-500/12 px-2.5 py-1 font-mono text-xs font-bold text-cyan-400">
                  STEP 01
                </span>
                <h3 className="mb-2.5 text-lg font-bold text-slate-100">
                  1. Single Instruction
                </h3>
                <p className="text-sm leading-relaxed text-slate-400">
                  Enter one high-level business objective in Command Center. No
                  brittle flowcharts or manual prompt chaining required.
                </p>
              </article>

              <article className="surface-card p-7">
                <span className="mb-4 inline-block rounded-full border border-cyan-500/30 bg-cyan-500/12 px-2.5 py-1 font-mono text-xs font-bold text-cyan-400">
                  STEP 02
                </span>
                <h3 className="mb-2.5 text-lg font-bold text-slate-100">
                  2. Autonomous Multi-Agent Orchestration
                </h3>
                <p className="text-sm leading-relaxed text-slate-400">
                  Orchestrator dispatches tasks across Research, Data Analysis,
                  Executive Writing, and Scheduling agents with live telemetry.
                </p>
              </article>

              <article className="surface-card p-7">
                <span className="mb-4 inline-block rounded-full border border-cyan-500/30 bg-cyan-500/12 px-2.5 py-1 font-mono text-xs font-bold text-cyan-400">
                  STEP 03
                </span>
                <h3 className="mb-2.5 text-lg font-bold text-slate-100">
                  3. Human-Approved Deliverable
                </h3>
                <p className="text-sm leading-relaxed text-slate-400">
                  High-risk financial or external actions pause in the Approvals
                  Queue. Once approved, NEXORA compiles verified deliverables.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* 8 Core Capabilities Grid */}
        <section id="capabilities" className="py-16 pb-24">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-cyan-400">
                Platform Capabilities
              </span>
              <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-slate-50 sm:text-4xl">
                Built for Enterprise Autonomous Operations
              </h2>
              <p className="mt-3 text-base text-slate-400">
                Eight integrated pillars uniting multi-agent intelligence with
                deterministic human governance.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                return (
                  <article key={cap.title} className="surface-card p-6">
                    <div className="mb-4 grid h-10 w-10 place-items-center rounded-xl border border-indigo-500/30 bg-gradient-to-br from-indigo-500/20 to-cyan-500/15 text-indigo-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mb-2 text-base font-bold text-slate-100">
                      {cap.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-400">
                      {cap.desc}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
