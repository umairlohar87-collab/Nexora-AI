"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PublicNavbar } from "@/components/PublicNavbar";
import { useToast } from "@/components/ToastProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

function scorePassword(pw: string): number {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score;
}

const STRENGTH_LABELS = [
  "Enter at least 8 characters",
  "Weak — add uppercase & numbers",
  "Fair — add numbers or symbols",
  "Strong — nearly cyber-grade",
  "Cyber-Grade — verified strong password",
];

const STRENGTH_BAR_COLORS = [
  "bg-white/10",
  "bg-red-500",
  "bg-amber-500",
  "bg-cyan-400",
  "bg-emerald-500",
];

export default function SignupPage() {
  const router = useRouter();
  const { pushToast } = useToast();
  const [name, setName] = useState("");
  const [workspace, setWorkspace] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const strength = scorePassword(password);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (workspace.trim().length < 2) {
      setError("Please enter your role or workspace name.");
      return;
    }
    if (!email.includes("@")) {
      setError("Please enter a valid work email address.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    setError("");
    pushToast({
      title: "Workspace Provisioned",
      description: `Launching ${workspace.trim()} in Mission Control.`,
      type: "success",
    });
    router.push("/mission-control");
  };

  return (
    <div className="flex min-h-screen flex-col">
      <PublicNavbar />

      <div className="grid flex-1 grid-cols-1 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Left Visual Preview Pane */}
        <div className="flex flex-col justify-between gap-8 border-b lg:border-b-0 lg:border-r border-white/[0.08] bg-[#0D121F] p-8 sm:p-12">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-cyan-400">
              Live Autonomous Workforce
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-50">
              Command Multi-Agent Execution with Full Governance.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
              Provision your dedicated multi-agent workspace with deterministic
              DAG orchestration and Human-in-the-Loop approval controls.
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#06080F]/80 p-6 space-y-2.5">
            <div className="flex items-center justify-between pb-1">
              <span className="font-mono text-xs text-slate-400">
                PROVISIONING READY • 5 AGENTS
              </span>
              <Badge tone="emerald">Online</Badge>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-3">
              <div>
                <strong className="text-sm text-slate-100">
                  Deterministic DAG Execution
                </strong>
                <div className="text-xs text-slate-400">
                  Real-time SSE telemetry + printable deliverables
                </div>
              </div>
              <Badge tone="indigo">Included</Badge>
            </div>
          </div>

          <div className="rounded-xl border border-indigo-500/25 bg-indigo-500/[0.08] p-5">
            <blockquote className="text-sm text-slate-200">
              &ldquo;NEXORA compressed our 3-week quarterly GTM and budget
              planning cycle into 14 minutes — with complete auditability at
              every financial approval gate.&rdquo;
            </blockquote>
            <div className="mt-2.5 font-mono text-xs text-slate-400">
              Elena Rostova • VP Strategy, Vertex Cloud • 99.4% Mission Success
            </div>
          </div>
        </div>

        {/* Right Form Pane */}
        <div className="flex items-center justify-center p-6 sm:p-12">
          <Card className="w-full max-w-[440px] p-8">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-cyan-400">
              Workspace Provisioning
            </span>
            <h1 className="mt-2 text-2xl font-extrabold text-slate-50">
              Create Your AI Workforce
            </h1>
            <p className="mt-1 mb-6 text-sm text-slate-400">
              Provision your autonomous multi-agent command center.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="signup-name"
                  className="mb-1.5 block text-xs font-semibold text-slate-200"
                >
                  Full Name
                </label>
                <input
                  id="signup-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Mercer"
                  className="w-full rounded-lg border border-white/[0.08] bg-[#06080F]/80 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="signup-workspace"
                  className="mb-1.5 block text-xs font-semibold text-slate-200"
                >
                  Role / Workspace Name
                </label>
                <input
                  id="signup-workspace"
                  type="text"
                  value={workspace}
                  onChange={(e) => setWorkspace(e.target.value)}
                  placeholder="Head of Product • Meridian Labs"
                  className="w-full rounded-lg border border-white/[0.08] bg-[#06080F]/80 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="signup-email"
                  className="mb-1.5 block text-xs font-semibold text-slate-200"
                >
                  Work Email
                </label>
                <input
                  id="signup-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@meridian.ai"
                  className="w-full rounded-lg border border-white/[0.08] bg-[#06080F]/80 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="signup-password"
                  className="mb-1.5 block text-xs font-semibold text-slate-200"
                >
                  Password
                </label>
                <input
                  id="signup-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
                  className="w-full rounded-lg border border-white/[0.08] bg-[#06080F]/80 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                />
                <div className="mt-2">
                  <div className="grid grid-cols-4 gap-1.5 mb-1.5">
                    {[1, 2, 3, 4].map((step) => (
                      <div
                        key={step}
                        className={`h-1.5 rounded-full transition-colors ${
                          step <= strength
                            ? STRENGTH_BAR_COLORS[strength]
                            : "bg-white/10"
                        }`}
                      />
                    ))}
                  </div>
                  <div className="font-mono text-[11px] text-slate-400">
                    Password Strength: {STRENGTH_LABELS[strength]}
                  </div>
                </div>
              </div>

              {error ? <p className="text-xs text-red-400">{error}</p> : null}

              <Button type="submit" variant="primary" className="w-full">
                Provision Workspace &amp; Launch
              </Button>
            </form>

            <p className="mt-5 text-center text-sm text-slate-400">
              Already have a workspace?{" "}
              <Link
                href="/login"
                className="font-semibold text-cyan-400 hover:underline"
              >
                Sign in
              </Link>
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
