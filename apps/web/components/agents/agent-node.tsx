"use client";

import { memo } from "react";

import {
  Handle,
  Position,
} from "@xyflow/react";

function AgentNode({ data }: any) {


  const statusStyle =
    data.status === "running"
      ? "bg-cyan-400 animate-pulse"
      : data.status === "completed"
      ? "bg-emerald-400"
      : data.status === "failed"
      ? "bg-red-400"
      : "bg-yellow-400";


  return (

    <div
      className={`
      w-72
      rounded-xl
      border
      border-slate-700
      bg-slate-950
      p-5
      shadow-xl
      transition-all
      ${
        data.status === "running"
          ? "border-cyan-400 shadow-cyan-500/40"
          : ""
      }
      `}
    >


      <Handle
        type="target"
        position={Position.Top}
      />


      <div className="flex gap-4">


        <div className="text-4xl">
          {data.icon}
        </div>


        <div>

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



      <div className="mt-5 space-y-3 text-sm">


        <div className="flex justify-between">

          <span className="text-slate-500">
            Latency
          </span>

          <span className="text-white">
            {data.latency}
          </span>

        </div>



        <div className="flex justify-between">

          <span className="text-slate-500">
            Tokens
          </span>

          <span className="text-white">
            {data.tokens}
          </span>

        </div>



        <div>

          <p className="text-slate-500">
            Last Action
          </p>

          <p className="mt-1 text-slate-200">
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

}


export default memo(AgentNode);