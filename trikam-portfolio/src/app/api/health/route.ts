import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    runtime: "nextjs-route-handler",
    service: "TRIKAM.DEV API",
    timestamp: new Date().toISOString(),
  });
}
