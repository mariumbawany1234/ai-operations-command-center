"use client";

import { useEffect, useState } from "react";

import {
  getExecutionStatus,
  startExecution,
  ExecutionStatus,
} from "@/lib/api";


export function useExecutionStatus() {

  const [data, setData] =
    useState<ExecutionStatus | null>(null);


  useEffect(() => {

    let mounted = true;


    async function load() {

      try {

        const result =
          await getExecutionStatus();


        if (mounted) {
          setData(result);
        }


      } catch (error) {

        console.error(
          "Execution status error",
          error
        );

      }

    }


    load();


    const interval =
      setInterval(
        load,
        2000
      );


    return () => {

      mounted = false;

      clearInterval(interval);

    };


  }, []);



  async function runExecution() {

    try {

      await startExecution();


      const latest =
        await getExecutionStatus();


      setData(latest);


    } catch (error) {

      console.error(
        "Execution start error",
        error
      );

    }

  }



  return {
    data,
    runExecution,
  };

}