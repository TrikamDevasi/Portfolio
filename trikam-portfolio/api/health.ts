export default function handler(
  req: { method?: string },
  res: { status: (code: number) => { json: (body: unknown) => void } }
) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  return res.status(200).json({
    status: "ok",
    runtime: "vercel-serverless",
    service: "TRIKAM.DEV API",
    timestamp: new Date().toISOString(),
  });
}
