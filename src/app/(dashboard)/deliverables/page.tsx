"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";
import { DocumentViewer } from "@/components/DocumentViewer";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { getDeliverables } from "@/lib/api-client";
import type { DeliverableReport } from "@/lib/types";

const CATEGORIES = [
  "All",
  "Executive Reports",
  "Budget Spreadsheets",
  "Project Timelines",
] as const;

function inferCategory(report: DeliverableReport): string {
  if (/budget|cost/i.test(report.title)) return "Budget Spreadsheets";
  if (/timeline|roadmap|hackathon/i.test(report.title))
    return "Project Timelines";
  return "Executive Reports";
}

export default function DeliverablesPage() {
  const [reports, setReports] = useState<DeliverableReport[]>([]);
  const [filter, setFilter] = useState<string>("All");
  const [search, setSearch] = useState("");
  const [selectedInline, setSelectedInline] =
    useState<DeliverableReport | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    void getDeliverables()
      .then((data) => {
        if (active) setReports(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return reports.filter((r) => {
      const cat = inferCategory(r);
      const catMatch = filter === "All" || cat === filter;
      const textMatch =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.executiveSummary.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [reports, filter, search]);

  if (selectedInline) {
    return (
      <div className="space-y-4">
        <div data-print-hide="true" className="no-print">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSelectedInline(null)}
          >
            Back to Deliverables Vault
          </Button>
        </div>
        <DocumentViewer report={selectedInline} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-cyan-400">
          Verified Mission Outputs
        </span>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-50 sm:text-[1.65rem]">
          Deliverables &amp; Reports Vault
        </h1>
        <p className="text-sm text-slate-400">
          Inspect, print, or export Markdown deliverables synthesized by
          completed missions.
        </p>
      </div>

      {/* Filter Bar (matching prototype) */}
      <div className="flex flex-wrap items-center justify-between gap-3.5">
        <div className="inline-flex flex-wrap gap-1.5 rounded-xl border border-white/[0.08] bg-[#0D121F] p-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                filter === cat
                  ? "bg-indigo-500/25 text-slate-100"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter deliverables..."
          className="w-full sm:w-[290px] rounded-lg border border-white/[0.08] bg-[#06080F]/80 px-3.5 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
        />
      </div>

      {loading ? (
        <div className="flex min-h-[40vh] items-center justify-center">
          <Loader2 className="h-7 w-7 animate-spin text-cyan-400" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 p-12 text-center text-sm text-slate-400">
          No deliverables match your current filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((report) => {
            const category = inferCategory(report);
            return (
              <Card
                key={report.id}
                elevated
                className="flex flex-col gap-3 p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-cyan-400">
                    {category}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {report.id}
                  </span>
                </div>

                <h2 className="text-[1.08rem] font-bold text-slate-100">
                  {report.title}
                </h2>

                <p className="line-clamp-3 text-sm text-slate-400">
                  {report.executiveSummary}
                </p>

                <div className="mt-auto flex items-center justify-between gap-2 border-t border-white/[0.08] pt-3">
                  <button
                    type="button"
                    onClick={() => setSelectedInline(report)}
                    className="text-xs font-semibold text-cyan-400 hover:underline cursor-pointer"
                  >
                    Quick Preview →
                  </button>
                  <Link href={`/deliverables/${encodeURIComponent(report.id)}`}>
                    <Button size="sm" variant="secondary">
                      Open Report
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
