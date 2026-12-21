"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FileText, Terminal, Layers, Cpu, Zap } from "lucide-react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { EASING, DURATION } from "@/lib/motion";
import MagneticButton from "./MagneticButton";
import HeroStatsStrip from "./HeroStatsStrip";

const ResumeModal = dynamic(() => import("./ResumeModal"), { ssr: false });

const FOCUS_MODES = [
  {
    id: "ai",
    label: "01 · Full-Stack & ML",
    icon: Cpu,
    headline: "Event-Driven Dynamic Pricing",
    detail: "React + TypeScript → Express & ioredis → FastAPI + PyTorch Scoring",
    project: "PriceIQ · Live on Vercel",
  },
  {
    id: "multiagent",
    label: "02 · Multi-Agent Systems",
    icon: Zap,
    headline: "Bounded AI Audit Loops",
    detail: "3 Agent Passes (@google/genai) → Deterministic TS Clash & Budget Validators",
    project: "AgentTrio · Live on Vercel",
  },
  {
    id: "realtime",
    label: "03 · Realtime & Storefronts",
    icon: Layers,
    headline: "Authoritative State & Auth",
    detail: "Socket.io + chess.js Room Server · Next.js + MongoDB + jose HttpOnly JWT",
    project: "Chess Multiplayer & Kanso Market",
  },
] as const;

