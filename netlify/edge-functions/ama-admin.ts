import type { Config, Context } from "@netlify/edge-functions";
import {
  MESSAGE_KEY_PATTERN,
  MONTHLY_LIMIT,
  SESSION_COOKIE_NAME,
  SESSION_TTL_SECONDS,
  buildSessionCookie,
  checkLoginRateLimit,
  constantTimeEquals,
  deleteMessage,
  getAdminSecret,
  getCookie,
  getKillswitchConfig,
  getMonthlyUsage,
  getQuotaStore,
  getUtcDateInfo,
  isManuallyDisabled,
  isValidStatus,
  jsonResponse,
  listMessages,
  recordLoginFailure,
  setKillswitchPaused,
  signSessionToken,
  updateMessageStatus,
  verifySessionToken,
} from "./lib/ama-quota.ts";

async function readJsonBody(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const data = await request.json();
    return data && typeof data === "object" ? (data as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

export default async (request: Request, context: Context) => {
  const url = new URL(request.url);
  const path = url.pathname;
  const method = request.method.toUpperCase();

  if (method !== "GET") {
    const origin = request.headers.get("origin");
    if (origin && origin !== url.origin) {
      return jsonResponse({ error: "Cross-origin admin requests are blocked." }, 403);
    }
  }

  if (path === "/api/ama-admin/logout" && method === "POST") {
    return jsonResponse(
      { authenticated: false },
      200,
      { "Set-Cookie": buildSessionCookie("", 0) },
    );
  }

  const secret = getAdminSecret();
  if (!secret) {
    return jsonResponse(
      {
        configured: false,
        error:
          "Admin passcode not configured. Add AMA_ADMIN_SECRET in Netlify environment variables and redeploy.",
      },
      503,
    );
  }

  let store;
  try {
    store = getQuotaStore(context.deploy?.context);
  } catch (error) {
    console.error("AMA admin store init failed:", error);
    return jsonResponse({ error: "Storage unavailable. Please try again shortly." }, 503);
  }

  if (path === "/api/ama-admin/login" && method === "POST") {
    const ip = context.ip ?? "unknown";
    try {
      const allowed = await checkLoginRateLimit(store, ip);
      if (!allowed) {
        return jsonResponse(
          { error: "Too many failed attempts. Please wait 15 minutes and try again." },
          429,
        );
      }

      const body = await readJsonBody(request);
      const passcode = typeof body?.passcode === "string" ? body.passcode : "";
      if (!passcode || !(await constantTimeEquals(passcode, secret))) {
        await recordLoginFailure(store, ip);
        return jsonResponse({ error: "Invalid passcode." }, 401);
      }

      const expUnixSec = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
      const token = await signSessionToken(secret, expUnixSec);

      return jsonResponse(
        { authenticated: true },
        200,
        { "Set-Cookie": buildSessionCookie(token, SESSION_TTL_SECONDS) },
      );
    } catch (error) {
      console.error("AMA admin login failed:", error);
      return jsonResponse({ error: "Unable to complete sign-in right now." }, 503);
    }
  }

  const token = getCookie(request, SESSION_COOKIE_NAME);
  const authenticated = await verifySessionToken(token, secret);
  if (!authenticated) {
    return jsonResponse({ authenticated: false, error: "Sign in required." }, 401);
  }

  try {
    if (path === "/api/ama-admin/inbox" && method === "GET") {
      const { monthKey, resetsAt } = getUtcDateInfo();
      const envDisabled = isManuallyDisabled();
      const [used, killswitch, messages] = await Promise.all([
        getMonthlyUsage(store, monthKey),
        getKillswitchConfig(store),
        listMessages(store),
      ]);
      const remaining = Math.max(0, MONTHLY_LIMIT - used);

      return jsonResponse({
        authenticated: true,
        monthKey,
        resetsAt,
        used,
        limit: MONTHLY_LIMIT,
        remaining,
        paused: killswitch.paused,
        envDisabled,
        effectiveOpen: !envDisabled && !killswitch.paused && used < MONTHLY_LIMIT,
        updatedAt: killswitch.updatedAt,
        messages,
      });
    }

    if (path === "/api/ama-admin/messages" && method === "PATCH") {
      const body = await readJsonBody(request);
      const key = typeof body?.key === "string" ? body.key : "";
      const status = body?.status;

      if (!MESSAGE_KEY_PATTERN.test(key) || !isValidStatus(status)) {
        return jsonResponse({ error: "Invalid message key or status." }, 400);
      }

      const updated = await updateMessageStatus(store, key, status);
      if (!updated) {
        return jsonResponse({ error: "Message not found." }, 404);
      }
      return jsonResponse({ message: updated });
    }

    if (path === "/api/ama-admin/messages" && method === "DELETE") {
      const body = await readJsonBody(request);
      const key = typeof body?.key === "string" ? body.key : "";

      if (!MESSAGE_KEY_PATTERN.test(key)) {
        return jsonResponse({ error: "Invalid message key." }, 400);
      }

      await deleteMessage(store, key);
      return jsonResponse({ deleted: true, key });
    }

    if (path === "/api/ama-admin/killswitch" && method === "POST") {
      const body = await readJsonBody(request);
      if (typeof body?.paused !== "boolean") {
        return jsonResponse({ error: "Expected boolean field 'paused'." }, 400);
      }
      const next = await setKillswitchPaused(store, body.paused);
      return jsonResponse({ paused: next.paused, updatedAt: next.updatedAt });
    }

    return jsonResponse({ error: "Not found." }, 404);
  } catch (error) {
    console.error("AMA admin operation failed:", error);
    return jsonResponse({ error: "Admin action failed. Please try again." }, 503);
  }
};

export const config: Config = {
  path: "/api/ama-admin/*",
};
