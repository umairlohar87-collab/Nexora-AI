"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AlertTriangle, ArrowLeft, Loader2 } from "lucide-react";
import { DocumentViewer } from "@/components/DocumentViewer";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { getDeliverableById } from "@/lib/api-client";
import type { DeliverableReport } from "@/lib/types";

export default function DeliverableDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id ?? "";

  const [report, setReport] = useState<DeliverableReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let active = true;
    setLoading(true);
    setError(null);

    void getDeliverableById(id)
      .then((data) => {
        if (active) setReport(data);
      })
      .catch((err) => {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Deliverable not found."
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-7 w-7 animate-spin text-cyan-400" />
      </div>
    );
  }

  if (error || !report) {
    return (
      <Card className="mx-auto mt-10 max-w-lg border-red-500/40 p-6 text-center">
        <AlertTriangle className="mx-auto h-8 w-8 text-red-400" />
        <h1 className="mt-3 text-lg font-semibold text-slate-100">
          Deliverable Not Found
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          {error ?? "Could not find this mission deliverable."}
        </p>
        <div className="mt-5">
          <Link href="/deliverables">
            <Button variant="secondary" size="sm">
              <ArrowLeft className="h-4 w-4" />
              Back to Vault
            </Button>
          </Link>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div data-print-hide="true" className="no-print">
        <Link href="/deliverables">
          <Button variant="secondary" size="sm">
            <ArrowLeft className="h-4 w-4" />
            Back to Vault
          </Button>
        </Link>
      </div>
      <DocumentViewer report={report} />
    </div>
  );
}
