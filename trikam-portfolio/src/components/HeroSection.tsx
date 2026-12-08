import { useState, useRef, MouseEvent } from "react";
import { ArrowUpRight, FileText, Terminal, Layers, Cpu, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import { EASING, DURATION } from "@/lib/motion";
import ResumeModal from "./ResumeModal";
import MagneticButton from "./MagneticButton";
import HeroStatsStrip from "./HeroStatsStrip";
import ScrambleText from "./ScrambleText";
import { playClickSound } from "@/lib/audio";

const FOCUS_MODES = [
  {
    id: "ai",
    label: "01 · AI Pipelines",
    icon: Cpu,
    headline: "Async LLM Evaluation",
    detail: "Next.js → Express Gateway → Redis Queue → OpenAI Worker → MongoDB",
    project: "SkillSense AI · 3rd @ SU Hackathon",
  },
  {
    id: "realtime",
    label: "02 · Real-Time",
    icon: Zap,
    headline: "Sub-50ms WebSocket Rooms",
    detail: "React Canvas → Socket.io Namespaces → Authoritative State Machine",
    project: "Game Hub · Multiplayer Engine",
  },
  {
    id: "fullstack",
    label: "03 · Full-Stack",
    icon: Layers,
    headline: "Resilient Data & Auth",
    detail: "PostgreSQL / MongoDB Schemas · JWT / OAuth 2.0 · Docker Compose",
    project: "Expense Manager & Tic Tech Toe",
  },
] as const;

const HeroSection = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [activeFocus, setActiveFocus] = useState<string>("ai");
  const [altPortrait, setAltPortrait] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const typoParallaxY = useTransform(scrollY, [0, 500], [0, 12]);
  const imageParallaxY = useTransform(scrollY, [0, 500], [0, 18]);

  // 3D Tilt for Portrait
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [7, -7]), { stiffness: 240, damping: 24 });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-8, 8]), { stiffness: 240, damping: 24 });

  const handlePortraitMove = (e: MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handlePortraitLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const getEntrance = (delay: number) => ({
    initial: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 },
    animate: shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 },
    transition: {
      duration: shouldReduceMotion ? DURATION.fast : DURATION.medium,
      ease: EASING.easeOut,
      delay: shouldReduceMotion ? 0 : delay,
    },
  });

  const handleOpenTerminal = () => {
    playClickSound(600, 0.05);
    window.dispatchEvent(new CustomEvent("trikam-open-terminal"));
  };

  const currentMode = FOCUS_MODES.find((m) => m.id === activeFocus) || FOCUS_MODES[0];

  return (
    <section className="relative pt-28 pb-12 sm:pt-32 sm:pb-14 lg:pt-36 lg:pb-16 px-6 md:px-12 overflow-hidden">
      {/* ── ARCHIVAL GRAPH GRID (NO EXCESSIVE GLOW) ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10" aria-hidden="true">
        <div className="absolute inset-0 [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] bg-[size:48px_48px] text-foreground/[0.04] [mask-image:radial-gradient(ellipse_85%_70%_at_50%_35%,#000_65%,transparent_100%)]" />
      </div>

      <div className="w-full max-w-[1400px] mx-auto relative z-10 mb-12 sm:mb-16">
        <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-12 lg:gap-14">
          {/* ── Left Column: Editorial Masthead ── */}
          <motion.div
            style={shouldReduceMotion ? {} : { y: typoParallaxY }}
            className="flex flex-col items-start text-left md:col-span-7"
          >
            {/* Status Badge */}
            <motion.div
              {...getEntrance(0.05)}
              className="flex flex-wrap items-center gap-3 mb-4"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-border text-foreground text-[11px] font-mono font-medium shadow-hard-sm">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" aria-hidden="true" />
                <ScrambleText text="TRIKAM.DEV // ENGINEERING UNIVERSE" />
              </div>
              <span className="text-border font-mono text-xs hidden sm:inline">/</span>
              <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-muted-foreground hidden sm:inline">
                FULL-STACK DEVELOPER | SOFTWARE ENGINEERING ENTHUSIAST
              </span>
            </motion.div>

            {/* Oversized Editorial Typography */}
            <div className="overflow-hidden pb-3 mb-1 w-full">
              <motion.div
                initial={shouldReduceMotion ? { opacity: 0 } : { y: "100%", opacity: 0 }}
                animate={shouldReduceMotion ? { opacity: 1 } : { y: "0%", opacity: 1 }}
                transition={{
                  duration: shouldReduceMotion ? DURATION.fast : DURATION.cinematic,
                  ease: EASING.easeOut,
                  delay: shouldReduceMotion ? 0 : 0.1,
                }}
              >
                <h1 className="char-blur-in text-[3.2rem] sm:text-[4.8rem] lg:text-[5.8rem] xl:text-[6.8rem] font-tight font-extrabold tracking-[-0.035em] text-foreground leading-[0.92] uppercase">
                  TRIKAM
                  <span className="block font-serif italic font-normal normal-case tracking-[-0.02em] text-primary sm:pl-10 lg:pl-14 mt-1">
                    Devasi.
                  </span>
                </h1>
              </motion.div>
            </div>

            {/* Main Statement (Groww Staggered Word Blur-Focus) & Supporting Copy */}
            <motion.div {...getEntrance(0.18)} className="mb-5 space-y-1.5 max-w-xl">
              <p className="text-lg sm:text-xl font-serif italic text-foreground leading-snug">
                {["I", "turn", "complex", "problems", "into", "simple,", "functional", "software."].map(
                  (word, idx) => (
                    <span
                      key={idx}
                      className="groww-word mr-1.5"
                      style={{ animationDelay: `${idx * 0.14}s` }}
                    >
                      {word}
                    </span>
                  )
                )}
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Exploring the intersection of engineering, creativity, and technology.
              </p>
            </motion.div>

            {/* Interactive System Blueprint Switcher */}
            <motion.div {...getEntrance(0.24)} className="w-full max-w-xl mb-7">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                {FOCUS_MODES.map((mode) => {
                  const Icon = mode.icon;
                  const isActive = activeFocus === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => {
                        playClickSound(1050, 0.03);
                        setActiveFocus(mode.id);
                      }}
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
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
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

            {/* Three Interactive Exploration Paths + Utilities */}
            <motion.div
              {...getEntrance(0.38)}
              className="flex flex-wrap items-center gap-3 mb-7"
            >
              <MagneticButton distance={0.2} maxOffset={6}>
                <Link
                  to="/projects"
                  onClick={() => playClickSound(1000, 0.03)}
                  className="btn-primary group"
                >
                  <span>Explore My Work</span>
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </MagneticButton>

              <MagneticButton distance={0.2} maxOffset={6}>
                <Link
                  to="/workspace"
                  onClick={() => playClickSound(1000, 0.03)}
                  className="btn-secondary group"
                >
                  <Cpu size={14} className="text-primary" />
                  <span>Inspect My Skills</span>
                </Link>
              </MagneticButton>

              <MagneticButton distance={0.2} maxOffset={6}>
                <Link
                  to="/contact"
                  onClick={() => playClickSound(1000, 0.03)}
                  className="btn-secondary group"
                >
                  <span>Let&apos;s Connect</span>
                </Link>
              </MagneticButton>

              <button
                type="button"
                onClick={() => {
                  playClickSound(1000, 0.04);
                  setIsResumeOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-foreground font-mono text-[11px] uppercase tracking-wider transition-all cursor-pointer"
              >
                <FileText size={13} />
                <span>Resume</span>
              </button>

              <button
                type="button"
                onClick={handleOpenTerminal}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-foreground font-mono text-[11px] uppercase tracking-wider transition-all cursor-pointer"
                title="Launch Interactive Terminal (~)"
              >
                <Terminal size={13} className="text-primary" />
                <span>CLI</span>
              </button>
            </motion.div>

            {/* Editorial Social Ledger */}
            <motion.div
              {...getEntrance(0.46)}
              className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-muted-foreground pt-4 border-t border-border w-full max-w-xl"
            >
              <a
                href="https://github.com/TrikamDevasi"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClickSound(950, 0.02)}
                className="link-grow hover:text-foreground"
              >
                GitHub ↗
              </a>
              <span className="text-border" aria-hidden="true">/</span>
              <a
                href="https://leetcode.com/u/TrikamDevasi/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClickSound(950, 0.02)}
                className="link-grow hover:text-foreground"
              >
                LeetCode ↗
              </a>
              <span className="text-border" aria-hidden="true">/</span>
              <a
                href="https://www.linkedin.com/in/trikam-devasi/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClickSound(950, 0.02)}
                className="link-grow hover:text-foreground"
              >
                LinkedIn ↗
              </a>
              <span className="text-border" aria-hidden="true">/</span>
              <a
                href="https://x.com/TrikamDevasi16"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClickSound(950, 0.02)}
                className="link-grow hover:text-foreground"
              >
                X ↗
              </a>
            </motion.div>
          </motion.div>

          {/* ── Right Column: Interactive 3D Tilt Portrait ── */}
          <motion.div
            style={shouldReduceMotion ? {} : { y: imageParallaxY }}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
            transition={{
              duration: shouldReduceMotion ? DURATION.fast : DURATION.slow,
              ease: EASING.easeOut,
              delay: shouldReduceMotion ? 0 : 0.2,
            }}
            className="flex flex-col items-center md:items-end justify-center md:col-span-5"
          >
            <motion.div
              ref={cardRef}
              role="button"
              tabIndex={0}
              aria-label="Toggle studio portrait"
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              onClick={() => {
                playClickSound(1100, 0.035);
                setAltPortrait((prev) => !prev);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  playClickSound(1100, 0.035);
                  setAltPortrait((prev) => !prev);
                }
              }}
              style={
                shouldReduceMotion
                  ? {}
                  : { rotateX, rotateY, transformStyle: "preserve-3d", perspective: 1000 }
              }
              className="relative group cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl"
              data-cursor="image"
              title="Hover to tilt · Click to switch portrait"
            >
              {/* Hard Offset Backing */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-xl bg-surface-elevated border border-primary/60 translate-x-3 translate-y-3 -z-10 transition-transform duration-300 group-hover:translate-x-4 group-hover:translate-y-4"
              />

              {/* Portrait Frame */}
              <div className="relative w-64 h-72 sm:w-72 sm:h-80 lg:w-[360px] lg:h-[400px] xl:w-[400px] xl:h-[440px] rounded-xl overflow-hidden border border-foreground/80 bg-surface shadow-2xl">
                <img
                  src="/trikam-devasi-profile.jpg"
                  alt="Trikam Devasi"
                  width={400}
                  height={440}
                  loading="eager"
                  decoding="async"
                  className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-500 ease-out ${
                    altPortrait ? "opacity-0 scale-105" : "opacity-100 group-hover:scale-105"
                  }`}
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      "https://github.com/TrikamDevasi.png?size=400";
                  }}
                />
                <img
                  src="/profile-hover.png"
                  alt="Trikam Devasi Alternate"
                  width={400}
                  height={440}
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-500 ease-out ${
                    altPortrait ? "opacity-100 scale-105" : "opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-105"
                  }`}
                />

                {/* Top Interactive HUD Pill */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                  <span className="px-2.5 py-1 rounded-full bg-background/80 backdrop-blur-md border border-border font-mono text-[10px] uppercase tracking-widest text-foreground">
                    {altPortrait ? "MODE // STUDIO" : "MODE // LIVE"}
                  </span>
                  <span className="px-2 py-1 rounded-full bg-background/80 backdrop-blur-md border border-border font-mono text-[9px] uppercase tracking-wider text-primary">
                    Click to Flip
                  </span>
                </div>

                {/* Bottom Signature Bar */}
                <div className="absolute bottom-0 left-0 right-0 px-4 py-2.5 bg-surface/90 backdrop-blur-sm border-t border-border flex items-center justify-between">
                  <span className="font-script text-xl text-foreground leading-none">
                    Trikam Devasi
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                    FIG. 01 · 2026
                  </span>
                </div>
              </div>
            </motion.div>

            {/* University & Degree Caption */}
            <div className="mt-6 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.1em] text-muted-foreground w-64 sm:w-72 lg:w-[360px] xl:w-[400px] px-1">
              <span>Swaminarayan Univ.</span>
              <span>B.Tech CSE · 2025–29</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Architectural Impact Ledger ── */}
      <HeroStatsStrip />

      {/* ── Groww-Inspired Live Telemetry Ticker ── */}
      <div className="w-full max-w-[1400px] mx-auto mt-6">
        <div className="flex items-center rounded-xl border border-border bg-surface/90 overflow-hidden">
          <div className="shrink-0 px-4 py-3 bg-surface-elevated border-r border-border font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-primary flex items-center gap-2 z-10">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="hidden sm:inline">LIVE TELEMETRY</span>
            <span className="sm:hidden">LIVE</span>
          </div>

          <div className="relative flex-1 overflow-hidden py-3">
            <div className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-surface to-transparent z-10" />
            <div className="groww-ticker-track font-mono text-xs text-muted-foreground">
              {[0, 1].map((dup) => (
                <div key={dup} className="inline-flex items-center">
                  <Link to="/projects" className="groww-ticker-link hover:text-foreground px-4">
                    SkillSense AI · Next.js + Redis Queue + OpenAI
                  </Link>
                  <span className="text-primary">·</span>
                  <Link to="/projects" className="groww-ticker-link hover:text-foreground px-4">
                    Game Hub · Socket.io Multiplayer Rooms
                  </Link>
                  <span className="text-primary">·</span>
                  <Link to="/hackathons" className="groww-ticker-link hover:text-foreground px-4">
                    SU Hackathon 2026 · 3rd Place Overall (50+ Teams)
                  </Link>
                  <span className="text-primary">·</span>
                  <Link to="/api-lab" className="groww-ticker-link hover:text-foreground px-4">
                    Interactive API Lab · Live Vercel Endpoints
                  </Link>
                  <span className="text-primary">·</span>
                  <a
                    href="https://leetcode.com/u/TrikamDevasi/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="groww-ticker-link hover:text-foreground px-4"
                  >
                    LeetCode · 250+ Problems Solved in C++
                  </a>
                  <span className="text-primary">·</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </section>
  );
};

export default HeroSection;
