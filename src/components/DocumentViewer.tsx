"use client";

import { Calendar, DollarSign, Download, FileText, Printer } from "lucide-react";
import type { DeliverableReport } from "@/lib/types";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";

interface DocumentViewerProps {
  report: DeliverableReport;
}

function buildMarkdown(report: DeliverableReport): string {
  const budgetRows = report.budget
    .map(
      (b) =>
        `| ${b.category} | ${b.owner} | ${b.cadence} | $${b.allocation.toLocaleString()} | ${b.notes} |`
    )
    .join("\n");

  const timelineRows = report.timeline
    .map(
      (t) =>
        `| ${t.phase} | ${t.window} | ${t.milestone} | ${t.leadAgent} | ${t.deliverable} |`
    )
    .join("\n");

  return `# ${report.title}
**Mission:** ${report.missionId} | **Generated:** ${report.generatedAt}

## Executive Summary
${report.executiveSummary}

## Strategic Recommendations
${report.strategicRecommendations.map((r) => `- ${r}`).join("\n")}

## Budget Table
| Category | Owner | Cadence | Allocation | Notes |
| --- | --- | --- | --- | --- |
${budgetRows}

## Timeline Roadmap
| Phase | Window | Milestone | Lead Agent | Deliverable |
| --- | --- | --- | --- | --- |
${timelineRows}
`;
}

export function DocumentViewer({ report }: DocumentViewerProps) {
  const totalBudget = report.budget.reduce(
    (sum, item) => sum + item.allocation,
    0
  );

  const handleExportMarkdown = () => {
    const md = buildMarkdown(report);
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${report.id.toLowerCase()}-report.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      {/* Top Action Bar */}
      <div
        data-print-hide="true"
        className="no-print flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#0D121F] px-5 py-3.5"
      >
        <div className="flex items-center gap-2.5">
          <FileText className="h-4 w-4 text-cyan-400" />
          <span className="font-mono text-xs text-slate-300">
            Deliverable • {report.missionId}
          </span>
          <Badge tone="emerald">Verified Deliverable</Badge>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleExportMarkdown}
          >
            <Download className="h-4 w-4" />
            Export Markdown
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => window.print()}
          >
            <Printer className="h-4 w-4" />
            Print / Save as PDF
          </Button>
        </div>
      </div>

      {/* Report Document Body */}
      <Card className="print-document p-6 sm:p-10">
        <header className="border-b border-white/[0.08] pb-6">
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            NEXORA AI • Executive Deliverable Brief
          </p>
          <h1 className="mt-2 text-2xl font-bold text-slate-100 sm:text-3xl">
            {report.title}
          </h1>
          <p className="mt-2 text-xs text-slate-400">
            Mission ID: <span className="font-mono">{report.missionId}</span> •
            Generated{" "}
            {new Date(report.generatedAt).toLocaleDateString(undefined, {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </p>
        </header>

        {/* Executive Summary */}
        <section className="mt-7">
          <h2 className="text-base font-semibold uppercase tracking-wider text-indigo-300">
            Executive Summary
          </h2>
          <p className="mt-2.5 text-sm leading-7 text-slate-200">
            {report.executiveSummary}
          </p>
        </section>

        {/* Strategic Recommendations */}
        <section className="mt-8">
          <h2 className="text-base font-semibold uppercase tracking-wider text-indigo-300">
            Strategic Recommendations
          </h2>
          <ul className="mt-3 space-y-2.5">
            {report.strategicRecommendations.map((rec, index) => (
              <li
                key={`${index}-${rec.slice(0, 20)}`}
                className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-[#06080F]/75 px-4 py-3 text-sm text-slate-200"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 font-mono text-xs font-semibold text-indigo-300">
                  {index + 1}
                </span>
                <span className="leading-relaxed">{rec}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Budget Table */}
        <section className="mt-8">
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base font-semibold uppercase tracking-wider text-indigo-300">
              <DollarSign className="h-4 w-4" />
              Budget Table
            </h2>
            <span className="font-mono text-sm font-semibold text-emerald-400">
              Total: ${totalBudget.toLocaleString()}
            </span>
          </div>

          <div className="mt-3 overflow-x-auto rounded-xl border border-white/[0.08]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/[0.08] bg-indigo-500/12 font-mono text-xs uppercase tracking-wider text-indigo-200">
                  <th className="px-4 py-3 font-semibold">Category</th>
                  <th className="px-4 py-3 font-semibold">Owner</th>
                  <th className="px-4 py-3 font-semibold">Cadence</th>
                  <th className="px-4 py-3 font-semibold text-right">
                    Allocation
                  </th>
                  <th className="px-4 py-3 font-semibold">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.08]">
                {report.budget.map((row) => (
                  <tr
                    key={row.category}
                    className="hover:bg-white/[0.03] transition-colors"
                  >
                    <td className="px-4 py-3 font-medium text-slate-100">
                      {row.category}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs capitalize text-cyan-300">
                      {row.owner}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-300">
                      {row.cadence}
                    </td>
                    <td className="px-4 py-3 text-right font-mono font-semibold text-emerald-300">
                      ${row.allocation.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-400">
                      {row.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Timeline Roadmap */}
        <section className="mt-8">
          <h2 className="flex items-center gap-2 text-base font-semibold uppercase tracking-wider text-indigo-300">
            <Calendar className="h-4 w-4" />
            Timeline Roadmap
          </h2>

          <div className="mt-3 overflow-x-auto rounded-xl border border-white/[0.08]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/[0.08] bg-indigo-500/12 font-mono text-xs uppercase tracking-wider text-indigo-200">
                  <th className="px-4 py-3 font-semibold">Phase</th>
                  <th className="px-4 py-3 font-semibold">Window</th>
                  <th className="px-4 py-3 font-semibold">Milestone</th>
                  <th className="px-4 py-3 font-semibold">Lead Agent</th>
                  <th className="px-4 py-3 font-semibold">Deliverable</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.08]">
                {report.timeline.map((item) => (
                  <tr
                    key={`${item.phase}-${item.milestone}`}
                    className="hover:bg-white/[0.03] transition-colors"
                  >
                    <td className="px-4 py-3 font-semibold text-slate-100">
                      {item.phase}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-300">
                      {item.window}
                    </td>
                    <td className="px-4 py-3 text-slate-200">
                      {item.milestone}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs capitalize text-cyan-300">
                      {item.leadAgent}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-400">
                      {item.deliverable}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </Card>
    </div>
  );
}
