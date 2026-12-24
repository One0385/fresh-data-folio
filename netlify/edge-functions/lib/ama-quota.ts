import { getStore } from "@netlify/blobs";

export const MONTHLY_LIMIT = 80;
export const DAILY_IP_LIMIT = 3;
export const MIN_LENGTH = 5;
export const MAX_LENGTH = 500;
export const BLOBS_REGION = "ap-southeast-1" as const;

export const MESSAGE_KEY_PATTERN = /^msg\/\d{4}-\d{2}\/[a-zA-Z0-9_-]+$/;
export const SESSION_COOKIE_NAME = "ama_admin_session";
export const SESSION_TTL_SECONDS = 43200; // 12 hours
export const MAX_LOGIN_FAILURES = 5;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;

export type AmaMessageStatus = "unread" | "read" | "archived";

export interface AmaMessage {
  id: string;
  key: string;
  monthKey: string;
  message: string;
  createdAt: string;
  status: AmaMessageStatus;
}

export interface KillswitchConfig {
  paused: boolean;
  updatedAt: string | null;
}

export interface UtcDateInfo {
  monthKey: string;
  dayKey: string;
  resetsAt: string;
}

const VALID_STATUSES = new Set<AmaMessageStatus>(["unread", "read", "archived"]);

export function isValidStatus(value: unknown): value is AmaMessageStatus {
  return typeof value === "string" && VALID_STATUSES.has(value as AmaMessageStatus);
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

export type QuotaStore = ReturnType<typeof getQuotaStore>;

export function isManuallyDisabled(): boolean {
  return Netlify.env.get("AMA_DISABLED") === "true";
}

export function getAdminSecret(): string {
  return (Netlify.env.get("AMA_ADMIN_SECRET") ?? "").trim();
}

export async function hashClientIp(ip: string, bucket: string): Promise<string> {
  const payload = new TextEncoder().encode(`${bucket}:${ip || "unknown"}`);
  const digest = await crypto.subtle.digest("SHA-256", payload);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("")
    .slice(0, 16);
}

export async function getMonthlyUsage(store: QuotaStore, monthKey: string): Promise<number> {
  const { blobs } = await store.list({ prefix: `${monthKey}/` });
  return blobs.length;
}

export async function getDailyIpUsage(
  store: QuotaStore,
  dayKey: string,
  ipHash: string,
): Promise<number> {
  const { blobs } = await store.list({ prefix: `ip/${dayKey}/${ipHash}/` });
  return blobs.length;
}

export async function getKillswitchConfig(store: QuotaStore): Promise<KillswitchConfig> {
  const entry = await store.get("config/killswitch", { type: "json" });
  if (!entry || typeof entry !== "object") {
    return { paused: false, updatedAt: null };
  }
  const record = entry as Record<string, unknown>;
  return {
    paused: record.paused === true,
    updatedAt: typeof record.updatedAt === "string" ? record.updatedAt : null,
  };
}

export async function setKillswitchPaused(
  store: QuotaStore,
  paused: boolean,
): Promise<KillswitchConfig> {
  const next: KillswitchConfig = {
    paused,
    updatedAt: new Date().toISOString(),
  };
  await store.setJSON("config/killswitch", next);
  return next;
}

export async function saveAnonymousSubmission(
  store: QuotaStore,
  monthKey: string,
  dayKey: string,
  ipHash: string,
  message: string,
): Promise<AmaMessage> {
  const id = `${Date.now()}-${crypto.randomUUID()}`;
  const key = `msg/${monthKey}/${id}`;
  const record: AmaMessage = {
    id,
    key,
    monthKey,
    message,
    createdAt: new Date().toISOString(),
    status: "unread",
  };

  await Promise.all([
    store.set(`${monthKey}/${id}`, "1", { onlyIfNew: true }),
    store.set(`ip/${dayKey}/${ipHash}/${id}`, "1", { onlyIfNew: true }),
    store.setJSON(key, record, { onlyIfNew: true }),
  ]);

  return record;
}

export async function listMessages(store: QuotaStore): Promise<AmaMessage[]> {
  const { blobs } = await store.list({ prefix: "msg/" });
  if (blobs.length === 0) return [];

  const fetched = await Promise.all(
    blobs.map(async (blob) => {
      const data = await store.get(blob.key, { type: "json" });
      if (!data || typeof data !== "object") return null;
      return data as AmaMessage;
    }),
  );

  return fetched
    .filter((item): item is AmaMessage => item !== null)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function updateMessageStatus(
  store: QuotaStore,
  key: string,
  status: AmaMessageStatus,
): Promise<AmaMessage | null> {
  if (!MESSAGE_KEY_PATTERN.test(key)) return null;
  const existing = await store.get(key, { type: "json" });
  if (!existing || typeof existing !== "object") return null;

  const updated: AmaMessage = {
    ...(existing as AmaMessage),
    key,
    status,
  };
  await store.setJSON(key, updated);
  return updated;
}

export async function deleteMessage(store: QuotaStore, key: string): Promise<boolean> {
  if (!MESSAGE_KEY_PATTERN.test(key)) return false;
  await store.delete(key);
  return true;
}

export async function constantTimeEquals(a: string, b: string): Promise<boolean> {
  const encoder = new TextEncoder();
  const [hashA, hashB] = await Promise.all([
    crypto.subtle.digest("SHA-256", encoder.encode(a)),
    crypto.subtle.digest("SHA-256", encoder.encode(b)),
  ]);
  const bytesA = new Uint8Array(hashA);
  const bytesB = new Uint8Array(hashB);
  let diff = 0;
  for (let i = 0; i < bytesA.length; i += 1) {
    diff |= bytesA[i] ^ bytesB[i];
  }
  return diff === 0;
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function base64UrlToBytes(value: string): Uint8Array | null {
  try {
    const padded = value.replace(/-/g, "+").replace(/_/g, "/").padEnd(
      Math.ceil(value.length / 4) * 4,
      "=",
    );
    const binary = atob(padded);
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      out[i] = binary.charCodeAt(i);
    }
    return out;
  } catch {
    return null;
  }
}

async function importHmacKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}

export async function signSessionToken(secret: string, expUnixSec: number): Promise<string> {
  const nonce = bytesToBase64Url(crypto.getRandomValues(new Uint8Array(12)));
  const payload = `${expUnixSec}.${nonce}`;
  const key = await importHmacKey(secret);
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(payload),
  );
  return `${payload}.${bytesToBase64Url(new Uint8Array(signature))}`;
}

