import type {
  Analytics,
  Approvals,
  ExecutionStatus,
  Health,
  Monitoring,
  Overview,
} from "@/lib/types";

export type { ExecutionStatus };

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  (process.env.NODE_ENV === "production" ? "" : "http://localhost:8000");

const EXECUTION_STORAGE_KEY = "aocc_execution_started_at";
export const EXECUTION_STARTED_EVENT = "aocc:execution-started";

function getStoredStartedAt(): string | null {
  if (typeof window === "undefined") {
    return null;
  }
  return window.sessionStorage.getItem(EXECUTION_STORAGE_KEY);
}

function setStoredStartedAt(startedAt: number | null | undefined): void {
  if (typeof window === "undefined") {
    return;
  }
  if (typeof startedAt === "number") {
    window.sessionStorage.setItem(EXECUTION_STORAGE_KEY, String(startedAt));
  }
}

async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error(`Request failed (${response.status}) for ${path}`);
  }

  return response.json() as Promise<T>;
}

// ==========================================
// Health
// ==========================================

export function getHealth() {
  return getJson<Health>("/api/health");
}

// ==========================================
// Dashboard APIs
// ==========================================

export function getOverview() {
  return getJson<Overview>("/api/v1/demo/overview");
}

export function getMonitoring() {
  return getJson<Monitoring>("/api/v1/demo/monitoring");
}

export function getAnalytics() {
  return getJson<Analytics>("/api/v1/demo/analytics");
}

export function getApprovals() {
  return getJson<Approvals>("/api/v1/demo/approvals");
}

// ==========================================
// Live Agent Execution Layer
// ==========================================

export function getExecutionStatus() {
  const startedAt = getStoredStartedAt();
  const query = startedAt
    ? `?started_at=${encodeURIComponent(startedAt)}`
    : "";
  return getJson<ExecutionStatus>(`/api/execution/status${query}`);
}

export async function startExecution() {
  const response = await fetch(`${API_URL}/api/execution/start`, {
    method: "POST",
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Failed to start execution");
  }

  const data = (await response.json()) as ExecutionStatus & {
    message: string;
  };
  setStoredStartedAt(data.started_at);

  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(EXECUTION_STARTED_EVENT, { detail: data }));
  }

  return data;
}
