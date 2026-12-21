import { NextRequest, NextResponse } from "next/server";

// Lightweight per-instance anti-burst check (serverless instances are ephemeral;
// not treated as a distributed security boundary).
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS) {
    rateBuckets.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  if (rateBuckets.size > 500) {
    for (const [key, list] of rateBuckets) {
      if (list.every((t) => now - t >= WINDOW_MS)) rateBuckets.delete(key);
    }
  }
  return false;
}

export async function POST(req: NextRequest) {
  const forwarded = req.headers.get("x-forwarded-for");
  const clientIp = (forwarded ? forwarded.split(",")[0] : req.headers.get("x-real-ip") || "local").trim();

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        error: "Too Many Requests",
        message: "Rate limit exceeded (max 5 requests per 60s). Please wait before retrying.",
      },
      { status: 429, headers: { "Retry-After": "60" } }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ error: "Spam check triggered" }, { status: 400 });
  }

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const subject = String(body.subject || "General").trim().slice(0, 140);
  const message = String(body.message || "").trim();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (name.length < 2 || name.length > 100 || !emailOk || message.length < 10 || message.length > 4000) {
    return NextResponse.json(
      {
        error: "Validation Failed",
        rules: {
          name: "2–100 characters required",
          email: "Valid email required",
          message: "10–4000 characters required",
        },
      },
      { status: 400 }
    );
  }

  return NextResponse.json(
    {
      status: "TRANSMISSION_VALIDATED",
      runtime: "nextjs-route-handler",
      received: { name, email, subject, length: message.length },
      timestamp: new Date().toISOString(),
    },
    { status: 201 }
  );
}
