"use client";

import { useMemo } from "react";

import ReactFlow, {
  Background,
  Controls,
  MiniMap,
} from "reactflow";

import "reactflow/dist/style.css";

import AgentNode from "./agent-node";



const workflowNodes = [
  {
    id: "1",
    position: {
      x: 250,
      y: 0,
    },
    data: {
      label: "Planner Agent",
      icon: "🧠",
      status: "running",
      latency: "420ms",
      tokens: "1,240",
      action: "Created execution plan",
    },
  },


  {
    id: "2",
    position: {
      x: 250,
      y: 150,
    },
    data: {
      label: "Research Agent",
      icon: "🔎",
      status: "completed",
      latency: "1.8s",
      tokens: "3,420",
      action: "Collected market intelligence",
    },
  },


  {
    id: "3",
    position: {
      x: 250,
      y: 300,
    },
    data: {
      label: "RAG Agent",
      icon: "📚",
      status: "running",
      latency: "760ms",
      tokens: "2,140",
      action: "Retrieving knowledge context",
    },
  },


  {
    id: "4",
    position: {
      x: 250,
      y: 450,
    },
    data: {
      label: "Analytics Agent",
      icon: "📊",
      status: "idle",
      latency: "-",
      tokens: "0",
      action: "Waiting for input",
    },
  },


  {
    id: "5",
    position: {
      x: 250,
      y: 600,
    },
    data: {
      label: "Decision Agent",
      icon: "⚖️",
      status: "idle",
      latency: "-",
      tokens: "0",
      action: "Awaiting analysis",
    },
  },


  {
    id: "6",
    position: {
      x: 250,
      y: 750,
    },
    data: {
      label: "Report Generator",
      icon: "📄",
      status: "completed",
      latency: "2.1s",
      tokens: "4,800",
      action: "Generated executive report",
    },
  },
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



const nodeTypes = Object.freeze({
  agent: AgentNode,
});



export function WorkflowMap() {


  const nodes = useMemo(
    () =>
      workflowNodes.map((node) => ({
        ...node,
        type: "agent",
      })),
    []
  );



  const edges = useMemo(
    () =>
      workflowEdges.map((edge) => ({
        ...edge,
        style: {
          strokeWidth: 3,
          stroke: "#22d3ee",
        },
      })),
    []
  );



  return (

    <section
      className="
      rounded-xl
      border
      border-slate-800
      bg-slate-900
      p-6
      "
    >


      <div className="mb-6">

        <h2
          className="
          text-xl
          font-semibold
          text-white
          "
        >
          LangGraph Agent Workflow
        </h2>


        <p
          className="
          mt-2
          text-sm
          text-slate-400
          "
        >
          Real-time autonomous agent execution pipeline
        </p>


      </div>



      <div
        className="
        h-[900px]
        w-full
        rounded-xl
        overflow-hidden
        "
      >


        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{
            padding: 0.25,
          }}
        >

          <Background />

          <Controls />

          <MiniMap />

        </ReactFlow>


      </div>


    </section>

  );
}