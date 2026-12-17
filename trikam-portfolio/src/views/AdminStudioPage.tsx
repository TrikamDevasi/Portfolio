"use client";

import { useState } from "react";
import { ShieldAlert, Download, Database, FileCode2 } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import SectionWrapper from "@/components/SectionWrapper";
import { VERIFIED_PROJECTS, INCIDENTS, JOURNAL_ENTRIES, VERIFIED_TECH_STACK } from "@/data/portfolioData";
import { toast } from "sonner";

type CollectionKey = "projects" | "incidents" | "journal" | "tech";

const AdminStudioPage = () => {
  const [collection, setCollection] = useState<CollectionKey>("projects");

  const dataMap: Record<CollectionKey, unknown> = {
    projects: VERIFIED_PROJECTS,
    incidents: INCIDENTS,
    journal: JOURNAL_ENTRIES,
    tech: VERIFIED_TECH_STACK,
  };

  const handleExport = () => {
    const json = JSON.stringify(dataMap[collection], null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `trikam-dev-${collection}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Exported ${collection}.json`);
  };

  return (
    <PageTransition>
      <SectionWrapper
        id="admin"
        title="Admin Studio"
        subtitle="Read-only schema inspector and JSON exporter (static deployment)"
      >
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Honest Security & Persistence Notice */}
          <div className="p-5 rounded-xl bg-primary/10 border border-primary/40 flex items-start gap-3.5">
            <ShieldAlert size={18} className="text-primary shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs sm:text-sm">
              <p className="font-mono font-bold text-primary uppercase tracking-wider">
                Static Deployment Notice — No Backend Database Connected
              </p>
              <p className="text-foreground/90 leading-relaxed">
                This portfolio is currently deployed as a static Vite SPA on Vercel without a
                server-side database or authentication provider. In accordance with security best
                practices, there are no hardcoded admin passwords or simulated database writes.
                Use this studio to inspect the verified data schemas or export JSON snapshots.
              </p>
            </div>
          </div>

          {/* Collection Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {(["projects", "incidents", "journal", "tech"] as CollectionKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCollection(key)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full font-mono text-xs uppercase tracking-wider border transition-all cursor-pointer ${
                    collection === key
                      ? "bg-foreground text-background border-foreground font-bold shadow-hard-sm"
                      : "bg-surface border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Database size={12} />
                  <span>{key}</span>
                </button>
              ))}
            </div>

            <button type="button" onClick={handleExport} className="btn-primary">
              <Download size={13} />
              <span>Export {collection}.json</span>
            </button>
          </div>

          {/* JSON Schema Inspector */}
          <div className="rounded-xl border border-border bg-[#0D0D0D] overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-surface-elevated font-mono text-xs text-foreground">
              <span className="flex items-center gap-2">
                <FileCode2 size={14} className="text-primary" />
                src/data/portfolioData.ts → {collection}
              </span>
              <span className="text-muted-foreground">READ-ONLY</span>
            </div>
            <pre className="p-4 text-xs font-mono text-[#F6F3EE]/90 overflow-x-auto max-h-[460px] leading-relaxed">
              {JSON.stringify(dataMap[collection], null, 2)}
            </pre>
          </div>
        </div>
      </SectionWrapper>
    </PageTransition>
  );
};

export default AdminStudioPage;
