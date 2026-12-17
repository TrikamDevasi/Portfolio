"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EASING, DURATION } from "@/lib/motion";

interface SectionWrapperProps {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  sectionIndex?: number;
}

const sectionNumberMap: Record<string, string> = {
  about: "01 / ABOUT",
  skills: "02 / CAPABILITIES",
  projects: "03 / SELECTED WORK",
  hackathons: "04 / COMPETITIVE SPRINTS",
  achievements: "05 / MILESTONES",
  certifications: "06 / CREDENTIALS",
  figma: "07 / UI & UX LAB",
  github: "08 / TELEMETRY",
  contact: "09 / CONTACT",
};

const SectionWrapper = ({ id, title, subtitle, children, sectionIndex }: SectionWrapperProps) => {
  const shouldReduceMotion = useReducedMotion();
  const sectionLabel =
    sectionNumberMap[id] ||
    (sectionIndex ? `0${sectionIndex} / ${id.toUpperCase()}` : id.toUpperCase());

  return (
    <motion.section
      id={id}
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
      whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: shouldReduceMotion ? DURATION.fast : DURATION.medium,
        ease: EASING.easeOut,
      }}
      className="section-padding scroll-mt-20 relative border-b border-border/60"
    >
      <div className="w-full mx-auto max-w-[1400px] relative z-10">
        <div className="mb-10 md:mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-6 border-b border-border">
          <div>
            {/* Editorial Section Eyebrow */}
            <div className="flex items-center gap-3 mb-2.5">
              <div className="section-accent-line" />
              <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-primary">
                {sectionLabel}
              </span>
            </div>

            {/* Editorial Headline */}
            <div className="overflow-hidden pb-2 -mb-2">
              <motion.h2
                initial={shouldReduceMotion ? { opacity: 0 } : { y: "100%", opacity: 0 }}
                whileInView={shouldReduceMotion ? { opacity: 1 } : { y: "0%", opacity: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: shouldReduceMotion ? DURATION.fast : DURATION.slow,
                  ease: EASING.easeOut,
                  delay: shouldReduceMotion ? 0 : 0.06,
                }}
                className="text-3xl sm:text-4xl lg:text-[2.75rem] font-tight font-extrabold tracking-[-0.03em] leading-[1.18] text-foreground"
              >
                {title}
              </motion.h2>
            </div>
          </div>

          {subtitle && (
            <motion.p
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: DURATION.normal, delay: 0.1 }}
              className="text-sm font-serif italic text-muted-foreground max-w-md md:text-right"
            >
              {subtitle}
            </motion.p>
          )}
        </div>

        {children}
      </div>
    </motion.section>
  );
};

export default SectionWrapper;
