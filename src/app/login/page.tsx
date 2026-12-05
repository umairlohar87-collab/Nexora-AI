"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PublicNavbar } from "@/components/PublicNavbar";
import { useToast } from "@/components/ToastProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export default function LoginPage() {
  const router = useRouter();
  const { pushToast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.includes("@")) {
      setError("Please enter a valid work email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setError("");
    pushToast({
      title: "Signed In",
      description: "Welcome back to NEXORA Mission Control.",
      type: "success",
    });
    router.push("/mission-control");
  };

  return (
    <div className="flex min-h-screen flex-col">
      <PublicNavbar />

      <div className="view-enter grid flex-1 grid-cols-1 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Left Visual Preview Pane */}
        <div className="flex flex-col justify-between gap-8 border-b lg:border-b-0 lg:border-r border-[#829CBC]/20 bg-[#1F487E]/55 p-8 sm:p-12">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#829CBC]">
              Live Autonomous Workforce
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-50">
              Command Multi-Agent Execution with Full Governance.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#B6CBE0]">
              Watch Orchestrator, Research, Analyst, Writer, and Scheduler
              agents collaborate in real time while critical approvals wait for
              your sign-off.
            </p>
          </div>

          <div className="rounded-2xl border border-[#829CBC]/25 bg-[#15274A]/90 p-6 space-y-2.5">
            <div className="flex items-center justify-between pb-1">
              <span className="font-mono text-xs text-[#B6CBE0]">
                LIVE TELEMETRY STREAM • CLUSTER 01
              </span>
              <Badge tone="cyan">Active</Badge>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-[#829CBC]/20 bg-[#1F487E]/45 px-3.5 py-3">
              <div>
                <strong className="text-sm text-slate-50">
                  Orchestrator Agent
                </strong>
                <div className="text-xs text-[#B6CBE0]">
                  Delegating Q3 Enterprise Expansion
                </div>
              </div>
              <Badge tone="emerald">Synced</Badge>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-[#829CBC]/20 bg-[#1F487E]/45 px-3.5 py-3">
              <div>
                <strong className="text-sm text-slate-50">
                  Atlas Deep Researcher
                </strong>
                <div className="text-xs text-[#B6CBE0]">
                  Scanning 14 competitor pricing matrices
                </div>
              </div>
              <Badge tone="cyan">Executing</Badge>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-[#829CBC]/20 bg-[#1F487E]/45 px-3.5 py-3">
              <div>
                <strong className="text-sm text-slate-50">
                  Quantis Financial Analyst
                </strong>
                <div className="text-xs text-[#B6CBE0]">
                  Awaiting HITL sign-off on $25,000 budget
                </div>
              </div>
              <Badge tone="amber">HITL Gate</Badge>
            </div>
          </div>

          <div className="rounded-xl border border-[#6290C8]/35 bg-[#376996]/30 p-5">
            <blockquote className="text-sm text-slate-100">
              &ldquo;NEXORA compressed our 3-week quarterly GTM and budget
              planning cycle into 14 minutes — with complete auditability at
              every financial approval gate.&rdquo;
            </blockquote>
            <div className="mt-2.5 font-mono text-xs text-[#B6CBE0]">
              Elena Rostova • VP Strategy, Vertex Cloud • 99.4% Mission Success
            </div>
          </div>
        </div>

        {/* Right Form Pane */}
        <div className="flex items-center justify-center p-6 sm:p-12">
          <Card className="w-full max-w-[440px] p-8">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#829CBC]">
              Operator Sign In
            </span>
            <h1 className="mt-2 text-2xl font-extrabold text-slate-50">
              Welcome back to NEXORA
            </h1>
            <p className="mt-1 mb-6 text-sm text-[#B6CBE0]">
              Sign in to resume missions and review pending approvals.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="login-email"
                  className="mb-1.5 block text-xs font-semibold text-slate-100"
                >
                  Work Email
                </label>
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="commander@nexora.ai"
                  className="w-full rounded-lg border border-[#829CBC]/25 bg-[#15274A] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-[#829CBC] focus:border-[#6290C8] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="mb-1.5 block text-xs font-semibold text-slate-100"
                >
                  Password
                </label>
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-lg border border-[#829CBC]/25 bg-[#15274A] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-[#829CBC] focus:border-[#6290C8] focus:outline-none"
                />
              </div>

              {error ? <p className="text-xs text-red-300">{error}</p> : null}

              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 text-[#B6CBE0] cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="accent-[#6290C8]"
                  />
                  <span>Remember me</span>
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setEmail("commander@nexora.ai");
                    setPassword("NexoraDemo2026!");
                    setError("");
                  }}
                  className="font-semibold text-[#829CBC] hover:text-white hover:underline cursor-pointer"
                >
                  Fill demo credentials
                </button>
              </div>

              <Button type="submit" variant="primary" className="w-full">
                Sign In to Mission Control
              </Button>
            </form>

            <div className="my-5 flex items-center gap-3 text-xs text-[#829CBC]">
              <span className="h-px flex-1 bg-[#829CBC]/25" />
              <span>OR INSTANT ACCESS</span>
              <span className="h-px flex-1 bg-[#829CBC]/25" />
            </div>

            <Button
              variant="secondary"
              className="w-full"
              onClick={() => {
                pushToast({
                  title: "Demo Commander Authenticated",
                  description: "Entering NEXORA Mission Control.",
                  type: "success",
                });
                router.push("/mission-control");
              }}
            >
              <span className="h-2 w-2 rounded-full bg-[#6290C8] animate-pulse" />
              Demo One-Click Login
            </Button>

            <p className="mt-5 text-center text-sm text-[#B6CBE0]">
              New to NEXORA AI?{" "}
              <Link
                href="/signup"
                className="font-semibold text-[#829CBC] hover:text-white hover:underline"
              >
                Create an account
              </Link>
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
