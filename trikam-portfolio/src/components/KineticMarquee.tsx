"use client";

import { motion, useReducedMotion } from "framer-motion";

const ROW_ONE = [
  { text: "FULL-STACK SYSTEMS", serif: false },
  { text: "Real-Time WebSockets", serif: true },
  { text: "REDIS QUEUES", serif: false },
  { text: "AI Pipelines", serif: true },
  { text: "NEXT.JS & REACT", serif: false },
  { text: "System Architecture", serif: true },
];

const ROW_TWO = [
  { text: "NODE.JS & EXPRESS", serif: false },
  { text: "SU Hackathon 3rd Place", serif: true },
  { text: "250+ LEETCODE", serif: false },
  { text: "MongoDB & PostgreSQL", serif: true },
  { text: "DOCKER COMPOSE", serif: false },
  { text: "TypeScript Strict", serif: true },
];

const KineticMarquee = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative overflow-hidden border-y border-border bg-surface/60 py-4 sm:py-5 select-none group">
      {/* Edge Fade Masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-background to-transparent z-10" />

      {/* Row 1 */}
      <div className="flex overflow-hidden mb-2">
        <motion.div
          animate={shouldReduceMotion ? {} : { x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="flex shrink-0 items-center gap-6 sm:gap-10 pr-6 sm:pr-10 marquee-track group-hover:[animation-play-state:paused]"
        >
          {[...ROW_ONE, ...ROW_ONE].map((item, i) => (
            <div key={i} className="flex items-center gap-6 sm:gap-10">
              <span
                className={`text-lg sm:text-2xl tracking-tight transition-colors duration-200 hover:text-primary ${
                  item.serif
                    ? "font-serif italic text-primary/90 font-normal"
                    : "font-tight font-bold text-foreground/85 uppercase"
                }`}
              >
                {item.text}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary/60" aria-hidden="true" />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Row 2 (Reverse) */}
      <div className="flex overflow-hidden">
        <motion.div
          animate={shouldReduceMotion ? {} : { x: ["-50%", "0%"] }}
          transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
          className="flex shrink-0 items-center gap-6 sm:gap-10 pr-6 sm:pr-10 marquee-track"
        >
          {[...ROW_TWO, ...ROW_TWO].map((item, i) => (
            <div key={i} className="flex items-center gap-6 sm:gap-10">
              <span
                className={`text-xs sm:text-sm tracking-[0.14em] transition-colors duration-200 hover:text-foreground ${
                  item.serif
                    ? "font-serif italic text-muted-foreground text-base sm:text-lg tracking-normal"
                    : "font-mono text-muted-foreground uppercase"
                }`}
              >
                {item.text}
              </span>
              <span className="text-subtle-foreground font-mono text-xs" aria-hidden="true">
                /
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default KineticMarquee;
