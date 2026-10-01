import { useState } from "react";
import { ChevronRight, FileText, Terminal, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { EASING, DURATION } from "@/lib/motion";
import ResumeModal from "./ResumeModal";
import MagneticButton from "./MagneticButton";
import HeroStatsStrip from "./HeroStatsStrip";
import { playClickSound } from "@/lib/audio";

const HeroSection = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  // Multi-tier scroll parallax
  const bgTypoParallaxY = useTransform(scrollY, [0, 500], [0, -28]);
  const gridParallaxY = useTransform(scrollY, [0, 500], [0, 8]);
  const typoParallaxY = useTransform(scrollY, [0, 500], [0, 10]);
  const imageParallaxY = useTransform(scrollY, [0, 500], [0, 15]);
  const metaParallaxY = useTransform(scrollY, [0, 500], [0, 20]);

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

  return (
    <section className="relative pt-20 pb-8 sm:pt-24 sm:pb-10 lg:pt-24 lg:pb-12 px-6 md:px-12 overflow-hidden">
      {/* ── BACKGROUND TYPOGRAPHIC DEPTH LAYER ── */}
      <motion.div
        style={shouldReduceMotion ? {} : { y: bgTypoParallaxY }}
        aria-hidden="true"
        className="absolute -top-16 left-[-2%] text-[150px] sm:text-[200px] lg:text-[280px] xl:text-[360px] font-black tracking-tighter text-foreground/[0.04] select-none pointer-events-none uppercase whitespace-nowrap -z-10 leading-none"
      >
        FULL-STACK
      </motion.div>

      {/* ── AMBIENT BACKGROUND & TECHNICAL GRID ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        {/* Ambient Subtle Moving Emerald Light */}
        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  x: [0, 40, -25, 0],
                  y: [0, -30, 25, 0],
                }
          }
          transition={{
            duration: 26,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-32 -left-20 w-[600px] h-[600px] sm:w-[880px] sm:h-[880px] rounded-full bg-emerald-500/[0.12] blur-[150px] pointer-events-none"
        />

        {/* Secondary Soft Neutral Light Orb */}
        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  x: [0, -30, 30, 0],
                  y: [0, 35, -25, 0],
                }
          }
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/2 -right-32 w-[600px] h-[600px] rounded-full bg-indigo-500/[0.08] blur-[130px] pointer-events-none"
        />

        {/* Technical Grid (1px lines at 0.08 opacity) with subtle scroll drift */}
        <motion.div
          style={shouldReduceMotion ? {} : { y: gridParallaxY }}
          className="absolute inset-0 [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] bg-[size:44px_44px] text-foreground/[0.08] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none"
        />

        {/* Subtle Film Grain / Noise Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay [background-image:radial-gradient(rgba(255,255,255,0.1)_1px,transparent_0)] [background-size:3px_3px]"
        />

        {/* Subtle Floating Technical Metadata Nodes with continuous oscillation */}
        <motion.div
          aria-hidden="true"
          animate={shouldReduceMotion ? {} : { y: [-8, 8, -8] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-28 right-24 hidden lg:block text-[11px] font-mono font-medium text-foreground/[0.22] tracking-widest select-none pointer-events-none border border-border/40 px-2.5 py-1 rounded bg-surface/30 backdrop-blur-sm"
        >
          [01] ARCHITECTURE
        </motion.div>
        <motion.div
          aria-hidden="true"
          animate={shouldReduceMotion ? {} : { y: [8, -8, 8] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-16 left-12 hidden lg:block text-[10px] font-mono text-foreground/[0.22] tracking-widest select-none pointer-events-none border border-border/40 px-2.5 py-1 rounded bg-surface/30 backdrop-blur-sm"
        >
          REACT · NODE · TS · AI
        </motion.div>
      </div>

      <div className="w-full max-w-[1400px] mx-auto relative z-10 mb-10 sm:mb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-10 lg:gap-12">

          {/* ── Left Column: Editorial Identity & Oversized Typography (~58%) ── */}
          <motion.div
            style={shouldReduceMotion ? {} : { y: typoParallaxY }}
            className="flex flex-col items-start text-left md:col-span-7 max-w-[640px]"
          >
            {/* Signature Technical Label with Status Pill */}
            <motion.div
              {...getEntrance(0.05)}
              className="flex flex-wrap items-center gap-2.5 mb-3"
            >
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[11px] font-mono font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
                <span>Available for Internships · Summer/Fall 2026</span>
              </div>
              <span className="text-border text-xs hidden sm:inline">/</span>
              <span className="text-xs font-mono text-muted-foreground/80 hidden sm:inline">Ahmedabad, IN</span>
            </motion.div>

            {/* Oversized Solid Typographic Centerpiece with Staggered Offset */}
            <div className="overflow-hidden mb-3 w-full">
              <motion.div
                initial={shouldReduceMotion ? { opacity: 0 } : { y: "100%", opacity: 0 }}
                animate={shouldReduceMotion ? { opacity: 1 } : { y: "0%", opacity: 1 }}
                transition={{
                  duration: shouldReduceMotion ? DURATION.fast : DURATION.cinematic,
                  ease: EASING.easeOut,
                  delay: shouldReduceMotion ? 0 : 0.1,
                }}
                className="flex flex-col"
              >
                <h1
                  data-cursor="text"
                  className="text-6xl sm:text-8xl lg:text-9xl xl:text-[130px] font-extrabold tracking-tight text-foreground leading-[0.92] uppercase transition-all duration-300 hover:text-primary hover:drop-shadow-[0_0_30px_rgba(16,185,129,0.4)] cursor-default"
                >
                  TRIKAM
                </h1>
                <h1
                  data-cursor="text"
                  className="text-6xl sm:text-8xl lg:text-9xl xl:text-[130px] font-extrabold tracking-tight text-foreground leading-[0.92] uppercase sm:pl-10 lg:pl-16 transition-all duration-300 hover:text-indigo-400 hover:drop-shadow-[0_0_30px_rgba(99,102,241,0.4)] cursor-default"
                >
                  DEVASI
                </h1>
              </motion.div>
            </div>

            {/* Role Subtitle */}
            <motion.p
              {...getEntrance(0.22)}
              className="text-base sm:text-lg font-semibold text-muted-foreground mb-3 tracking-tight transition-colors duration-300 hover:text-foreground cursor-default"
            >
              Full-Stack Developer &amp; B.Tech CSE Student
            </motion.p>

            {/* Concise Bio */}
            <motion.p
              {...getEntrance(0.32)}
              className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4 max-w-lg"
            >
              I build practical, resilient web software connecting well-crafted React interfaces
              with scalable Node.js backends, Redis queues, and real-time event engines.
            </motion.p>

            {/* Separated Tech Stack Row */}
            <motion.div
              {...getEntrance(0.42)}
              className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-muted-foreground/90 mb-6"
            >
              <span>React</span>
              <span className="text-border" aria-hidden="true">·</span>
              <span>Next.js</span>
              <span className="text-border" aria-hidden="true">·</span>
              <span>Node.js</span>
              <span className="text-border" aria-hidden="true">·</span>
              <span>TypeScript</span>
              <span className="text-border" aria-hidden="true">·</span>
              <span>MongoDB</span>
              <span className="text-border" aria-hidden="true">·</span>
              <span>WebSockets</span>
              <span className="text-border" aria-hidden="true">·</span>
              <span>Redis</span>
            </motion.div>

            {/* Action CTAs with Magnetic Effect */}
            <motion.div
              {...getEntrance(0.52)}
              className="flex flex-wrap items-center gap-3 mb-6"
            >
              <MagneticButton distance={0.25} maxOffset={8}>
                <Link
                  to="/projects"
                  onClick={() => playClickSound(1000, 0.03)}
                  className="group btn-primary active:scale-[0.98] shadow-sm inline-flex items-center gap-2"
                >
                  <span>View Projects</span>
                  <ChevronRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-1.5"
                  />
                </Link>
              </MagneticButton>

              <MagneticButton distance={0.25} maxOffset={8}>
                <button
                  onClick={() => {
                    playClickSound(1000, 0.04);
                    setIsResumeOpen(true);
                  }}
                  className="group btn-secondary active:scale-[0.98] inline-flex items-center gap-2"
                >
                  <FileText
                    size={15}
                    className="transition-transform duration-200 group-hover:-translate-y-0.5"
                  />
                  <span>Resume</span>
                </button>
              </MagneticButton>

              <MagneticButton distance={0.25} maxOffset={8}>
                <button
                  onClick={handleOpenTerminal}
                  className="group btn-secondary active:scale-[0.98] inline-flex items-center gap-2 font-mono text-xs text-muted-foreground hover:text-emerald-400"
                  title="Launch Interactive Terminal (~)"
                >
                  <Terminal size={14} className="text-emerald-400" />
                  <span>Dev CLI</span>
                </button>
              </MagneticButton>
            </motion.div>

            {/* Social Links & Location */}
            <motion.div
              {...getEntrance(0.62)}
              className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted-foreground pt-4 border-t border-border/40 w-full"
            >
              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/TrikamDevasi"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playClickSound(950, 0.02)}
                  className="hover:text-foreground transition-all duration-200 hover:-translate-y-[3px] hover:scale-105 active:scale-95 font-medium inline-block"
                  aria-label="GitHub Profile"
                >
                  GitHub
                </a>
                <span className="text-border" aria-hidden="true">·</span>
                <a
                  href="https://leetcode.com/u/TrikamDevasi/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playClickSound(950, 0.02)}
                  className="hover:text-foreground transition-all duration-200 hover:-translate-y-[3px] hover:scale-105 active:scale-95 font-medium inline-block"
                  aria-label="LeetCode Profile"
                >
                  LeetCode
                </a>
                <span className="text-border" aria-hidden="true">·</span>
                <a
                  href="https://www.linkedin.com/in/trikam-devasi/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playClickSound(950, 0.02)}
                  className="hover:text-foreground transition-all duration-200 hover:-translate-y-[3px] hover:scale-105 active:scale-95 font-medium inline-block"
                  aria-label="LinkedIn Profile"
                >
                  LinkedIn
                </a>
                <span className="text-border" aria-hidden="true">·</span>
                <a
                  href="https://x.com/TrikamDevasi16"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playClickSound(950, 0.02)}
                  className="hover:text-foreground transition-all duration-200 hover:-translate-y-[3px] hover:scale-105 active:scale-95 font-medium inline-block"
                  aria-label="Twitter / X Profile"
                >
                  X
                </a>
              </div>
              <span className="text-border hidden sm:inline" aria-hidden="true">·</span>
              <span className="text-muted-foreground/80">
                Based in Ahmedabad, India
              </span>
            </motion.div>
          </motion.div>

          {/* ── Right Column: Physical Layered Editorial Portrait (~42%) ── */}
          <motion.div
            style={shouldReduceMotion ? {} : { y: imageParallaxY }}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
            transition={{
              duration: shouldReduceMotion ? DURATION.fast : DURATION.slow,
              ease: EASING.easeOut,
              delay: shouldReduceMotion ? 0 : 0.25,
            }}
            className="flex flex-col items-center md:items-end justify-center md:col-span-5"
          >
            {/* Multi-layered Physical Depth Stack */}
            <div className="relative group" data-cursor="image">
              {/* Layer 1: Dark surface offset backing */}
              <div
                aria-hidden="true"
                className="absolute -inset-2.5 rounded-2xl bg-surface-elevated/80 border border-border translate-x-2.5 translate-y-2.5 -z-20 transition-transform duration-300 group-hover:translate-x-3.5 group-hover:translate-y-3.5"
              />
              {/* Layer 2: Subtle emerald translucent accent frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-2xl bg-emerald-500/[0.08] border border-emerald-500/20 -z-10 transition-all duration-300 group-hover:border-emerald-500/35"
              />
              {/* Layer 3: Image Container */}
              <motion.div
                whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-[380px] lg:h-[380px] xl:w-[440px] xl:h-[440px] rounded-xl overflow-hidden border border-border hover:border-border-hover bg-surface shadow-2xl cursor-pointer"
              >
                <img
                  src="/trikam-devasi-profile.jpg"
                  alt="Trikam Devasi"
                  width={400}
                  height={400}
                  loading="eager"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover object-center transition-all duration-500 ease-out group-hover:scale-105 group-hover:opacity-0"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = "https://github.com/TrikamDevasi.png?size=400";
                  }}
                />
                <img
                  src="/profile-hover.png"
                  alt="Trikam Devasi Hover"
                  width={400}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover object-center transition-all duration-500 ease-out opacity-0 scale-95 group-hover:scale-105 group-hover:opacity-100"
                />
              </motion.div>
              {/* Layer 4: Micro-metadata tag badge */}
              <div className="absolute -bottom-3 -right-3 z-10 hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-elevated border border-border shadow-md text-[10px] font-mono text-muted-foreground uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                <span>Identity // 2026</span>
              </div>
            </div>

            {/* University & Degree Details */}
            <div className="mt-6 flex items-center justify-between text-xs font-mono text-muted-foreground/80 w-64 sm:w-72 lg:w-[380px] xl:w-[440px] px-1">
              <span>Swaminarayan University</span>
              <span>B.Tech CSE · 2025–2029</span>
            </div>
          </motion.div>

        </div>
      </div>

      {/* ── Impact Stats Strip ── */}
      <HeroStatsStrip />

      {/* ── Vertical Editorial Scroll Indicator (Right Edge) ── */}
      <motion.div
        style={shouldReduceMotion ? {} : { y: metaParallaxY }}
        className="hidden xl:flex flex-col items-center gap-3 absolute right-6 bottom-10 z-20 pointer-events-none select-none text-[10px] font-mono text-muted-foreground/70 uppercase tracking-widest"
      >
        <span>01</span>
        <div className="w-px h-12 bg-border relative overflow-hidden">
          <motion.div
            animate={shouldReduceMotion ? {} : { y: [-48, 48] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
            className="w-full h-1/2 bg-primary"
          />
        </div>
        <span className="[writing-mode:vertical-lr] tracking-widest text-[9px]">SCROLL</span>
      </motion.div>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </section>
  );
};

export default HeroSection;
