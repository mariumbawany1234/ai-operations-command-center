"use client";

import { useState } from "react";

import {
  startExecution
} from "@/lib/api";


export function ExecutionControl() {

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");


  async function runWorkflow() {

    try {

      setLoading(true);

      setMessage("Initializing AI agents...");

      await startExecution();

      setMessage(
        "Execution started successfully"
      );


    } catch (error) {

      console.error(error);

      setMessage(
        "Execution failed"
      );


    } finally {

      setTimeout(() => {

        setLoading(false);

      }, 1500);

    }

  }



  return (

    <div
      className="
      mb-6
      flex
      flex-col
      gap-4
      rounded-xl
      border
      border-slate-800
      bg-slate-900
      p-6
      md:flex-row
      md:items-center
      md:justify-between
      "
    >


      <div>


        <h3
          className="
          text-lg
          font-semibold
          text-white
          "
        >
          AI Workflow Execution
        </h3>


        <p
          className="
          mt-1
          text-sm
          text-slate-400
          "
        >
          Trigger autonomous multi-agent business intelligence pipeline
        </p>


        {
          message && (

            <p
              className="
              mt-3
              text-sm
              text-cyan-400
              "
            >
              {message}
            </p>

          )
        }


      </div>



      <button

        onClick={runWorkflow}

        disabled={loading}

        className="
        rounded-lg
        bg-cyan-400
        px-6
        py-3
        font-semibold
        text-slate-950
        transition
        hover:bg-cyan-300
        disabled:cursor-not-allowed
        disabled:opacity-50
        "

      >

        {
          loading
          ? "Running Agents..."
          : "🚀 Run Workflow"
        }


      </button>


    </div>

  );

}