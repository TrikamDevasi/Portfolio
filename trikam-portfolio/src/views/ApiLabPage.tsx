"use client";

import { useState, useRef } from "react";
import { Send, Clock, ShieldCheck, History, Trash2, Terminal, Copy, Check } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import PagePager from "@/components/PagePager";
import SectionWrapper from "@/components/SectionWrapper";
import { PROFILE, VERIFIED_PROJECTS } from "@/data/portfolioData";
import { playClickSound } from "@/lib/audio";
import { toast } from "sonner";

interface EndpointDef {
  id: string;
  method: "GET" | "POST";
  path: string;
  mode: "LIVE" | "SANDBOX";
  description: string;
  defaultParam?: string;
  quickParams?: string[];
  defaultBody?: string;
}

const ENDPOINTS: EndpointDef[] = [
  {
    id: "health",
    method: "GET",
    path: "/api/health",
    mode: "SANDBOX",
    description: "Safe demonstration healthcheck returning runtime metadata and verified portfolio counts.",
  },
  {
    id: "projects",
    method: "GET",
    path: "/api/projects",
    mode: "SANDBOX",
    description: "Query verified projects by category.",
    defaultParam: "all",
    quickParams: ["all", "full-stack", "ai-systems", "realtime"],
  },
  {
    id: "project-detail",
    method: "GET",
    path: "/api/projects/:slug",
    mode: "SANDBOX",
    description: "Inspect a single project's architecture nodes and engineering decisions.",
    defaultParam: "priceiq",
    quickParams: VERIFIED_PROJECTS.map((p) => p.slug),
  },
  {
    id: "contact",
    method: "POST",
    path: "/api/contact",
    mode: "SANDBOX",
    description: "Validated & rate-limited contact payload sandbox. Validates name, email, subject, and message.",
    defaultBody: JSON.stringify(
      {
        name: "Recruiter / Engineer",
        email: "hello@example.com",
        subject: "Internship Inquiry",
        message: "Hi Trikam, we explored your Project X-Ray and would love to connect.",
      },
      null,
      2
    ),
  },
  {
    id: "github-live",
    method: "GET",
    path: "https://api.github.com/users/TrikamDevasi",
    mode: "LIVE",
    description: "Live public GitHub REST API request fetching TrikamDevasi's real-time profile metrics.",
  },
];

interface HistoryItem {
  id: string;
  method: string;
  path: string;
  status: number;
  durationMs: number;
}

