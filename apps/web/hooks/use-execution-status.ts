"use client";

import { useCallback, useEffect, useState } from "react";

import {
  EXECUTION_STARTED_EVENT,
  ExecutionStatus,
  getExecutionStatus,
  startExecution,
} from "@/lib/api";

export function useExecutionStatus() {
  const [data, setData] = useState<ExecutionStatus | null>(null);

  const load = useCallback(async () => {
    try {
      const result = await getExecutionStatus();
      setData(result);
    } catch (error) {
      console.error("Execution status error", error);
    }
  }, []);

  useEffect(() => {
    let mounted = true;

    async function sync() {
      try {
        const result = await getExecutionStatus();
        if (mounted) {
          setData(result);
        }
      } catch (error) {
        console.error("Execution status error", error);
      }
    }

    function handleExecutionStarted(event: Event) {
      const detail = (event as CustomEvent<ExecutionStatus>).detail;
      if (mounted && detail) {
        setData(detail);
      } else if (mounted) {
        void sync();
      }
    }

    void sync();
    const interval = setInterval(sync, 2000);
    window.addEventListener(EXECUTION_STARTED_EVENT, handleExecutionStarted);

    return () => {
      mounted = false;
      clearInterval(interval);
      window.removeEventListener(
        EXECUTION_STARTED_EVENT,
        handleExecutionStarted,
      );
    };
  }, []);

  async function runExecution() {
    try {
      await startExecution();
      await load();
    } catch (error) {
      console.error("Execution start error", error);
    }
  }

  return {
    data,
    runExecution,
  };
}
