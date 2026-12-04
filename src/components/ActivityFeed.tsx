"use client";

import { useEffect, useRef, useState } from "react";
import { RefreshCw, Terminal, WifiOff } from "lucide-react";
import {
  getMockLogsForMission,
  getStreamUrl,
  isMocksEnabled,
} from "@/lib/api-client";
import type { AgentLog } from "@/lib/types";
import { Button } from "./ui/Button";

interface ActivityFeedProps {
  missionId: string;
}

const LEVEL_STYLES: Record<AgentLog["level"], string> = {
  info: "bg-cyan-400/10 text-cyan-300 border-cyan-400/30",
  warn: "bg-amber-400/10 text-amber-300 border-amber-400/30",
  error: "bg-red-500/10 text-red-400 border-red-500/30",
  success: "bg-emerald-400/10 text-emerald-300 border-emerald-400/30",
};

function formatTime(iso: string): string {
  try {
    return new Date(iso).toLocaleTimeString([], {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  } catch {
    return iso;
  }
}

export function ActivityFeed({ missionId }: ActivityFeedProps) {
  const [logs, setLogs] = useState<AgentLog[]>([]);
  const [disconnected, setDisconnected] = useState(false);
  const [retryToken, setRetryToken] = useState(0);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setLogs([]);
    setDisconnected(false);

    if (isMocksEnabled()) {
      const mockStream = getMockLogsForMission(missionId);
      let index = 0;

      if (mockStream.length > 0) {
        setLogs([mockStream[0]]);
        index = 1;
      }

      const timer = setInterval(() => {
        if (index >= mockStream.length) {
          clearInterval(timer);
          return;
        }
        const nextLog = mockStream[index];
        index += 1;
        setLogs((prev) => [...prev, nextLog]);
      }, 650);

      return () => clearInterval(timer);
    }

    const source = new EventSource(getStreamUrl(missionId));

    source.onopen = () => {
      setDisconnected(false);
    };

    source.onmessage = (event: MessageEvent<string>) => {
      try {
        const parsed = JSON.parse(event.data) as AgentLog;
        setLogs((prev) => [...prev, parsed]);
      } catch {
        // Ignore malformed heartbeat payloads
      }
    };

    source.onerror = () => {
      setDisconnected(true);
      source.close();
    };

    return () => {
      source.close();
    };
  }, [missionId, retryToken]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  return (
    <section
      aria-label="Real-Time Activity Terminal"
      className="flex h-72 flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-950"
    >
      {/* Terminal Header */}
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-cyan-400" />
          <span className="font-mono text-xs font-semibold text-slate-200">
            LIVE TELEMETRY STREAM
          </span>
          <span className="hidden font-mono text-[11px] text-slate-500 sm:inline">
            /api/stream/{missionId}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {disconnected ? (
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-red-400">
              <WifiOff className="h-3.5 w-3.5" />
              Disconnected
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Connected
            </span>
          )}
        </div>
      </div>

      {/* Log Stream Body */}
      <div className="flex-1 overflow-y-auto p-3.5 font-mono text-xs leading-relaxed">
        {logs.length === 0 && !disconnected ? (
          <p className="text-slate-500">
            Waiting for orchestrator events on mission {missionId}...
          </p>
        ) : null}

        <div className="space-y-1.5">
          {logs.map((log) => (
            <div
              key={log.id}
              className="flex flex-wrap items-start gap-2 rounded px-1.5 py-0.5 hover:bg-slate-900/60"
            >
              <span className="shrink-0 text-slate-500">
                [{formatTime(log.timestamp)}]
              </span>
              <span
                className={`shrink-0 rounded border px-1.5 py-0 text-[10px] font-semibold uppercase ${LEVEL_STYLES[log.level]}`}
              >
                {log.level}
              </span>
              <span className="shrink-0 font-semibold text-cyan-300">
                {log.agent}:
              </span>
              <span className="min-w-0 flex-1 break-words text-slate-200">
                {log.message}
              </span>
            </div>
          ))}
        </div>

        {disconnected ? (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-500/30 bg-red-500/5 px-3.5 py-2.5">
            <span className="text-xs text-red-300">
              Live stream disconnected
            </span>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setRetryToken((prev) => prev + 1)}
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Retry Stream
            </Button>
          </div>
        ) : null}

        <div ref={bottomRef} />
      </div>
    </section>
  );
}
