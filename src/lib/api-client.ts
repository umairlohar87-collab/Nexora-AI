import {
  MOCK_AGENTS,
  MOCK_APPROVALS,
  MOCK_DELIVERABLES,
  MOCK_LOGS,
  loadStoredMockMissions,
  saveStoredMockMission,
} from "./mock-data";
import type {
  AgentLog,
  AgentStatusInfo,
  ApprovalGate,
  DeliverableReport,
  Mission,
} from "./types";

export class ApiError extends Error {
  public readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export function isMocksEnabled(): boolean {
  return process.env.NEXT_PUBLIC_USE_MOCKS === "true";
}

export function getApiBaseUrl(): string {
  const base = process.env.NEXT_PUBLIC_API_BASE_URL?.trim() ?? "";
  return base.endsWith("/") ? base.slice(0, -1) : base;
}

export function getStreamUrl(missionId: string): string {
  return `${getApiBaseUrl()}/api/stream/${encodeURIComponent(missionId)}`;
}

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const url = `${getApiBaseUrl()}${path}`;
  const response = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });

  if (!response.ok) {
    let errorMessage = `Request failed with status ${response.status}`;
    try {
      const data = (await response.json()) as { error?: string; message?: string };
      if (data.error || data.message) {
        errorMessage = data.error ?? data.message ?? errorMessage;
      }
    } catch {
      // Keep status message when response body is not JSON
    }
    throw new ApiError(errorMessage, response.status);
  }

  return (await response.json()) as T;
}

let mockApprovalsState: ApprovalGate[] = [...MOCK_APPROVALS];

export async function createMission(instruction: string): Promise<{ id: string }> {
  if (isMocksEnabled()) {
    await new Promise((resolve) => setTimeout(resolve, 350));
    const id = `msn-${Date.now().toString(36)}`;
    const newMission: Mission = {
      id,
      instruction,
      status: "AWAITING_APPROVAL",
      createdAt: new Date().toISOString(),
      tasks: [
        {
          id: `${id}-t1`,
          missionId: id,
          assignedAgent: "researcher",
          objective: `Gather market benchmarks and domain signals for: "${instruction.slice(0, 80)}${instruction.length > 80 ? "..." : ""}"`,
          dependsOn: [],
          status: "COMPLETED",
          requiresApproval: false,
          input: { instruction },
          output: { sourcesCollected: 14, confidenceScore: 0.92 },
        },
        {
          id: `${id}-t2`,
          missionId: id,
          assignedAgent: "analyst",
          objective: "Model budget allocation, ROI sensitivity, and risk guardrails.",
          dependsOn: [`${id}-t1`],
          status: "AWAITING_APPROVAL",
          requiresApproval: true,
          input: { budgetCap: 15000 },
          output: { proposedBudget: 15000, projectedRoi: "3.1x" },
        },
        {
          id: `${id}-t3`,
          missionId: id,
          assignedAgent: "writer",
          objective: "Synthesize executive summary, recommendations, and stakeholder brief.",
          dependsOn: [`${id}-t1`],
          status: "EXECUTING",
          requiresApproval: false,
          input: { format: "Executive Report" },
        },
        {
          id: `${id}-t4`,
          missionId: id,
          assignedAgent: "scheduler",
          objective: "Compile phased milestone roadmap and execution checkpoints.",
          dependsOn: [`${id}-t2`, `${id}-t3`],
          status: "STANDBY",
          requiresApproval: false,
        },
      ],
    };
    saveStoredMockMission(newMission);
    mockApprovalsState = [
      {
        id: `gate-${id}`,
        missionId: id,
        taskId: `${id}-t2`,
        proposedBudget: 15000,
        proposedAction: `Authorize $15,000 operational execution plan for "${instruction.slice(0, 72)}${instruction.length > 72 ? "..." : ""}"`,
        status: "PENDING",
        missionInstruction: instruction,
      },
      ...mockApprovalsState,
    ];
    return { id };
  }

  return requestJson<{ id: string }>("/api/missions", {
    method: "POST",
    body: JSON.stringify({ instruction }),
  });
}

export async function getMission(id: string): Promise<Mission> {
  if (isMocksEnabled()) {
    await new Promise((resolve) => setTimeout(resolve, 180));
    const missions = loadStoredMockMissions();
    const found = missions[id];
    if (!found) {
      throw new ApiError(`Mission "${id}" not found`, 404);
    }
    return found;
  }

  return requestJson<Mission>(`/api/missions/${encodeURIComponent(id)}`, {
    cache: "no-store",
  });
}

export async function getPendingApprovals(): Promise<ApprovalGate[]> {
  if (isMocksEnabled()) {
    await new Promise((resolve) => setTimeout(resolve, 180));
    return mockApprovalsState.filter((gate) => gate.status === "PENDING");
  }

  return requestJson<ApprovalGate[]>("/api/approvals", {
    cache: "no-store",
  });
}

export interface SubmitApprovalInput {
  gateId: string;
  decision: "approved" | "rejected";
  editedBudget?: number;
}

