"use client";

import { useState } from "react";
import { AlertTriangle, Search, Wrench, CheckCircle2, BookOpen } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import PageTransition from "@/components/PageTransition";
import PagePager from "@/components/PagePager";
import SectionWrapper from "@/components/SectionWrapper";
import { INCIDENTS } from "@/data/portfolioData";
import { playClickSound } from "@/lib/audio";

const IncidentRoomPage = () => {
  const [activeId, setActiveId] = useState<string>(INCIDENTS[0].id);
  const incident = INCIDENTS.find((i) => i.id === activeId) || INCIDENTS[0];

  return (
    <PageTransition>
      <SectionWrapper
        id="incidents"
        title="Engineering Incident Room"
        subtitle="Real bugs, architectural bottlenecks, root-cause investigations, and verified fixes"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Incident Timeline Selector */}
          <div className="lg:col-span-4 divide-y divide-border border border-border rounded-xl overflow-hidden bg-surface shadow-hard-sm">
            {INCIDENTS.map((item) => {
              const isSelected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    playClickSound(1000, 0.03);
                    setActiveId(item.id);
                  }}
                  className={`w-full text-left p-4 sm:p-5 transition-colors cursor-pointer ${
                    isSelected ? "bg-surface-elevated" : "bg-surface hover:bg-surface-hover"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-[11px] font-bold text-primary">
                      {item.code} · {item.project}
                    </span>
                    <span
                      className={`font-mono text-[9px] px-2 py-0.5 rounded-full font-bold ${
                        item.severity === "HIGH"
                          ? "bg-rose-500/15 text-rose-400 border border-rose-500/30"
                          : "bg-primary/15 text-primary border border-primary/30"
                      }`}
                    >
                      {item.severity}
                    </span>
                  </div>
                  <h3 className="font-tight font-bold text-sm text-foreground leading-snug">
                    {item.title}
                  </h3>
                  <p className="font-mono text-[10px] text-muted-foreground mt-1">
                    {item.date}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Postmortem Report */}
          <div className="lg:col-span-8 editorial-card p-6 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={incident.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="space-y-6"
              >
                <div className="border-b border-border pb-4">
                  <div className="flex flex-wrap items-center gap-2.5 mb-2">
                    <span className="font-mono text-xs font-bold text-primary">
                      {incident.code}
                    </span>
                    <span className="text-subtle-foreground" aria-hidden="true">/</span>
                    <span className="font-mono text-xs text-muted-foreground">
                      {incident.project} · {incident.date}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-tight font-extrabold text-foreground">
                    {incident.title}
                  </h2>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-surface-elevated border border-border space-y-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-rose-400 font-bold flex items-center gap-1.5">
                      <AlertTriangle size={12} /> The Problem
                    </span>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {incident.problem}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-surface-elevated border border-border space-y-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-primary font-bold flex items-center gap-1.5">
                      <Search size={12} /> Investigation
                    </span>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {incident.investigation}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-surface-elevated border border-border space-y-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-foreground font-bold flex items-center gap-1.5">
                      <Wrench size={12} className="text-primary" /> Root Cause
                    </span>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {incident.rootCause}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-surface-elevated border border-border space-y-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-primary font-bold flex items-center gap-1.5">
                      <CheckCircle2 size={12} /> The Fix
                    </span>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {incident.fix}
                    </p>
                  </div>
                </div>

                {/* Before / After Code Comparison */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-rose-500/30 bg-[#0D0D0D] overflow-hidden">
                    <div className="px-3.5 py-2 border-b border-border bg-rose-500/10 font-mono text-[10px] uppercase tracking-wider text-rose-300 font-bold">
                      Before (Problematic)
                    </div>
                    <pre className="p-3.5 text-[11px] font-mono text-[#F6F3EE]/85 overflow-x-auto leading-relaxed">
                      {incident.beforeCode}
                    </pre>
                  </div>

                  <div className="rounded-xl border border-primary/40 bg-[#0D0D0D] overflow-hidden">
                    <div className="px-3.5 py-2 border-b border-border bg-primary/15 font-mono text-[10px] uppercase tracking-wider text-primary font-bold">
                      After (Resolved)
                    </div>
                    <pre className="p-3.5 text-[11px] font-mono text-[#F6F3EE]/90 overflow-x-auto leading-relaxed">
                      {incident.afterCode}
                    </pre>
                  </div>
                </div>

                {/* Lesson Learned */}
                <div className="p-4 rounded-xl bg-primary/10 border border-primary/30 flex items-start gap-3">
                  <BookOpen size={16} className="text-primary shrink-0 mt-0.5" />
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-primary font-bold block mb-0.5">
                      Engineering Lesson
                    </span>
                    <p className="text-sm font-serif italic text-foreground">
                      &ldquo;{incident.lesson}&rdquo;
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </SectionWrapper>
      <PagePager currentPath="/incidents" />
    </PageTransition>
  );
};

export default IncidentRoomPage;