const ApiLabPage = () => {
  const [selectedId, setSelectedId] = useState<string>("health");
  const [paramValue, setParamValue] = useState<string>("all");
  const [bodyText, setBodyText] = useState<string>(ENDPOINTS[3].defaultBody || "");
  const [status, setStatus] = useState<number | null>(200);
  const [durationMs, setDurationMs] = useState<number | null>(8);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [responseJson, setResponseJson] = useState<string>(
    JSON.stringify(
      {
        status: "ok",
        mode: "SANDBOX_DEMONSTRATION",
        environment: "TRIKAM.DEV Client Sandbox",
        verifiedProjects: VERIFIED_PROJECTS.length,
        owner: PROFILE.name,
      },
      null,
      2
    )
  );
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const requestTimestamps = useRef<number[]>([]);

  const endpoint = ENDPOINTS.find((e) => e.id === selectedId) || ENDPOINTS[0];

  const resolvedUrl =
    endpoint.id === "projects"
      ? `/api/projects?category=${paramValue.trim() || "all"}`
      : endpoint.id === "project-detail"
      ? `/api/projects/${paramValue.trim() || "priceiq"}`
      : endpoint.path;

  const recordHistory = (method: string, path: string, resStatus: number, ms: number) => {
    setHistory((prev) => [
      { id: `${Date.now()}-${Math.random()}`, method, path, status: resStatus, durationMs: ms },
      ...prev.slice(0, 7),
    ]);
  };

  const executeRequest = async (targetEp: EndpointDef, param: string, body: string) => {
    const now = Date.now();
    requestTimestamps.current = requestTimestamps.current.filter((t) => now - t < 15000);
    if (requestTimestamps.current.length >= 8) {
      setStatus(429);
      setDurationMs(2);
      setResponseJson(
        JSON.stringify(
          {
            error: "Too Many Requests",
            status: 429,
            message: "Client-side rate limit reached (max 8 requests per 15s). Please wait a moment.",
          },
          null,
          2
        )
      );
      recordHistory(targetEp.method, targetEp.path, 429, 2);
      return;
    }
    requestTimestamps.current.push(now);

    setLoading(true);
    const start = performance.now();

    try {
      if (targetEp.id === "github-live") {
        const res = await fetch(targetEp.path);
        const data = await res.json();
        const ms = Math.round(performance.now() - start);
        setStatus(res.status);
        setDurationMs(ms);
        setResponseJson(
          JSON.stringify(
            {
              login: data.login,
              name: data.name,
              public_repos: data.public_repos,
              followers: data.followers,
              following: data.following,
              html_url: data.html_url,
              updated_at: data.updated_at,
            },
            null,
            2
          )
        );
        recordHistory("GET", targetEp.path, res.status, ms);
      } else if (targetEp.id === "health") {
        try {
          const liveRes = await fetch("/api/health");
          const contentType = liveRes.headers.get("content-type") || "";
          if (contentType.includes("application/json")) {
            const data = await liveRes.json();
            const ms = Math.round(performance.now() - start);
            setStatus(liveRes.status);
            setDurationMs(ms);
            setResponseJson(JSON.stringify(data, null, 2));
            recordHistory("GET", targetEp.path, liveRes.status, ms);
            return;
          }
        } catch {
          // Fallback to local client sandbox when running under plain vite dev
        }
        const ms = Math.max(4, Math.round(performance.now() - start + 6));
        setStatus(200);
        setDurationMs(ms);
        setResponseJson(
          JSON.stringify(
            {
              status: "ok",
              mode: "SANDBOX_DEMONSTRATION",
              uptimeNote: "Client Sandbox Fallback",
              verifiedProjects: VERIFIED_PROJECTS.length,
              timestamp: new Date().toISOString(),
            },
            null,
            2
          )
        );
        recordHistory("GET", targetEp.path, 200, ms);
      } else if (targetEp.id === "projects") {
        const cat = param.trim().toLowerCase() || "all";
        try {
          const liveRes = await fetch(`/api/projects?category=${encodeURIComponent(cat)}`);
          const contentType = liveRes.headers.get("content-type") || "";
          if (contentType.includes("application/json")) {
            const data = await liveRes.json();
            const ms = Math.round(performance.now() - start);
            setStatus(liveRes.status);
            setDurationMs(ms);
            setResponseJson(JSON.stringify(data, null, 2));
            recordHistory("GET", `/api/projects?category=${cat}`, liveRes.status, ms);
            return;
          }
        } catch {
          // Fallback to local client sandbox
        }
        const filtered =
          cat === "all"
            ? VERIFIED_PROJECTS
            : VERIFIED_PROJECTS.filter((p) => p.category === cat);
        const ms = Math.max(5, Math.round(performance.now() - start + 9));
        setStatus(200);
        setDurationMs(ms);
        setResponseJson(
          JSON.stringify(
            {
              filter: cat,
              count: filtered.length,
              projects: filtered.map((p) => ({
                slug: p.slug,
                name: p.name,
                category: p.category,
                technologies: p.technologies,
                liveUrl: p.liveUrl || null,
                githubUrl: p.githubUrl,
              })),
            },
            null,
            2
          )
        );
        recordHistory("GET", `/api/projects?category=${cat}`, 200, ms);
      } else if (targetEp.id === "project-detail") {
        const slug = param.trim().toLowerCase() || "priceiq";
        try {
          const liveRes = await fetch(`/api/projects/${encodeURIComponent(slug)}`);
          const contentType = liveRes.headers.get("content-type") || "";
          if (contentType.includes("application/json")) {
            const data = await liveRes.json();
            const ms = Math.round(performance.now() - start);
            setStatus(liveRes.status);
            setDurationMs(ms);
            setResponseJson(JSON.stringify(data, null, 2));
            recordHistory("GET", `/api/projects/${slug}`, liveRes.status, ms);
            return;
          }
        } catch {
          // Fallback to local client sandbox
        }
        const found = VERIFIED_PROJECTS.find((p) => p.slug === slug);
        const ms = Math.max(5, Math.round(performance.now() - start + 8));
        if (!found) {
          setStatus(404);
          setDurationMs(ms);
          setResponseJson(
            JSON.stringify(
              {
                error: "Not Found",
                message: `No project found for slug '${slug}'.`,
                availableSlugs: VERIFIED_PROJECTS.map((p) => p.slug),
              },
              null,
              2
            )
          );
          recordHistory("GET", `/api/projects/${slug}`, 404, ms);
        } else {
          setStatus(200);
          setDurationMs(ms);
          setResponseJson(
            JSON.stringify(
              {
                slug: found.slug,
                name: found.name,
                problem: found.problem,
                technologies: found.technologies,
                architectureComponents: found.xrayNodes.map((n) => n.label),
                decisionsCount: found.engineeringDecisions.length,
              },
              null,
              2
            )
          );
          recordHistory("GET", `/api/projects/${slug}`, 200, ms);
        }
      } else if (targetEp.id === "contact") {
        let parsed: Record<string, unknown>;
        try {
          parsed = JSON.parse(body);
        } catch {
          const ms = Math.max(4, Math.round(performance.now() - start));
          setStatus(400);
          setDurationMs(ms);
          setResponseJson(JSON.stringify({ error: "Invalid JSON body" }, null, 2));
          recordHistory("POST", targetEp.path, 400, ms);
          setLoading(false);
          return;
        }
        try {
          const liveRes = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(parsed),
          });
          const contentType = liveRes.headers.get("content-type") || "";
          if (contentType.includes("application/json")) {
            const data = await liveRes.json();
            const ms = Math.round(performance.now() - start);
            setStatus(liveRes.status);
            setDurationMs(ms);
            setResponseJson(JSON.stringify(data, null, 2));
            recordHistory("POST", targetEp.path, liveRes.status, ms);
            return;
          }
        } catch {
          // Fallback to local client sandbox
        }
        const ms = Math.max(6, Math.round(performance.now() - start + 11));
        const name = String(parsed.name || "").trim();
        const email = String(parsed.email || "").trim();
        const message = String(parsed.message || "").trim();
        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (name.length < 2 || !emailOk || message.length < 10) {
          setStatus(400);
          setDurationMs(ms);
          setResponseJson(
            JSON.stringify(
              {
                error: "Validation Failed",
                rules: {
                  name: "Min 2 characters",
                  email: "Valid email required",
                  message: "Min 10 characters",
                },
              },
              null,
              2
            )
          );
          recordHistory("POST", targetEp.path, 400, ms);
        } else {
          setStatus(201);
          setDurationMs(ms);
          setResponseJson(
            JSON.stringify(
              {
                status: "TRANSMISSION_VALIDATED",
                mode: "SANDBOX_SIMULATION",
                note: "Payload passed schema validation. Use the /contact page to dispatch a live email via EmailJS.",
                received: {
                  name,
                  email,
                  subject: parsed.subject || "General",
                  length: message.length,
                },
              },
              null,
              2
            )
          );
          recordHistory("POST", targetEp.path, 201, ms);
        }
      }
    } catch {
      const ms = Math.round(performance.now() - start);
      setStatus(502);
      setDurationMs(ms);
      setResponseJson(JSON.stringify({ error: "Network request failed" }, null, 2));
      recordHistory(targetEp.method, targetEp.path, 502, ms);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectEndpoint = (ep: EndpointDef) => {
    playClickSound(950, 0.03);
    const nextParam = ep.defaultParam || "";
    const nextBody = ep.defaultBody || bodyText;
    setSelectedId(ep.id);
    if (ep.defaultParam !== undefined) setParamValue(nextParam);
    if (ep.defaultBody !== undefined) setBodyText(nextBody);
    void executeRequest(ep, nextParam, nextBody);
  };

  const handleCopyResponse = () => {
    navigator.clipboard.writeText(responseJson);
    setCopied(true);
    toast.success("Response JSON copied");
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <PageTransition>
      <SectionWrapper
        id="api-lab"
        title="API Lab — Experience the Backend"
        subtitle="Inspect validated REST contracts, test sandboxed endpoints, and query live GitHub telemetry"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Endpoint Selector + History */}
          <div className="lg:col-span-4 space-y-5">
            <div className="p-4 rounded-xl bg-surface border border-border space-y-2 shadow-hard-sm">
              <div className="flex items-center justify-between pb-2 border-b border-border">
                <span className="font-mono text-[11px] uppercase tracking-widest text-primary font-bold">
                  Endpoints
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-muted-foreground">
                  <ShieldCheck size={12} className="text-primary" />
                  Rate-Limited
                </span>
              </div>

              {ENDPOINTS.map((ep) => {
                const isSelected = ep.id === selectedId;
                return (
                  <button
                    key={ep.id}
                    type="button"
                    onClick={() => handleSelectEndpoint(ep)}
                    className={`w-full text-left p-3 rounded-lg border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-foreground text-background border-foreground shadow-hard-sm"
                        : "bg-surface-elevated border-border text-foreground hover:border-foreground"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span
                        className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          ep.method === "POST"
                            ? "bg-primary text-primary-foreground"
                            : isSelected
                            ? "bg-background/20 text-background"
                            : "bg-surface text-primary border border-border"
                        }`}
                      >
                        {ep.method}
                      </span>
                      <span className="font-mono text-[9px] uppercase tracking-wider opacity-75">
                        {ep.mode}
                      </span>
                    </div>
                    <p className="font-mono text-xs truncate">{ep.path}</p>
                  </button>
                );
              })}
            </div>

            {/* Request History */}
            <div className="p-4 rounded-xl bg-surface border border-border space-y-3">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
                  <History size={13} />
                  Request History
                </span>
                {history.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setHistory([])}
                    className="text-muted-foreground hover:text-foreground cursor-pointer"
                    aria-label="Clear history"
                  >
                    <Trash2 size={13} />
                  </button>
                )}
              </div>

              {history.length === 0 ? (
                <p className="font-mono text-xs text-muted-foreground py-2">
                  Select an endpoint or send a request to record telemetry.
                </p>
              ) : (
                <div className="space-y-1.5">
                  {history.map((h) => (
                    <div
                      key={h.id}
                      className="flex items-center justify-between gap-2 text-[11px] font-mono p-2 rounded bg-surface-elevated border border-border/60"
                    >
                      <span className="truncate text-foreground">
                        {h.method} {h.path}
                      </span>
                      <span className={`shrink-0 ${h.status < 400 ? "text-primary" : "text-rose-400"}`}>
                        {h.status} · {h.durationMs}ms
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right: Request Builder & Response Viewer */}
          <div className="lg:col-span-8 space-y-5">
            <div className="p-5 sm:p-6 rounded-xl bg-surface border border-border shadow-hard-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-primary/15 border border-primary/40 text-primary font-bold">
                  {endpoint.mode === "LIVE" ? "LIVE EXTERNAL API" : "SAFE SANDBOX SIMULATION"}
                </span>
                <span className="text-xs text-muted-foreground">{endpoint.description}</span>
              </div>

              {/* Resolved URL Bar + Send */}
              <div className="flex flex-col sm:flex-row gap-2.5">
                <div className="flex-1 flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg bg-surface-elevated border border-border font-mono text-xs text-foreground overflow-x-auto">
                  <span className="text-primary font-bold shrink-0">{endpoint.method}</span>
                  <span className="truncate">{resolvedUrl}</span>
                </div>
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => {
                    playClickSound(1050, 0.04);
                    void executeRequest(endpoint, paramValue, bodyText);
                  }}
                  className="btn-primary shrink-0"
                >
                  <Send size={13} />
                  <span>{loading ? "Sending..." : "Send Request"}</span>
                </button>
              </div>

              {/* Parameter Input + Quick Chips */}
              {(endpoint.id === "projects" || endpoint.id === "project-detail") && (
                <div className="space-y-2">
                  <label className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block">
                    {endpoint.id === "projects" ? "Query Parameter: category" : "Path Parameter: :slug"}
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {endpoint.quickParams?.map((qp) => (
                      <button
                        key={qp}
                        type="button"
                        onClick={() => {
                          playClickSound(1000, 0.03);
                          setParamValue(qp);
                          void executeRequest(endpoint, qp, bodyText);
                        }}
                        className={`px-2.5 py-1 rounded-full font-mono text-[10px] border transition-all cursor-pointer ${
                          paramValue === qp
                            ? "bg-primary text-primary-foreground border-primary font-bold"
                            : "bg-surface-elevated border-border text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {qp}
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    value={paramValue}
                    onChange={(e) => setParamValue(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-lg bg-surface-elevated border border-border font-mono text-xs text-foreground focus:border-primary focus:outline-none"
                  />
                </div>
              )}

              {/* JSON Body Editor */}
              {endpoint.method === "POST" && (
                <div>
                  <label className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block mb-1.5">
                    JSON Request Body
                  </label>
                  <textarea
                    rows={7}
                    value={bodyText}
                    onChange={(e) => setBodyText(e.target.value)}
                    className="w-full p-3.5 rounded-lg bg-surface-elevated border border-border font-mono text-xs text-foreground focus:border-primary focus:outline-none"
                  />
                </div>
              )}

              {/* Response Panel */}
              <div className="rounded-xl border border-border bg-[#0D0D0D] overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-surface-elevated">
                  <div className="flex items-center gap-2 font-mono text-xs">
                    <Terminal size={13} className="text-primary" />
                    <span className="text-foreground font-semibold">Response</span>
                  </div>
                  <div className="flex items-center gap-3 font-mono text-xs">
                    {status !== null && (
                      <span
                        className={`px-2 py-0.5 rounded font-bold ${
                          status < 400
                            ? "bg-primary/20 text-primary"
                            : "bg-rose-500/20 text-rose-400"
                        }`}
                      >
                        HTTP {status}
                      </span>
                    )}
                    {durationMs !== null && (
                      <span className="inline-flex items-center gap-1 text-muted-foreground">
                        <Clock size={12} />
                        {durationMs} ms
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={handleCopyResponse}
                      className="text-muted-foreground hover:text-foreground cursor-pointer"
                      aria-label="Copy response JSON"
                      title="Copy JSON"
                    >
                      {copied ? <Check size={13} className="text-primary" /> : <Copy size={13} />}
                    </button>
                  </div>
                </div>
                <pre className="p-4 text-xs font-mono text-[#F6F3EE]/90 overflow-x-auto max-h-[360px] leading-relaxed">
                  {responseJson}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>
      <PagePager currentPath="/api-lab" />
    </PageTransition>
  );
};

export default ApiLabPage;
