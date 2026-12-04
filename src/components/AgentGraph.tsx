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
  STANDBY: "border-slate-600",
  EXECUTING: "border-cyan-400 animate-pulse shadow-lg shadow-cyan-500/15",
  AWAITING_APPROVAL: "border-amber-400 shadow-lg shadow-amber-500/10",
  COMPLETED: "border-emerald-400",
  FAILED: "border-red-500",
};

const STATUS_BADGE_TONE: Record<TaskStatus, BadgeTone> = {
  STANDBY: "neutral",
  EXECUTING: "cyan",
  AWAITING_APPROVAL: "amber",
  COMPLETED: "emerald",
  FAILED: "red",
};

const STATUS_LABEL: Record<TaskStatus, string> = {
  STANDBY: "Standby",
  EXECUTING: "Executing",
  AWAITING_APPROVAL: "Approval",
  COMPLETED: "Completed",
  FAILED: "Failed",
};

const ROLE_META: Record<
  AgentRole,
  { label: string; icon: typeof Bot }
> = {
  researcher: { label: "Researcher", icon: Search },
  analyst: { label: "Analyst", icon: LineChart },
  writer: { label: "Writer", icon: FilePenLine },
  scheduler: { label: "Scheduler", icon: CalendarClock },
};

function AgentNodeComponent({ data }: NodeProps<AgentFlowNode>) {
  const { task, isSelected } = data;
  const meta = ROLE_META[task.assignedAgent];
  const Icon = meta.icon;

  return (
    <div
      className={`w-[250px] rounded-xl border-2 bg-slate-900/95 p-3.5 text-left transition-all duration-150 cursor-pointer ${
        STATUS_BORDER[task.status]
      } ${isSelected ? "ring-2 ring-cyan-300/70 ring-offset-2 ring-offset-slate-950" : ""}`}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!h-2.5 !w-2.5 !border-2 !border-slate-950 !bg-cyan-400"
      />

      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-950 text-cyan-400">
            <Icon className="h-3.5 w-3.5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-100">
              {meta.label}
            </p>
            <p className="font-mono text-[10px] text-slate-500">{task.id}</p>
          </div>
        </div>

        <Badge tone={STATUS_BADGE_TONE[task.status]} className="text-[10px] px-2 py-0.5">
          {STATUS_LABEL[task.status]}
        </Badge>
      </div>

      <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-slate-300">
        {task.objective}
      </p>

      <Handle
        type="source"
        position={Position.Right}
        className="!h-2.5 !w-2.5 !border-2 !border-slate-950 !bg-cyan-400"
      />
    </div>
  );
}

const NODE_TYPES: NodeTypes = {
  agent: AgentNodeComponent,
};

function computeDagLayout(tasks: TaskNode[]): Map<string, { x: number; y: number }> {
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
  const xSpacing = 320;
  const ySpacing = 155;

  for (const [colIndex, colTasks] of columns.entries()) {
    const totalHeight = (colTasks.length - 1) * ySpacing;
    colTasks.forEach((task, rowIndex) => {
      positions.set(task.id, {
        x: colIndex * xSpacing + 40,
        y: rowIndex * ySpacing - totalHeight / 2 + 160,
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
        result.push({
          id: `${parentId}->${child.id}`,
          source: parentId,
          target: child.id,
          animated: isChildExecuting,
          markerEnd: {
            type: MarkerType.ArrowClosed,
            color: isChildExecuting ? "#22d3ee" : "#475569",
          },
          style: {
            stroke: isChildExecuting ? "#22d3ee" : "#475569",
            strokeWidth: isChildExecuting ? 2.2 : 1.5,
          },
        });
      }
    }

    return result;
  }, [tasks]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void fitView({ padding: 0.25, duration: 250 });
    }, 50);

    const handleResize = () => {
      void fitView({ padding: 0.25, duration: 200 });
    };

    window.addEventListener("resize", handleResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", handleResize);
    };
  }, [fitView, tasks]);

  return (
    <div className="h-[60vh] min-h-[380px] w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={NODE_TYPES}
        fitView
        fitViewOptions={{ padding: 0.25 }}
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
          gap={20}
          size={1}
          color="#1e293b"
        />
        <Controls className="!border-slate-700 !bg-slate-900 !text-slate-200" />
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