const HeroSection = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [activeFocus, setActiveFocus] = useState<string>("ai");
  const shouldReduceMotion = useReducedMotion();

  const getEntrance = (delay: number) => ({
    initial: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 },
    animate: shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 },
    transition: {
      duration: shouldReduceMotion ? DURATION.fast : DURATION.medium,
      ease: EASING.easeOut,
      delay: shouldReduceMotion ? 0 : delay,
    },
  });

  const handleOpenTerminal = () => {
    window.dispatchEvent(new CustomEvent("trikam-open-terminal"));
  };

  const currentMode = FOCUS_MODES.find((m) => m.id === activeFocus) || FOCUS_MODES[0];

  return (
    <section className="relative pt-28 pb-12 sm:pt-32 sm:pb-14 lg:pt-36 lg:pb-16 px-6 md:px-12 overflow-hidden">
      {/* Subtle Architectural Paper Grid */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10" aria-hidden="true">
        <div className="absolute inset-0 [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] bg-[size:48px_48px] text-foreground/[0.04] [mask-image:radial-gradient(ellipse_85%_70%_at_50%_35%,#000_65%,transparent_100%)]" />
      </div>

      <div className="w-full max-w-[1400px] mx-auto relative z-10 mb-12 sm:mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          {/* Left Column: Editorial Masthead */}
          <div className="flex flex-col items-start text-left lg:col-span-6">
            <motion.div
              {...getEntrance(0.04)}
              className="flex flex-wrap items-center gap-3 mb-4"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-border text-foreground text-[11px] font-mono font-medium shadow-hard-sm">
                <span className="w-2 h-2 rounded-full bg-primary" aria-hidden="true" />
                <span>Open to SWE Internships · 2026</span>
              </div>
              <span className="text-subtle-foreground font-mono text-xs hidden sm:inline" aria-hidden="true">/</span>
              <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-muted-foreground hidden sm:inline">
                FULL-STACK DEVELOPER · B.TECH CSE
              </span>
            </motion.div>

            {/* Primary Identity Heading (rendered immediately for fast LCP) */}
            <div className="pb-3 mb-1 w-full">
              <h1 className="char-blur-in text-[clamp(2.6rem,9.5vw,5.4rem)] lg:text-[clamp(3.2rem,5.6vw,5.4rem)] font-tight font-extrabold tracking-[-0.035em] text-foreground leading-[0.94] uppercase">
                TRIKAM
                <span className="block font-serif italic font-normal normal-case tracking-[-0.02em] text-primary sm:pl-8 lg:pl-12 mt-1">
                  Devasi.
                </span>
              </h1>
            </div>

            <motion.div {...getEntrance(0.14)} className="mb-5 space-y-1.5 max-w-xl">
              <p className="text-lg sm:text-xl font-serif italic text-foreground leading-snug">
                I build practical full-stack web apps, real-time multiplayer servers, and reliable AI tools.
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Computer Science undergraduate working primarily with TypeScript, Next.js, Node.js, Express, MongoDB, and Redis.
              </p>
            </motion.div>

            {/* Architecture Focus Tabs */}
            <motion.div {...getEntrance(0.2)} className="w-full max-w-xl mb-7">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                {FOCUS_MODES.map((mode) => {
                  const Icon = mode.icon;
                  const isActive = activeFocus === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setActiveFocus(mode.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider border transition-all cursor-pointer ${
                        isActive
                          ? "bg-foreground text-background border-foreground font-bold shadow-hard-sm"
                          : "bg-surface border-border text-muted-foreground hover:text-foreground hover:border-foreground"
                      }`}
                    >
                      <Icon size={12} />
                      <span>{mode.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="p-4 rounded-xl bg-surface/90 border border-border shadow-hard-sm">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentMode.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <span className="font-serif italic text-lg text-foreground">
                        {currentMode.headline}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-primary px-2 py-0.5 rounded-full bg-primary/10 border border-primary/30">
                        {currentMode.project}
                      </span>
                    </div>
                    <p className="font-mono text-xs text-muted-foreground leading-relaxed">
                      {currentMode.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Primary & Secondary CTAs + Compact Utilities */}
            <motion.div
              {...getEntrance(0.28)}
              className="flex flex-col sm:flex-row sm:items-center gap-4 mb-7 w-full"
            >
              <div className="flex flex-wrap items-center gap-3">
                <MagneticButton distance={0.15} maxOffset={5}>
                  <Link href="/projects" className="btn-primary group">
                    <span>Explore Projects</span>
                    <ArrowUpRight
                      size={15}
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </MagneticButton>

                <MagneticButton distance={0.15} maxOffset={5}>
                  <Link href="/contact" className="btn-secondary group">
                    <span>Contact Me</span>
                  </Link>
                </MagneticButton>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:pl-2 sm:border-l sm:border-border">
                <Link
                  href="/about#skills"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-foreground font-mono text-[11px] uppercase tracking-wider transition-all"
                >
                  <Cpu size={12} className="text-primary" />
                  <span>Skills</span>
                </Link>

                <button
                  type="button"
                  onClick={() => setIsResumeOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-foreground font-mono text-[11px] uppercase tracking-wider transition-all cursor-pointer"
                >
                  <FileText size={12} />
                  <span>Resume</span>
                </button>

                <button
                  type="button"
                  onClick={handleOpenTerminal}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-foreground font-mono text-[11px] uppercase tracking-wider transition-all cursor-pointer"
                  title="Open Developer Terminal (~)"
                >
                  <Terminal size={12} className="text-primary" />
                  <span>CLI</span>
                </button>
              </div>
            </motion.div>

            {/* Editorial Social Links */}
            <motion.div
              {...getEntrance(0.34)}
              className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-muted-foreground pt-4 border-t border-border w-full max-w-xl"
            >
              <a
                href="https://github.com/TrikamDevasi"
                target="_blank"
                rel="noopener noreferrer"
                className="link-grow hover:text-foreground"
              >
                GitHub ↗
              </a>
              <span className="text-subtle-foreground" aria-hidden="true">/</span>
              <a
                href="https://leetcode.com/u/TrikamDevasi/"
                target="_blank"
                rel="noopener noreferrer"
                className="link-grow hover:text-foreground"
              >
                LeetCode ↗
              </a>
              <span className="text-subtle-foreground" aria-hidden="true">/</span>
              <a
                href="https://www.linkedin.com/in/trikam-devasi/"
                target="_blank"
                rel="noopener noreferrer"
                className="link-grow hover:text-foreground"
              >
                LinkedIn ↗
              </a>
              <span className="text-subtle-foreground" aria-hidden="true">/</span>
              <a
                href="https://x.com/TrikamDevasi16"
                target="_blank"
                rel="noopener noreferrer"
                className="link-grow hover:text-foreground"
              >
                X ↗
              </a>
            </motion.div>
          </div>

          {/* Right Column: Editorial Workspace Portrait (rendered immediately for fast LCP) */}
          <div className="flex flex-col items-center lg:items-end justify-center lg:col-span-6">
            <figure className="w-full max-w-[640px] lg:max-w-none m-0">
              <div className="rounded-lg overflow-hidden border border-foreground/75 bg-surface-elevated shadow-hard-sm">
                {/* Editorial Frame Header */}
                <div className="px-3.5 py-2.5 border-b border-border flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground truncate">
                      WORKSPACE · 01
                    </span>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground shrink-0">
                    AHMEDABAD, IN
                  </span>
                </div>

                {/* Editorial Passe-Partout Mat & 16:9 Landscape Composition */}
                <div className="p-2 sm:p-2.5 bg-surface/65">
                  <div className="relative w-full aspect-video overflow-hidden rounded-[4px] border border-foreground/20 bg-surface">
                    <Image
                      src="/hero-portrait.jpg"
                      alt="Trikam Devasi at his engineering desk with laptop and computer science books"
                      width={1672}
                      height={941}
                      quality={95}
                      priority
                      sizes="(max-width: 1023px) 92vw, 660px"
                      className="w-full h-full object-cover object-center block"
                    />
                  </div>
                </div>

                {/* Editorial Nameplate Plinth */}
                <figcaption className="px-3.5 py-3 border-t border-border bg-surface-elevated flex items-center justify-between gap-2.5">
                  <div className="min-w-0">
                    <span className="block font-serif italic text-base sm:text-lg font-medium text-foreground leading-tight">
                      Trikam Devasi
                    </span>
                    <span className="block font-mono text-[10px] text-muted-foreground mt-1">
                      Full-Stack Developer
                    </span>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-primary px-2.5 py-1 rounded border border-primary/35 bg-primary/10 shrink-0 whitespace-nowrap">
                    B.Tech CSE · &apos;29
                  </span>
                </figcaption>
              </div>

              <div className="mt-3.5 flex items-center justify-between gap-2 text-[10px] lg:text-[11px] font-mono uppercase tracking-[0.08em] text-muted-foreground px-0.5">
                <span className="whitespace-nowrap">Swaminarayan Univ.</span>
                <span className="whitespace-nowrap">Next.js · Node · Systems</span>
              </div>
            </figure>
          </div>
        </div>
      </div>

      {/* Verified Metrics Strip */}
      <HeroStatsStrip />

      {/* Live Project Highlights Strip */}
      <div className="w-full max-w-[1400px] mx-auto mt-6">
        <div className="flex items-center rounded-xl border border-border bg-surface/90 overflow-hidden">
          <div className="shrink-0 px-4 py-3 bg-surface-elevated border-r border-border font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-primary flex items-center gap-2 z-10">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
            <span className="hidden sm:inline">RECENT BUILDS</span>
            <span className="sm:hidden">LIVE</span>
          </div>

          <div className="relative flex-1 overflow-hidden py-3">
            <div className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-surface to-transparent z-10" />
            <div className="groww-ticker-track font-mono text-xs text-muted-foreground">
              {[0, 1].map((dup) => (
                <div key={dup} className="inline-flex items-center">
                  <Link href="/projects" className="groww-ticker-link hover:text-foreground px-4">
                    PriceIQ · React + Express + Redis + FastAPI/PyTorch
                  </Link>
                  <span className="text-primary" aria-hidden="true">·</span>
                  <Link href="/projects" className="groww-ticker-link hover:text-foreground px-4">
                    Ryyvora AI · Next.js + Express 5 + MongoDB (SIH 2026)
                  </Link>
                  <span className="text-primary" aria-hidden="true">·</span>
                  <Link href="/projects" className="groww-ticker-link hover:text-foreground px-4">
                    AgentTrio · 3-Agent TypeScript Event Planner
                  </Link>
                  <span className="text-primary" aria-hidden="true">·</span>
                  <Link href="/projects" className="groww-ticker-link hover:text-foreground px-4">
                    Kanso Market · Next.js + jose HttpOnly Auth + MongoDB
                  </Link>
                  <span className="text-primary" aria-hidden="true">·</span>
                  <Link href="/hackathons" className="groww-ticker-link hover:text-foreground px-4">
                    SU Hackathon 2026 · 3rd Place Overall (50+ Teams)
                  </Link>
                  <span className="text-primary" aria-hidden="true">·</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {isResumeOpen && (
        <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
      )}
    </section>
  );
};

export default HeroSection;
