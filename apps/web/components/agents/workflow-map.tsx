"use client";

import React, { memo, useMemo, useCallback } from "react";

import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  Handle,
  Position,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";



const workflowNodes = [
  {
    id: "1",
    position: { x: 250, y: 0 },
    data: {
      label: "Planner Agent",
      status: "active",
      icon: "🧠",
    },
  },

  {
    id: "2",
    position: { x: 250, y: 140 },
    data: {
      label: "Research Agent",
      status: "completed",
      icon: "🔎",
    },
  },

  {
    id: "3",
    position: { x: 250, y: 280 },
    data: {
      label: "RAG Agent",
      status: "active",
      icon: "📚",
    },
  },

  {
    id: "4",
    position: { x: 250, y: 420 },
    data: {
      label: "Analytics Agent",
      status: "completed",
      icon: "📊",
    },
  },

  {
    id: "5",
    position: { x: 250, y: 560 },
    data: {
      label: "Decision Agent",
      status: "waiting",
      icon: "⚖️",
    },
  },

  {
    id: "6",
    position: { x: 250, y: 700 },
    data: {
      label: "Report Generator",
      status: "completed",
      icon: "📄",
    },
  },
];



const workflowEdges = [
  {
    id: "1-2",
    source: "1",
    target: "2",
    animated: true,
    style: {
      strokeWidth: 3,
      stroke: "#22d3ee",
    },
  },

  {
    id: "2-3",
    source: "2",
    target: "3",
    animated: true,
    style: {
      strokeWidth: 3,
      stroke: "#22d3ee",
    },
  },

  {
    id: "3-4",
    source: "3",
    target: "4",
    animated: true,
    style: {
      strokeWidth: 3,
      stroke: "#22d3ee",
    },
  },

  {
    id: "4-5",
    source: "4",
    target: "5",
    animated: true,
    style: {
      strokeWidth: 3,
      stroke: "#22d3ee",
    },
  },

  {
    id: "5-6",
    source: "5",
    target: "6",
    animated: true,
    style: {
      strokeWidth: 3,
      stroke: "#22d3ee",
    },
  },
];



const AgentNode = memo(({ data }: any) => {

const statusStyle =
data.status === "running"
? "bg-cyan-400 animate-pulse"
: data.status === "completed"
? "bg-emerald-400"
: "bg-yellow-400";


return (

<div
className="
w-72
rounded-xl
border
border-slate-700
bg-slate-950
p-5
shadow-xl
transition
hover:border-cyan-400
"
>


<Handle
type="target"
position={Position.Top}
/>


<div className="flex gap-4">


<div className="text-4xl">
{data.icon}
</div>


<div className="flex-1">


<h3 className="font-semibold text-white">
{data.label}
</h3>


<div className="mt-2 flex items-center gap-2">


<span
className={`
h-2
w-2
rounded-full
${statusStyle}
`}
/>


<span className="text-xs uppercase text-slate-400">
{data.status}
</span>


</div>



</div>

</div>



<div className="mt-4 space-y-2 text-xs">


<div className="flex justify-between">

<span className="text-slate-500">
Latency
</span>

<span className="text-slate-200">
{data.latency}
</span>

</div>



<div className="flex justify-between">

<span className="text-slate-500">
Tokens
</span>

<span className="text-slate-200">
{data.tokens}
</span>

</div>



<div>

<span className="text-slate-500">
Last Action
</span>


<p className="mt-1 text-slate-300">
{data.action}
</p>


</div>


</div>



<Handle
type="source"
position={Position.Bottom}
/>


</div>

);

});


AgentNode.displayName = "AgentNode";



const nodeTypes = Object.freeze({
  agent: AgentNode,
});



export function WorkflowMap() {


  const nodes = useMemo(() => {
  return workflowNodes.map((node) => ({
    ...node,
    type: "agent",
  }));
}, []);



  const edges = useMemo(() => {
  return workflowEdges;
}, []);



  return (

    <div
      className="
      rounded-xl
      border
      border-slate-800
      bg-slate-900
      p-5
      "
    >


      <div className="mb-5">

        <h2 className="text-xl font-semibold text-white">
          LangGraph Agent Workflow
        </h2>


        <p className="text-sm text-slate-400">
          Real-time multi-agent orchestration pipeline
        </p>


      </div>



      <div
        className="
        h-[760px]
        w-full
        overflow-hidden
        rounded-lg
        "
      >

        <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{
            padding: 0.3,
        }}
        defaultEdgeOptions={{
            animated: true,
            style: {
            strokeWidth: 3,
            stroke: "#22d3ee",
            },
        }}
        >


          <Background />


          <Controls />


          <MiniMap />



        </ReactFlow>


      </div>



    </div>

  );

}