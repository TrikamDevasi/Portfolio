import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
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
  const subject = String(body.subject || "General").trim();
  const message = String(body.message || "").trim();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (name.length < 2 || !emailOk || message.length < 10) {
    return NextResponse.json(
      {
        error: "Validation Failed",
        rules: {
          name: "Min 2 characters",
          email: "Valid email required",
          message: "Min 10 characters",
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
