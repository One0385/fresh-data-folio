import type { Config, Context } from "@netlify/edge-functions";
import {
  DAILY_IP_LIMIT,
  FORM_NAME,
  MAX_LENGTH,
  MIN_LENGTH,
  MONTHLY_LIMIT,
  getDailyIpUsage,
  getMonthlyUsage,
  getQuotaStore,
  getUtcDateInfo,
  hashClientIp,
  isManuallyDisabled,
  jsonResponse,
  recordQuotaUsage,
} from "./lib/ama-quota.ts";

export default async (request: Request, context: Context) => {
  let params: URLSearchParams;
  try {
    const rawBody = await request.clone().text();
    params = new URLSearchParams(rawBody);
  } catch {
    return jsonResponse({ error: "Invalid form payload." }, 400);
  }

  const formName = params.get("form-name") ?? "";
  if (formName !== FORM_NAME) {
    return jsonResponse({ error: "Unsupported form submission." }, 403);
  }

  const botField = params.get("bot-field") ?? "";
  if (botField.trim().length > 0) {
    return jsonResponse({ ok: true }, 200);
  }

  const message = (params.get("message") ?? "").trim();
  if (message.length < MIN_LENGTH || message.length > MAX_LENGTH) {
    return jsonResponse(
      { error: `Message must be between ${MIN_LENGTH} and ${MAX_LENGTH} characters.` },
      400,
    );
  }

  if (isManuallyDisabled()) {
    return jsonResponse(
      {
        closed: true,
        disabled: true,
        error: "Anonymous inbox is temporarily paused.",
      },
      503,
    );
  }

  const { monthKey, dayKey, resetsAt } = getUtcDateInfo();

  try {
    const store = getQuotaStore(context.deploy?.context);
    const used = await getMonthlyUsage(store, monthKey);
    if (used >= MONTHLY_LIMIT) {
      return jsonResponse(
        {
          closed: true,
          limitReached: true,
          used,
          limit: MONTHLY_LIMIT,
          resetsAt,
          error: "Monthly anonymous inbox limit reached. Reopens on the 1st of next month.",
        },
        429,
      );
    }

    const ipHash = await hashClientIp(context.ip ?? "unknown", dayKey);
    const ipUsed = await getDailyIpUsage(store, dayKey, ipHash);
    if (ipUsed >= DAILY_IP_LIMIT) {
      return jsonResponse(
        {
          rateLimited: true,
          error: `Daily limit reached (${DAILY_IP_LIMIT} messages/day). Please try again tomorrow.`,
        },
        429,
      );
    }

    await recordQuotaUsage(store, monthKey, dayKey, ipHash);
  } catch (error) {
    console.error("AMA quota guardrail failed:", error);
    return jsonResponse(
      { error: "Anonymous inbox is temporarily unavailable. Please try again later." },
      503,
    );
  }

  return await context.next();
};

export const config: Config = {
  path: "/*",
  method: "POST",
};