export async function verifySessionToken(
  token: string | null,
  secret: string,
): Promise<boolean> {
  if (!token || !secret) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;

  const [expStr, nonce, sigStr] = parts;
  if (!/^\d+$/.test(expStr) || !nonce || !sigStr) return false;

  const expUnixSec = Number(expStr);
  const nowUnixSec = Math.floor(Date.now() / 1000);
  if (!Number.isFinite(expUnixSec) || expUnixSec <= nowUnixSec) return false;

  const sigBytes = base64UrlToBytes(sigStr);
  if (!sigBytes) return false;

  const key = await importHmacKey(secret);
  const payload = `${expStr}.${nonce}`;
  return crypto.subtle.verify(
    "HMAC",
    key,
    sigBytes,
    new TextEncoder().encode(payload),
  );
}

export function getCookie(request: Request, name: string): string | null {
  const cookieHeader = request.headers.get("cookie");
  if (!cookieHeader) return null;

  for (const part of cookieHeader.split(";")) {
    const trimmed = part.trim();
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex <= 0) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    if (key === name) {
      return decodeURIComponent(trimmed.slice(eqIndex + 1).trim());
    }
  }
  return null;
}

export function buildSessionCookie(token: string, maxAgeSeconds: number): string {
  return `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}; HttpOnly; Secure; SameSite=Strict; Path=/api/ama-admin; Max-Age=${maxAgeSeconds}`;
}

export async function checkLoginRateLimit(
  store: QuotaStore,
  ip: string,
  now = new Date(),
): Promise<boolean> {
  const bucket = String(Math.floor(now.getTime() / LOGIN_WINDOW_MS));
  const ipHash = await hashClientIp(ip, `auth:${bucket}`);
  const { blobs } = await store.list({ prefix: `authfail/${bucket}/${ipHash}/` });
  return blobs.length < MAX_LOGIN_FAILURES;
}

export async function recordLoginFailure(
  store: QuotaStore,
  ip: string,
  now = new Date(),
): Promise<void> {
  const bucket = String(Math.floor(now.getTime() / LOGIN_WINDOW_MS));
  const ipHash = await hashClientIp(ip, `auth:${bucket}`);
  await store.set(`authfail/${bucket}/${ipHash}/${crypto.randomUUID()}`, "1", {
    onlyIfNew: true,
  });
}

export function jsonResponse(
  body: Record<string, unknown>,
  status = 200,
  extraHeaders?: Record<string, string>,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}