export async function submitApproval(
  payload: SubmitApprovalInput
): Promise<{ success: boolean; gate?: ApprovalGate }> {
  if (isMocksEnabled()) {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const gateIndex = mockApprovalsState.findIndex(
      (g) => g.id === payload.gateId || g.missionId === payload.gateId
    );

    const resolvedStatus = payload.decision === "approved" ? "APPROVED" : "REJECTED";
    let updatedGate: ApprovalGate | undefined;

    if (gateIndex >= 0) {
      updatedGate = {
        ...mockApprovalsState[gateIndex],
        proposedBudget: payload.editedBudget ?? mockApprovalsState[gateIndex].proposedBudget,
        status: resolvedStatus,
      };
      mockApprovalsState[gateIndex] = updatedGate;

      const missions = loadStoredMockMissions();
      const mission = missions[updatedGate.missionId];
      if (mission) {
        const nextMission: Mission = {
          ...mission,
          status: payload.decision === "approved" ? "COMPLETED" : "FAILED",
          tasks: mission.tasks.map((task) => {
            if (task.id === updatedGate?.taskId) {
              return {
                ...task,
                status: payload.decision === "approved" ? "COMPLETED" : "FAILED",
                output: {
                  ...(task.output ?? {}),
                  approvedBudget: updatedGate.proposedBudget,
                  decision: resolvedStatus,
                },
              };
            }
            if (payload.decision === "approved" && task.status !== "FAILED") {
              return { ...task, status: "COMPLETED" };
            }
            return task;
          }),
        };
        saveStoredMockMission(nextMission);
      }
    }

    return { success: true, gate: updatedGate };
  }

  return requestJson<{ success: boolean; gate?: ApprovalGate }>("/api/approvals", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function getAgentStatuses(): Promise<AgentStatusInfo[]> {
  if (isMocksEnabled()) {
    return MOCK_AGENTS;
  }

  try {
    return await requestJson<AgentStatusInfo[]>("/api/agents/status", {
      cache: "no-store",
    });
  } catch {
    // Spec notes: fetch from /api/agents/status if available, else static fallback
    return MOCK_AGENTS;
  }
}

export async function getDeliverables(): Promise<DeliverableReport[]> {
  if (isMocksEnabled()) {
    await new Promise((resolve) => setTimeout(resolve, 180));
    const missions = Object.values(loadStoredMockMissions()).filter(
      (m) => m.status === "COMPLETED"
    );
    const reports: DeliverableReport[] = missions.map((mission) => {
      if (MOCK_DELIVERABLES[mission.id]) {
        return MOCK_DELIVERABLES[mission.id];
      }
      return buildReportFromMission(mission);
    });
    return reports;
  }

  const response = await requestJson<DeliverableReport[] | { deliverables: DeliverableReport[] }>(
    "/api/deliverables",
    { cache: "no-store" }
  ).catch(() => []);

  return Array.isArray(response) ? response : response.deliverables;
}

export async function getDeliverableById(id: string): Promise<DeliverableReport> {
  if (isMocksEnabled()) {
    await new Promise((resolve) => setTimeout(resolve, 180));
    if (MOCK_DELIVERABLES[id]) {
      return MOCK_DELIVERABLES[id];
    }
    const missions = loadStoredMockMissions();
    const mission = missions[id];
    if (mission) {
      return buildReportFromMission(mission);
    }
    throw new ApiError(`Deliverable "${id}" not found`, 404);
  }

  const mission = await getMission(id);
  return buildReportFromMission(mission);
}

export function getMockLogsForMission(missionId: string): AgentLog[] {
  return (
    MOCK_LOGS[missionId] ?? [
      {
        id: `log-init-${missionId}`,
        missionId,
        agent: "orchestrator",
        message: `Connected to live execution stream for mission ${missionId}.`,
        level: "info",
        timestamp: new Date().toISOString(),
      },
      {
        id: `log-res-${missionId}`,
        missionId,
        agent: "researcher",
        message: "Synthesized primary research context and populated downstream task inputs.",
        level: "success",
        timestamp: new Date().toISOString(),
      },
      {
        id: `log-ana-${missionId}`,
        missionId,
        agent: "analyst",
        message: "Financial guardrail check triggered — awaiting operator sign-off.",
        level: "warn",
        timestamp: new Date().toISOString(),
      },
    ]
  );
}

function buildReportFromMission(mission: Mission): DeliverableReport {
  return {
    id: mission.id,
    missionId: mission.id,
    title: `Mission Report: ${mission.instruction.slice(0, 64)}${mission.instruction.length > 64 ? "..." : ""}`,
    instruction: mission.instruction,
    generatedAt: mission.createdAt,
    executiveSummary: `NEXORA AI orchestrated ${mission.tasks.length} specialized agents to execute "${mission.instruction}". All research, financial modeling, narrative synthesis, and scheduling dependencies have been verified and compiled into an actionable operating plan.`,
    strategicRecommendations: mission.tasks.map(
      (task) => `[${task.assignedAgent.toUpperCase()}] ${task.objective}`
    ),
    budget: [
      {
        category: "Research & Intelligence Gathering",
        owner: "researcher",
        allocation: 3500,
        cadence: "Phase 1",
        notes: "Primary signal validation and market discovery.",
      },
      {
        category: "Core Execution & Acquisition",
        owner: "analyst",
        allocation: 9500,
        cadence: "Phase 2–3",
        notes: "Approved capital deployment under HITL guardrails.",
      },
      {
        category: "Content, Enablement & Scheduling",
        owner: "writer",
        allocation: 2000,
        cadence: "Phase 3–4",
        notes: "Stakeholder assets and rollout checkpoints.",
      },
    ],
    timeline: mission.tasks.map((task, idx) => ({
      phase: `Phase ${idx + 1}`,
      window: `Week ${idx + 1}`,
      milestone: task.objective,
      leadAgent: task.assignedAgent,
      deliverable: `Task ${task.id} (${task.status})`,
    })),
  };
}
