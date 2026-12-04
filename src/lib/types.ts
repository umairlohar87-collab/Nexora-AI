export type AgentRole = "researcher" | "analyst" | "writer" | "scheduler";
export type TaskStatus =
  | "STANDBY"
  | "EXECUTING"
  | "AWAITING_APPROVAL"
  | "COMPLETED"
  | "FAILED";
export type MissionStatus =
  | "PENDING"
  | "RUNNING"
  | "AWAITING_APPROVAL"
  | "COMPLETED"
  | "FAILED";

export interface TaskNode {
  id: string;
  missionId: string;
  assignedAgent: AgentRole;
  objective: string;
  dependsOn: string[];
  status: TaskStatus;
  requiresApproval: boolean;
  input?: Record<string, unknown>;
  output?: Record<string, unknown>;
}

export interface Mission {
  id: string;
  instruction: string;
  status: MissionStatus;
  createdAt: string;
  tasks: TaskNode[];
}

export interface AgentLog {
  id: string;
  missionId: string;
  taskId?: string;
  agent: AgentRole | "orchestrator" | "system";
  message: string;
  level: "info" | "warn" | "error" | "success";
  timestamp: string;
}

export interface ApprovalGate {
  id: string;
  missionId: string;
  taskId: string;
  proposedBudget: number;
  proposedAction: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  missionInstruction?: string;
}

export interface BudgetRow {
  category: string;
  owner: AgentRole | "Operations";
  allocation: number;
  cadence: string;
  notes: string;
}

export interface TimelinePhase {
  phase: string;
  window: string;
  milestone: string;
  leadAgent: AgentRole;
  deliverable: string;
}

export interface DeliverableReport {
  id: string;
  missionId: string;
  title: string;
  instruction: string;
  generatedAt: string;
  executiveSummary: string;
  strategicRecommendations: string[];
  budget: BudgetRow[];
  timeline: TimelinePhase[];
}

export interface AgentStatusInfo {
  role: AgentRole;
  name: string;
  specialty: string;
  description: string;
  status: TaskStatus;
  activeMissionId?: string;
  completedTasks: number;
}
