"use client";

import { useEffect, useMemo } from "react";
import {
  Background,
  BackgroundVariant,
  Controls,
  Handle,
  MarkerType,
  Position,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  type Edge,
  type Node,
  type NodeProps,
  type NodeTypes,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import {
  Bot,
  CalendarClock,
  FilePenLine,
  LineChart,
  Search,
} from "lucide-react";
import type { AgentRole, TaskNode, TaskStatus } from "@/lib/types";
import { Badge, type BadgeTone } from "./ui/Badge";

interface AgentNodeData extends Record<string, unknown> {
  task: TaskNode;
  isSelected: boolean;
}

type AgentFlowNode = Node<AgentNodeData, "agent">;

const STATUS_BORDER: Record<TaskStatus, string> = {
  STANDBY: "border-[#829CBC]/35",
  EXECUTING:
    "border-[#6290C8] animate-pulse shadow-[0_0_26px_-6px_rgba(98,144,200,0.75)]",
  AWAITING_APPROVAL:
    "border-amber-400 shadow-[0_0_26px_-6px_rgba(245,158,11,0.55)]",
  COMPLETED: "border-emerald-400/75",
  FAILED: "border-red-400/80",
};

const STATUS_BADGE_TONE: Record<TaskStatus, BadgeTone> = {
  STANDBY: "neutral",
  EXECUTING: "cyan",
  AWAITING_APPROVAL: "amber",
  COMPLETED: "emerald",
  FAILED: "red",
};

const STATUS_LABEL: Record<TaskStatus, string> = {
  STANDBY: "Idle",
  EXECUTING: "Executing",
  AWAITING_APPROVAL: "Awaiting Approval",
  COMPLETED: "Completed",
  FAILED: "Failed",
};

const ROLE_META: Record<
  AgentRole,
  { code: string; label: string; icon: typeof Bot }
> = {
  researcher: { code: "RES-02", label: "Research Agent", icon: Search },
  analyst: { code: "ANA-03", label: "Data Analyst Agent", icon: LineChart },
  writer: { code: "WRT-04", label: "Document Writer", icon: FilePenLine },
  scheduler: { code: "SCH-05", label: "Scheduler Agent", icon: CalendarClock },
};

function AgentNodeComponent({ data }: NodeProps<AgentFlowNode>) {
  const { task, isSelected } = data;
  const meta = ROLE_META[task.assignedAgent];
  const Icon = meta.icon;

  const progress =
    task.status === "COMPLETED"
      ? 100
      : task.status === "AWAITING_APPROVAL"
        ? 80
        : task.status === "EXECUTING"
          ? 55
          : task.status === "FAILED"
            ? 25
            : 0;

  const barTone =
    task.status === "COMPLETED"
      ? "bg-emerald-400"
      : task.status === "AWAITING_APPROVAL"
        ? "bg-amber-400"
        : task.status === "FAILED"
          ? "bg-red-400"
          : "bg-gradient-to-r from-[#6290C8] to-[#829CBC]";

  return (
    <div
      className={`w-[252px] rounded-xl border bg-[#1F487E]/90 p-3.5 text-left transition-all duration-200 hover:-translate-y-0.5 cursor-pointer ${
        STATUS_BORDER[task.status]
      } ${
        isSelected
          ? "ring-2 ring-[#6290C8] ring-offset-2 ring-offset-[#1D3461]"
          : ""
      }`}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!h-2.5 !w-2.5 !border-2 !border-[#1D3461] !bg-[#6290C8]"
      />

      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#6290C8]/45 bg-[#1D3461] text-[#829CBC]">
            <Icon className="h-3.5 w-3.5" />
          </div>
          <div>
            <p className="font-mono text-[10px] text-[#B6CBE0]">{meta.code}</p>
            <p className="text-xs font-bold text-slate-50">{meta.label}</p>
          </div>
        </div>

        <Badge
          tone={STATUS_BADGE_TONE[task.status]}
          className="text-[10px] px-2 py-0.5"
        >
          {STATUS_LABEL[task.status]}
        </Badge>
      </div>

      <p className="mt-2.5 min-h-[34px] line-clamp-2 text-xs leading-relaxed text-[#DCE9F7]">
        {task.objective}
      </p>

      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#15274A]">
        <div
          className={`h-full rounded-full transition-all duration-300 ${barTone}`}
          style={{ width: `${progress}%` }}
        />
      </div>

      <Handle
        type="source"
        position={Position.Right}
        className="!h-2.5 !w-2.5 !border-2 !border-[#1D3461] !bg-[#829CBC]"
      />
    </div>
  );
}

const NODE_TYPES: NodeTypes = {
  agent: AgentNodeComponent,
};

function computeDagLayout(
  tasks: TaskNode[]
): Map<string, { x: number; y: number }> {
  const taskMap = new Map(tasks.map((t) => [t.id, t]));
  const depthMemo = new Map<string, number>();

  const getDepth = (id: string, visiting = new Set<string>()): number => {
    const cached = depthMemo.get(id);
    if (cached !== undefined) return cached;
    if (visiting.has(id)) return 0;

    visiting.add(id);
    const task = taskMap.get(id);
    if (!task || task.dependsOn.length === 0) {
      depthMemo.set(id, 0);
      return 0;
    }

    const parentDepths = task.dependsOn
      .filter((dep) => taskMap.has(dep))
      .map((dep) => getDepth(dep, visiting) + 1);
    const depth = parentDepths.length > 0 ? Math.max(...parentDepths) : 0;
    depthMemo.set(id, depth);
    return depth;
  };

  const columns = new Map<number, TaskNode[]>();
  for (const task of tasks) {
    const col = getDepth(task.id);
    const existing = columns.get(col) ?? [];
    existing.push(task);
    columns.set(col, existing);
  }

  const positions = new Map<string, { x: number; y: number }>();
  const xSpacing = 315;
  const ySpacing = 158;

  for (const [colIndex, colTasks] of columns.entries()) {
    const totalHeight = (colTasks.length - 1) * ySpacing;
    colTasks.forEach((task, rowIndex) => {
      positions.set(task.id, {
        x: colIndex * xSpacing + 30,
        y: rowIndex * ySpacing - totalHeight / 2 + 165,
      });
    });
  }

  return positions;
}

interface AgentGraphProps {
  tasks: TaskNode[];
  selectedTaskId?: string | null;
  onSelectTask: (task: TaskNode) => void;
}

function AgentGraphInner({
  tasks,
  selectedTaskId,
  onSelectTask,
}: AgentGraphProps) {
  const { fitView } = useReactFlow();

  const nodes = useMemo<AgentFlowNode[]>(() => {
    const positions = computeDagLayout(tasks);
    return tasks.map((task) => ({
      id: task.id,
      type: "agent",
      position: positions.get(task.id) ?? { x: 0, y: 0 },
      data: {
        task,
        isSelected: selectedTaskId === task.id,
      },
      draggable: false,
    }));
  }, [tasks, selectedTaskId]);

  const edges = useMemo<Edge[]>(() => {
    const taskMap = new Map(tasks.map((t) => [t.id, t]));
    const result: Edge[] = [];

    for (const child of tasks) {
      for (const parentId of child.dependsOn) {
        if (!taskMap.has(parentId)) continue;
        const isChildExecuting = child.status === "EXECUTING";
        const strokeColor = isChildExecuting
          ? "#6290C8"
          : child.status === "AWAITING_APPROVAL"
            ? "#F59E0B"
            : child.status === "COMPLETED"
              ? "#10B981"
              : "#829CBC";

        result.push({
          id: `${parentId}->${child.id}`,
          source: parentId,
          target: child.id,
          animated: isChildExecuting,
          markerEnd: {
            type: MarkerType.ArrowClosed,
            color: strokeColor,
          },
          style: {
            stroke: strokeColor,
            strokeWidth: isChildExecuting ? 2.4 : 1.7,
          },
        });
      }
    }

    return result;
  }, [tasks]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void fitView({ padding: 0.22, duration: 250 });
    }, 50);

    const handleResize = () => {
      void fitView({ padding: 0.22, duration: 200 });
    };

    window.addEventListener("resize", handleResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", handleResize);
    };
  }, [fitView, tasks]);

  return (
    <div className="h-[430px] w-full overflow-hidden rounded-xl border border-[#829CBC]/25 bg-[#15274A]/90">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={NODE_TYPES}
        fitView
        fitViewOptions={{ padding: 0.22 }}
        nodesDraggable={false}
        nodesConnectable={false}
        onNodeClick={(_event, node) => {
          const clickedTask = tasks.find((t) => t.id === node.id);
          if (clickedTask) {
            onSelectTask(clickedTask);
          }
        }}
        proOptions={{ hideAttribution: true }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={22}
          size={1}
          color="#376996"
        />
        <Controls />
      </ReactFlow>
    </div>
  );
}

export function AgentGraph(props: AgentGraphProps) {
  return (
    <ReactFlowProvider>
      <AgentGraphInner {...props} />
    </ReactFlowProvider>
  );
}
