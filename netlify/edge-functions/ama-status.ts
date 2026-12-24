import type { Config, Context } from "@netlify/edge-functions";
import {
  MONTHLY_LIMIT,
  getKillswitchConfig,
  getMonthlyUsage,
  getQuotaStore,
  getUtcDateInfo,
  isManuallyDisabled,
  jsonResponse,
} from "./lib/ama-quota.ts";

export default async (_request: Request, context: Context) => {
  const { monthKey, resetsAt } = getUtcDateInfo();
  const envDisabled = isManuallyDisabled();

  try {
    const store = getQuotaStore(context.deploy?.context);
    const [used, killswitch] = await Promise.all([
      getMonthlyUsage(store, monthKey),
      getKillswitchConfig(store),
    ]);
    const paused = envDisabled || killswitch.paused;
    const remaining = Math.max(0, MONTHLY_LIMIT - used);
    const open = !paused && used < MONTHLY_LIMIT;

    return jsonResponse({
      open,
      disabled: paused,
      used,
      limit: MONTHLY_LIMIT,
      remaining,
      resetsAt,
    });
  } catch (error) {
    console.error("AMA status check failed:", error);
    return jsonResponse(
      {
        open: false,
        disabled: envDisabled,
        limit: MONTHLY_LIMIT,
        resetsAt,
        error: "Unable to verify monthly quota right now.",
      },
      503,
    );
  }
};

export const config: Config = {
  path: "/api/ama-status",
  method: "GET",
};
