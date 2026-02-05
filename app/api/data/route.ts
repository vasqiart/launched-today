import { NextResponse } from "next/server";
import { getYesterdayData } from "@/lib/getYesterdayData";

export const dynamic = "force-dynamic";

/**
 * GET /api/data
 * Returns yesterday's Product Hunt Top 10 and GitHub Top 10 (normalized).
 * Data is cached 24h; Cron should call /api/refresh to warm cache.
 */
export async function GET() {
  try {
    const data = await getYesterdayData();
    return NextResponse.json(data);
  } catch (e) {
    console.error("[api/data]", e);
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Data unavailable" },
      { status: 500 }
    );
  }
}
