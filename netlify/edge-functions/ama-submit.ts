import type { Config, Context } from "@netlify/edge-functions";
import {
  DAILY_IP_LIMIT,
  MAX_LENGTH,
  MIN_LENGTH,
  MONTHLY_LIMIT,
  getDailyIpUsage,
  getKillswitchConfig,
  getMonthlyUsage,
  getQuotaStore,
  getUtcDateInfo,
  hashClientIp,
  isManuallyDisabled,
  jsonResponse,
  saveAnonymousSubmission,
} from "./lib/ama-quota.ts";

async function parseSubmissionBody(
  request: Request,
): Promise<{ message: string; botField: string } | null> {
  const contentType = request.headers.get("content-type") ?? "";
  try {
    if (contentType.includes("application/json")) {
      const data = await request.json();
      if (!data || typeof data !== "object") return null;
      const record = data as Record<string, unknown>;
      return {
        message: typeof record.message === "string" ? record.message : "",
        botField:
          typeof record.botField === "string"
            ? record.botField
            : typeof record["bot-field"] === "string"
              ? record["bot-field"]
              : "",
      };
    }

    const params = new URLSearchParams(await request.text());
    return {
      message: params.get("message") ?? "",
      botField: params.get("botField") ?? params.get("bot-field") ?? "",
    };
  } catch {
    return null;
  }
}

export default async (request: Request, context: Context) => {
  const parsed = await parseSubmissionBody(request);
  if (!parsed) {
    return jsonResponse({ error: "Invalid request payload." }, 400);
  }

  if (parsed.botField.trim().length > 0) {
    return jsonResponse({ ok: true }, 200);
  }

  const message = parsed.message.trim();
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
    const [used, killswitch] = await Promise.all([
      getMonthlyUsage(store, monthKey),
      getKillswitchConfig(store),
    ]);

    if (killswitch.paused) {
      return jsonResponse(
        {
          closed: true,
          disabled: true,
          error: "Anonymous inbox is temporarily paused.",
        },
        503,
      );
    }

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

    await saveAnonymousSubmission(store, monthKey, dayKey, ipHash, message);
    const nextUsed = used + 1;

    return jsonResponse(
      {
        ok: true,
        used: nextUsed,
        remaining: Math.max(0, MONTHLY_LIMIT - nextUsed),
        limit: MONTHLY_LIMIT,
        resetsAt,
      },
      201,
    );
  } catch (error) {
    console.error("AMA submit failed:", error);
    return jsonResponse(
      { error: "Anonymous inbox is temporarily unavailable. Please try again later." },
      503,
    );
  }
};

export const config: Config = {
  path: "/api/ama-submit",
  method: "POST",
};
