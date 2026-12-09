"use client";

import { useMemo } from "react";

import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";

import AgentNode from "./agent-node";
import { useExecutionStatus } from "@/hooks/use-execution-status";

const positions = [
  { x: 250, y: 0 },
  { x: 250, y: 150 },
  { x: 250, y: 300 },
  { x: 250, y: 450 },
  { x: 250, y: 600 },
  { x: 250, y: 750 },
];

const workflowEdges = [
  {
    id: "1-2",
    source: "1",
    target: "2",
    animated: true,
  },
  {
    id: "2-3",
    source: "2",
    target: "3",
    animated: true,
  },
  {
    id: "3-4",
    source: "3",
    target: "4",
    animated: true,
  },
  {
    id: "4-5",
    source: "4",
    target: "5",
    animated: true,
  },
  {
    id: "5-6",
    source: "5",
    target: "6",
    animated: true,
  },
];

const nodeTypes = {
  agent: AgentNode,
};

export function WorkflowMap() {
  const {
  data: execution,
  runExecution,
} = useExecutionStatus();

  const nodes = useMemo(() => {
    if (!execution) return [];

    return execution.agents.map((agent, index) => ({
      id: agent.id,
      type: "agent",
      position: positions[index] ?? { x: 250, y: index * 150 },

      data: {
        label: agent.name,
        icon: agent.icon,
        status: agent.status,
        latency: agent.latency,
        tokens: agent.tokens.toLocaleString(),
        action: agent.action,
      },
    }));
  }, [execution]);

  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
      <h2 className="mb-2 text-xl font-semibold text-white">
        LangGraph Agent Workflow
      </h2>

      <p className="mb-6 text-sm text-slate-400">
        Live autonomous agent execution pipeline
      </p>

<div className="mb-6 flex items-center justify-between">
  <button
    onClick={runExecution}
    className="
      rounded-lg
      bg-cyan-500
      px-5
      py-2.5
      font-medium
      text-black
      transition
      hover:bg-cyan-400
    "
  >
    🚀 Start Execution
  </button>

  <span className="text-sm text-slate-400">
    Status: {execution?.status ?? "idle"}
  </span>
</div>

      <div className="h-[900px] overflow-hidden rounded-xl">
        <ReactFlow
          nodes={nodes}
          edges={workflowEdges}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.25 }}
        >
          <Background />
          <Controls />
          <MiniMap />
        </ReactFlow>
      </div>
    </section>
  );
}