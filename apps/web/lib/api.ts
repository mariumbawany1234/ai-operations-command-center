import type {
  Analytics,
  Approvals,
  Health,
  Monitoring,
  Overview,
  ExecutionStatus,
} from "@/lib/types";


export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:8000";

console.log("API_URL =", API_URL);



async function getJson<T>(
  path: string
): Promise<T> {

  const response = await fetch(
    `${API_URL}${path}`
  );


  if (!response.ok) {

    throw new Error(
      `Request failed (${response.status}) for ${path}`
    );

  }


  return response.json() as Promise<T>;

}



// ==========================================
// Health
// ==========================================

export function getHealth() {

  return getJson<Health>(
    "/health"
  );

}



// ==========================================
// Dashboard APIs
// ==========================================

export function getOverview() {

  return getJson<Overview>(
    "/api/v1/demo/overview"
  );

}



export function getMonitoring() {

  return getJson<Monitoring>(
    "/api/v1/demo/monitoring"
  );

}



export function getAnalytics() {

  return getJson<Analytics>(
    "/api/v1/demo/analytics"
  );

}



export function getApprovals() {

  return getJson<Approvals>(
    "/api/v1/demo/approvals"
  );

}



// ==========================================
// Live Agent Execution Layer
// ==========================================

export function getExecutionStatus() {

  return getJson<ExecutionStatus>(
    "/execution/status"
  );

}

export async function startExecution() {
  const response = await fetch(
    `${API_URL}/execution/start`,
    {
      method: "POST",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to start execution");
  }

  return response.json();
}