import { getStore } from "@netlify/blobs";

export const FORM_NAME = "anonymous-ama";
export const MONTHLY_LIMIT = 80;
export const DAILY_IP_LIMIT = 3;
export const MIN_LENGTH = 5;
export const MAX_LENGTH = 500;
export const BLOBS_REGION = "ap-southeast-1" as const;

export interface UtcDateInfo {
  monthKey: string;
  dayKey: string;
  resetsAt: string;
}

export function getUtcDateInfo(now = new Date()): UtcDateInfo {
  const year = now.getUTCFullYear();
  const monthIndex = now.getUTCMonth();
  const day = now.getUTCDate();

  const monthKey = `${year}-${String(monthIndex + 1).padStart(2, "0")}`;
  const dayKey = `${monthKey}-${String(day).padStart(2, "0")}`;
  const nextMonth = new Date(Date.UTC(year, monthIndex + 1, 1));
  const resetsAt = nextMonth.toISOString().slice(0, 10);

  return { monthKey, dayKey, resetsAt };
}

export function getQuotaStore(deployContext?: string) {
  const name = deployContext === "production" ? "ama-quota-prod" : "ama-quota-preview";
  return getStore({
    name,
    region: BLOBS_REGION,
    consistency: "strong",
  });
}

export function isManuallyDisabled(): boolean {
  return Netlify.env.get("AMA_DISABLED") === "true";
}

export async function hashClientIp(ip: string, dayKey: string): Promise<string> {
  const payload = new TextEncoder().encode(`${dayKey}:${ip || "unknown"}`);
  const digest = await crypto.subtle.digest("SHA-256", payload);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("")
    .slice(0, 16);
}

export async function getMonthlyUsage(
  store: ReturnType<typeof getQuotaStore>,
  monthKey: string,
): Promise<number> {
  const { blobs } = await store.list({ prefix: `${monthKey}/` });
  return blobs.length;
}

export async function getDailyIpUsage(
  store: ReturnType<typeof getQuotaStore>,
  dayKey: string,
  ipHash: string,
): Promise<number> {
  const { blobs } = await store.list({ prefix: `ip/${dayKey}/${ipHash}/` });
  return blobs.length;
}

export async function recordQuotaUsage(
  store: ReturnType<typeof getQuotaStore>,
  monthKey: string,
  dayKey: string,
  ipHash: string,
): Promise<void> {
  const token = `${Date.now()}-${crypto.randomUUID()}`;
  await Promise.all([
    store.set(`${monthKey}/${token}`, "1", { onlyIfNew: true }),
    store.set(`ip/${dayKey}/${ipHash}/${token}`, "1", { onlyIfNew: true }),
  ]);
}

export function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
