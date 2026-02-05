import { NextRequest, NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { getYesterdayDateKey } from "@/lib/yesterday";
import { getYesterdayData } from "@/lib/getYesterdayData";

/**
 * POST /api/refresh
 * Warm cache for yesterday's data. Requires Authorization: Bearer <REFRESH_TOKEN>.
 * Vercel Cron should call this once per day (e.g. UTC 00:10).
 */
export async function POST(request: NextRequest) {
  const auth = request.headers.get("authorization");
  const token = process.env.REFRESH_TOKEN;
  if (!token) {
    return NextResponse.json({ error: "REFRESH_TOKEN not configured" }, { status: 500 });
  }
  const expected = `Bearer ${token}`;
  if (auth !== expected) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const dateKey = getYesterdayDateKey();
    revalidateTag(`yesterday-${dateKey}`);
    revalidateTag("yesterday-data");
    await getYesterdayData();
    return NextResponse.json({ ok: true, date_key: dateKey });
  } catch (e) {
    console.error("[api/refresh]", e);
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Refresh failed" },
      { status: 500 }
    );
  }
}
