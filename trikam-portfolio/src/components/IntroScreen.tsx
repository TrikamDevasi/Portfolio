"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { playClickSound } from "@/lib/audio";

interface IntroScreenProps {
  onComplete: () => void;
}

const BOOT_PHASES = [
  "INITIALIZING EDITORIAL SHELL",
  "MOUNTING PROJECT CHAMBERS",
  "CALIBRATING TELEMETRY",
  "READY // EDITION 2026",
];

export const IntroScreen = ({ onComplete }: IntroScreenProps) => {
  const shouldReduceMotion = useReducedMotion();
  const [isExiting, setIsExiting] = useState(false);
  const [progress, setProgress] = useState(0);
  const finishedRef = useRef(false);

  const handleFinish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    try {
      sessionStorage.setItem("hasSeenIntro", "true");
    } catch {
      // Ignore sessionStorage errors
    }
    onComplete();
  }, [onComplete]);

  const startExit = useCallback(() => {
    if (isExiting || finishedRef.current) return;
    playClickSound(1000, 0.035);
    setIsExiting(true);
    const exitDuration = shouldReduceMotion ? 220 : 620;
    setTimeout(() => {
      handleFinish();
    }, exitDuration);
  }, [isExiting, shouldReduceMotion, handleFinish]);

  // Smooth 0 -> 100% counter
  useEffect(() => {
    if (shouldReduceMotion) {
      setProgress(100);
      const t = setTimeout(startExit, 600);
      return () => clearTimeout(t);
    }

    const totalMs = 1950;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / totalMs);
      // Ease-out cubic progression
      const eased = 1 - Math.pow(1 - ratio, 3);
      const val = Math.round(eased * 100);
      setProgress(val);

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => startExit(), 260);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [shouldReduceMotion, startExit]);

  // Keyboard dismiss
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === " " || e.key === "Enter") {
        startExit();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [startExit]);

  const phaseIndex = Math.min(
    BOOT_PHASES.length - 1,
    Math.floor((progress / 100) * BOOT_PHASES.length)
  );

  return (
    <motion.div
      role="status"
      aria-label="Trikam Devasi Portfolio Introduction"
      initial={{ y: 0, opacity: 1, clipPath: "ellipse(150% 150% at 50% 50%)" }}
      animate={
        isExiting
          ? shouldReduceMotion
            ? { opacity: 0 }
            : {
                y: "-100%",
                clipPath: "ellipse(100% 85% at 50% 0%)",
              }
          : { y: 0, opacity: 1, clipPath: "ellipse(150% 150% at 50% 50%)" }
      }
      exit={{ opacity: 0, transition: { duration: 0.1 } }}
      transition={{
        duration: shouldReduceMotion ? 0.22 : 0.6,
        ease: [0.16, 1, 0.3, 1],
      }}
      onClick={startExit}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#111111] text-[#F6F3EE] select-none overflow-hidden font-sans p-6 sm:p-10 md:p-14 cursor-pointer"
    >
      {/* Warm Radial Glow + Subtle Archival Frame */}
      <div
        className="absolute -top-32 left-1/3 w-[580px] h-[440px] rounded-full bg-primary/[0.09] blur-[140px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-4 sm:inset-7 md:inset-10 border border-[#F6F3EE]/[0.09] pointer-events-none"
        aria-hidden="true"
      >
        <span className="absolute -top-[6px] -left-[5px] text-[10px] text-primary/70 font-mono leading-none">+</span>
        <span className="absolute -top-[6px] -right-[5px] text-[10px] text-primary/70 font-mono leading-none">+</span>
        <span className="absolute -bottom-[6px] -left-[5px] text-[10px] text-primary/70 font-mono leading-none">+</span>
        <span className="absolute -bottom-[6px] -right-[5px] text-[10px] text-primary/70 font-mono leading-none">+</span>
      </div>

      {/* TOP BAR */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={isExiting ? { opacity: 0 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.1 }}
        className="relative z-10 flex items-start justify-between text-xs font-mono text-[#B2ACA7] tracking-wider uppercase"
      >
        <div className="flex flex-col gap-0.5">
          <span className="font-semibold text-[#F6F3EE] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            TRIKAM DEVASI
          </span>
          <span className="text-[10px] sm:text-[11px] text-[#86807B]">
            PORTFOLIO // EDITION 2026
          </span>
        </div>

        <div className="hidden sm:flex flex-col items-end text-right gap-0.5">
          <span>AHMEDABAD, IN</span>
          <span className="text-[10px] text-[#86807B]">23.02° N, 72.57° E</span>
        </div>
      </motion.div>

      {/* CENTER: Oversized Editorial Masthead + Progress Counter */}
      <div className="relative z-10 my-auto w-full max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 items-end gap-8 py-4">
        <div className="md:col-span-8">
          <div className="overflow-hidden leading-[0.88]">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { y: "105%", opacity: 0 }}
              animate={
                isExiting
                  ? { y: -24, opacity: 0 }
                  : { y: 0, opacity: 1 }
              }
              transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-tight font-extrabold tracking-[-0.04em] text-[#F6F3EE] text-[clamp(3rem,10vw,7rem)] uppercase"
            >
              TRIKAM
            </motion.div>
          </div>

          <div className="overflow-hidden leading-[0.95] mt-1">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { y: "105%", opacity: 0 }}
              animate={
                isExiting
                  ? { y: -24, opacity: 0 }
                  : { y: 0, opacity: 1 }
              }
              transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif italic font-normal tracking-[-0.02em] text-primary text-[clamp(3rem,10vw,7rem)] sm:pl-10"
            >
              Devasi.
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isExiting ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.35 }}
            className="mt-5 text-[11px] sm:text-xs font-mono tracking-[0.22em] uppercase text-[#B2ACA7]"
          >
            FULL-STACK SYSTEMS · REAL-TIME ENGINES · AI PIPELINES
          </motion.p>
        </div>

        {/* Right: Large Serif Percentage Readout */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isExiting ? { opacity: 0 } : { opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="md:col-span-4 flex flex-col md:items-end"
        >
          <div className="font-serif italic text-6xl sm:text-7xl lg:text-8xl text-[#F6F3EE] leading-none tabular-nums">
            {String(progress).padStart(2, "0")}
            <span className="text-primary text-3xl sm:text-4xl ml-1">%</span>
          </div>
          <span className="mt-2 font-mono text-[10px] tracking-[0.18em] uppercase text-primary">
            {BOOT_PHASES[phaseIndex]}
          </span>
        </motion.div>
      </div>

      {/* BOTTOM BAR: Progress Rule + Skip/Enter */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isExiting ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.25 }}
        className="relative z-10 space-y-4"
      >
        {/* Hairline Progress Track */}
        <div className="w-full h-[2px] bg-[#363230] rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-[width] duration-75 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/trikam-devasi-profile.jpg"
              alt="Trikam Devasi"
              width={36}
              height={36}
              className="w-9 h-9 rounded-full object-cover grayscale contrast-125 border border-[#F6F3EE]/20"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <span className="font-script text-xl text-[#F6F3EE]/90 leading-none">
              Trikam Devasi
            </span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              startExit();
            }}
            className="btn-secondary !py-2 !px-4 !text-[11px]"
          >
            <span>Enter</span>
            <span className="text-primary">→</span>
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default IntroScreen;
