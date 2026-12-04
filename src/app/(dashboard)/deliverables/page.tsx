"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, FileText, Loader2 } from "lucide-react";
import { DocumentViewer } from "@/components/DocumentViewer";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { getDeliverables } from "@/lib/api-client";
import type { DeliverableReport } from "@/lib/types";

export default function DeliverablesPage() {
  const [reports, setReports] = useState<DeliverableReport[]>([]);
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

  if (selectedInline) {
    return (
      <div className="space-y-4">
        <div data-print-hide="true" className="no-print">
          <Button
            variant="secondary"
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
      <div className="border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2 text-emerald-400">
          <FileText className="h-4 w-4" />
          <span className="font-mono text-xs uppercase tracking-wider">
            Compiled Reports
          </span>
        </div>
        <h1 className="mt-1.5 text-2xl font-bold text-slate-100">
          Deliverables Vault
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Executive-ready reports compiled by completed autonomous missions.
          Open any report to print or export as PDF.
        </p>
      </div>

      {loading ? (
        <div className="flex min-h-[40vh] items-center justify-center">
          <Loader2 className="h-7 w-7 animate-spin text-cyan-400" />
        </div>
      ) : reports.length === 0 ? (
        <Card className="p-10 text-center">
          <FileText className="mx-auto h-10 w-10 text-slate-500" />
          <h2 className="mt-3 text-lg font-semibold text-slate-100">
            No Completed Deliverables Yet
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Launch a mission in Mission Control to generate a compiled executive
            deliverable.
          </p>
          <div className="mt-5">
            <Link href="/mission-control">
              <Button size="sm">Launch Mission</Button>
            </Link>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reports.map((report) => {
            const totalBudget = report.budget.reduce(
              (sum, row) => sum + row.allocation,
              0
            );
            return (
              <Card
                key={report.id}
                elevated
                className="flex flex-col justify-between p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone="emerald">COMPLETED</Badge>
                    <span className="font-mono text-[11px] text-slate-500">
                      {report.missionId}
                    </span>
                  </div>

                  <h2 className="mt-3 text-base font-semibold text-slate-100">
                    {report.title}
                  </h2>

                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-400">
                    {report.executiveSummary}
                  </p>
                </div>

                <div className="mt-5 space-y-3 border-t border-slate-800 pt-4">
                  <div className="flex items-center justify-between font-mono text-xs text-slate-400">
                    <span>Budget: ${totalBudget.toLocaleString()}</span>
                    <span>{report.timeline.length} Phases</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      href={`/deliverables/${encodeURIComponent(report.id)}`}
                      className="flex-1"
                    >
                      <Button size="sm" className="w-full">
                        Open Report
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                    </Link>
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => setSelectedInline(report)}
                    >
                      Quick View
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
