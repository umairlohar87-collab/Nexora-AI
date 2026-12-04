"use client";

import { useEffect, useState } from "react";
import {
  CalendarClock,
  FilePenLine,
  LineChart,
  Search,
  Users,
} from "lucide-react";
import { Badge, type BadgeTone } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { getAgentStatuses } from "@/lib/api-client";
import { MOCK_AGENTS } from "@/lib/mock-data";
import type { AgentRole, AgentStatusInfo, TaskStatus } from "@/lib/types";

const ROLE_ICONS: Record<AgentRole, typeof Search> = {
  researcher: Search,
  analyst: LineChart,
  writer: FilePenLine,
  scheduler: CalendarClock,
};

const STATUS_TONE: Record<TaskStatus, BadgeTone> = {
  STANDBY: "neutral",
  EXECUTING: "cyan",
  AWAITING_APPROVAL: "amber",
  COMPLETED: "emerald",
  FAILED: "red",
};

export default function AgentsPage() {
  const [agents, setAgents] = useState<AgentStatusInfo[]>(MOCK_AGENTS);

  useEffect(() => {
    let active = true;
    void getAgentStatuses().then((data) => {
      if (active && data.length > 0) {
        setAgents(data);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2 text-cyan-400">
          <Users className="h-4 w-4" />
          <span className="font-mono text-xs uppercase tracking-wider">
            Autonomous Roster
          </span>
        </div>
        <h1 className="mt-1.5 text-2xl font-bold text-slate-100">
          Agent Workforce
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Four specialized autonomous agents coordinated by the NEXORA DAG
          orchestrator.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {agents.map((agent) => {
          const Icon = ROLE_ICONS[agent.role];
          return (
            <Card key={agent.role} elevated className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-semibold text-slate-100">
                      {agent.name}
                    </h2>
                    <p className="text-xs font-medium text-cyan-300">
                      {agent.specialty}
                    </p>
                  </div>
                </div>

                <Badge tone={STATUS_TONE[agent.status]}>{agent.status}</Badge>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {agent.description}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 pt-4 font-mono text-xs text-slate-400">
                <span>Role: {agent.role}</span>
                <span>Completed Tasks: {agent.completedTasks}</span>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
