"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useToast } from "@/components/ToastProvider";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export default function SettingsPage() {
  const { pushToast } = useToast();
  const [threshold, setThreshold] = useState("$5,000");
  const [verbosity, setVerbosity] = useState("Verbose (Inter-Agent)");
  const [autoScroll, setAutoScroll] = useState(true);

  const handleSave = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    pushToast({
      title: "Preferences Saved",
      description: `HITL threshold set to ${threshold} (${verbosity}).`,
      type: "success",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-cyan-400">
          Workspace Configuration
        </span>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-50 sm:text-[1.65rem]">
          System &amp; Governance Settings
        </h1>
        <p className="text-sm text-slate-400">
          Manage autonomy thresholds, terminal telemetry preferences, and
          workspace state.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Card className="p-6">
          <form onSubmit={handleSave} className="space-y-4">
            <h2 className="text-lg font-bold text-slate-100">
              Governance &amp; Telemetry
            </h2>

            <div>
              <label
                htmlFor="setting-threshold"
                className="mb-1.5 block text-xs font-semibold text-slate-200"
              >
                Auto-Pause Financial Threshold
              </label>
              <select
                id="setting-threshold"
                value={threshold}
                onChange={(e) => setThreshold(e.target.value)}
                className="w-full rounded-lg border border-white/[0.08] bg-[#06080F]/80 px-3.5 py-2.5 text-sm text-slate-100 focus:border-indigo-500 focus:outline-none"
              >
                <option value="$1,000">$1,000 USD (Strict)</option>
                <option value="$5,000">$5,000 USD (Recommended)</option>
                <option value="$25,000">$25,000 USD (High Autonomy)</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="setting-verbosity"
                className="mb-1.5 block text-xs font-semibold text-slate-200"
              >
                Terminal Logging Verbosity
              </label>
              <select
                id="setting-verbosity"
                value={verbosity}
                onChange={(e) => setVerbosity(e.target.value)}
                className="w-full rounded-lg border border-white/[0.08] bg-[#06080F]/80 px-3.5 py-2.5 text-sm text-slate-100 focus:border-indigo-500 focus:outline-none"
              >
                <option value="Verbose (Inter-Agent)">
                  Verbose (Inter-Agent Messages)
                </option>
                <option value="Milestones Only">
                  Milestones &amp; Gates Only
                </option>
              </select>
            </div>

            <label className="flex items-center gap-2.5 text-sm text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={autoScroll}
                onChange={(e) => setAutoScroll(e.target.checked)}
                className="h-4 w-4 accent-indigo-500"
              />
              <span>Auto-scroll Activity Terminal</span>
            </label>

            <Button type="submit" variant="primary">
              Save Preferences
            </Button>
          </form>
        </Card>

        <Card className="p-6 flex flex-col justify-between gap-5">
          <div>
            <h2 className="text-lg font-bold text-slate-100">
              Runtime &amp; Session
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Frontend communicates via{" "}
              <code className="font-mono text-cyan-300">/api/*</code> contracts
              and switches seamlessly between live SSE orchestration and{" "}
              <code className="font-mono text-cyan-300">
                NEXT_PUBLIC_USE_MOCKS=true
              </code>{" "}
              demo mode.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <Button
              variant="danger-outline"
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.sessionStorage.clear();
                }
                pushToast({
                  title: "Session Cache Cleared",
                  description: "Mock session storage reset to defaults.",
                  type: "info",
                });
              }}
            >
              Reset Local Demo Cache
            </Button>
            <Link href="/login">
              <Button variant="ghost" className="w-full">
                Sign Out of Workspace
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
