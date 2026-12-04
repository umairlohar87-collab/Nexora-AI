"use client";

import { useEffect, useRef, useState } from "react";
import { RefreshCw, WifiOff } from "lucide-react";
import {
  getMockLogsForMission,
  getStreamUrl,
  isMocksEnabled,
} from "@/lib/api-client";
import type { AgentLog } from "@/lib/types";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";

interface ActivityFeedProps {
  missionId: string;
}

const LEVEL_COLOR: Record<AgentLog["level"], string> = {
  info: "text-indigo-400",
  warn: "text-amber-400",
  error: "text-red-400",
  success: "text-emerald-400",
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
        // Ignore non-JSON keepalive frames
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
    <Card className="flex h-full flex-col p-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-cyan-400">
            Telemetry Stream
          </span>
          <h2 className="text-base font-bold text-slate-100">
            Real-Time Agent Activity Terminal
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {disconnected ? (
            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-red-400">
              <WifiOff className="h-3.5 w-3.5" />
              Offline
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live
            </span>
          )}
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setLogs([])}
          >
            Clear
          </Button>
        </div>
      </div>

      <div
        aria-live="polite"
        className="flex-1 min-h-[390px] max-h-[440px] overflow-y-auto rounded-xl border border-white/[0.08] bg-[#04060B] p-3.5 font-mono text-xs leading-relaxed space-y-2"
      >
        {logs.length === 0 && !disconnected ? (
          <p className="text-slate-500">
            Waiting for orchestrator events on mission {missionId}...
          </p>
        ) : null}

        {logs.map((log) => (
          <div key={log.id} className="flex items-start gap-2 break-words">
            <span className="shrink-0 text-slate-500">
              [{formatTime(log.timestamp)}]
            </span>
            <span className={`shrink-0 font-semibold ${LEVEL_COLOR[log.level]}`}>
              [{log.agent}]:
            </span>
            <span className="text-slate-200">{log.message}</span>
          </div>
        ))}

        {disconnected ? (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-red-500/35 bg-red-500/10 p-3">
            <span className="text-xs text-red-300">
              Live stream disconnected
            </span>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setRetryToken((prev) => prev + 1)}
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Retry
            </Button>
          </div>
        ) : null}

        <div ref={bottomRef} />
      </div>
    </Card>
  );
}
