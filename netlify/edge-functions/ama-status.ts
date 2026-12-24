import type { Config, Context } from "@netlify/edge-functions";
import {
  MONTHLY_LIMIT,
  getMonthlyUsage,
  getQuotaStore,
  getUtcDateInfo,
  isManuallyDisabled,
  jsonResponse,
} from "./lib/ama-quota.ts";

export default async (_request: Request, context: Context) => {
  const { monthKey, resetsAt } = getUtcDateInfo();
  const disabled = isManuallyDisabled();

  try {
    const store = getQuotaStore(context.deploy?.context);
    const used = await getMonthlyUsage(store, monthKey);
    const remaining = Math.max(0, MONTHLY_LIMIT - used);
    const open = !disabled && used < MONTHLY_LIMIT;

    return jsonResponse({
      open,
      disabled,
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
        disabled,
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
