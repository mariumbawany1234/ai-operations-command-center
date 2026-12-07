import type {
  Analytics,
  Approvals,
  Health,
  Monitoring,
  Overview,
} from "@/lib/types";

export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API_URL}${path}`);
  if (!response.ok) {
    throw new Error(`Request failed (${response.status}) for ${path}`);
  }
  return response.json() as Promise<T>;
}

export function getHealth() {
  return getJson<Health>("/health");
}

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
