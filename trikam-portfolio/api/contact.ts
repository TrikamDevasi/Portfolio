export default function handler(
  req: { method?: string; body?: Record<string, unknown> },
  res: { status: (code: number) => { json: (body: unknown) => void } }
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const body = req.body || {};
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return res.status(400).json({ error: "Spam check triggered" });
  }

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const subject = String(body.subject || "General").trim();
  const message = String(body.message || "").trim();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (name.length < 2 || !emailOk || message.length < 10) {
    return res.status(400).json({
      error: "Validation Failed",
      rules: {
        name: "Min 2 characters",
        email: "Valid email required",
        message: "Min 10 characters",
      },
    });
  }

  return res.status(201).json({
    status: "TRANSMISSION_VALIDATED",
    runtime: "vercel-serverless",
    received: { name, email, subject, length: message.length },
    timestamp: new Date().toISOString(),
  });
}
