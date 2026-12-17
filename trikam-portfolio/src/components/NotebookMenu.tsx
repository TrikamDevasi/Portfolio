"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, FileText, Terminal, X } from "lucide-react";
import { playClickSound } from "@/lib/audio";

export interface NotebookNavItem {
  num: string;
  label: string;
  italic?: string;
  id: string;
  href: string;
  meta: string;
  summary: string;
  highlights: string[];
}

export const NOTEBOOK_ITEMS: NotebookNavItem[] = [
  {
    num: "00",
    label: "Home",
    italic: "Universe",
    id: "home",
    href: "/",
    meta: "HERO · LABS",
    summary: "TRIKAM.DEV masthead, interactive blueprint switcher, 3D portrait, and Engineering Universe chapters.",
    highlights: ["Live Stack Switcher", "3D Portrait Tilt", "Explorer Paths"],
  },
  {
    num: "01",
    label: "Project",
    italic: "X-Ray",
    id: "projects",
    href: "/projects",
    meta: "7 SYSTEMS · TRACE",
    summary: "Inspectable software systems with interactive architecture diagrams, animated request tracing, and engineering decisions.",
    highlights: ["SkillSense AI", "Request Journey", "Architecture Decisions"],
  },
  {
    num: "02",
    label: "API",
    italic: "Lab",
    id: "api-lab",
    href: "/api-lab",
    meta: "REST · LIVE + SANDBOX",
    summary: "Postman-style interactive endpoint explorer with validation, rate limiting, response timing, and live GitHub API.",
    highlights: ["GET /api/projects", "POST /api/contact", "Live GitHub API"],
  },
  {
    num: "03",
    label: "Incident",
    italic: "Room",
    id: "incidents",
    href: "/incidents",
    meta: "DEBUGGING · DIFFS",
    summary: "Real engineering postmortems covering Redis queues, Socket.io state sync, and Vercel SPA routing.",
    highlights: ["Root Cause Analysis", "Before/After Code", "Lessons"],
  },
  {
    num: "04",
    label: "Digital",
    italic: "Workspace",
    id: "workspace",
    href: "/workspace",
    meta: "4 WORKSTATION APPS",
    summary: "Tech Stack Explorer, Project Terminal, Developer Journal, and live cached GitHub Explorer.",
    highlights: ["Tech Stack", "Terminal CLI", "Developer Journal"],
  },
  {
    num: "05",
    label: "Decision",
    italic: "Engine",
    id: "decisions",
    href: "/decisions",
    meta: "TRADE-OFF SIMULATOR",
    summary: "Interactive system design simulator comparing databases, authentication, and application architecture.",
    highlights: ["Mongo vs Postgres", "Session vs JWT", "Monolith vs Microservices"],
  },
  {
    num: "06",
    label: "Behind",
    italic: "The Code",
    id: "about",
    href: "/about",
    meta: "STORY · HACKATHONS",
    summary: "B.Tech CSE journey, SU Hackathon 2026 (3rd Place), 250+ LeetCode solved, credentials, and direct contact.",
    highlights: ["Recruiter Mode", "Credentials", "Contact"],
  },
];

interface NotebookMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string;
  onNavigate: (id: string, href: string) => void;
  onOpenResume: () => void;
  onOpenTerminal: () => void;
}

const RINGS_COUNT = 12;

const NotebookMenu = ({
  isOpen,
  onClose,
  activeSection,
  onNavigate,
  onOpenResume,
  onOpenTerminal,
}: NotebookMenuProps) => {
  const shouldReduceMotion = useReducedMotion();
  const [hoveredItem, setHoveredItem] = useState<NotebookNavItem>(
    () => NOTEBOOK_ITEMS.find((i) => i.href === activeSection) || NOTEBOOK_ITEMS[0]
  );

  useEffect(() => {
    if (!isOpen) return;
    const active = NOTEBOOK_ITEMS.find((i) => i.href === activeSection);
    if (active) setHoveredItem(active);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, activeSection, onClose]);

  const handleSelect = (item: NotebookNavItem) => {
    playClickSound(980, 0.035);
    onClose();
    setTimeout(() => {
      onNavigate(item.id, item.href);
    }, 120);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          id="notebook-index"
          role="dialog"
          aria-modal="true"
          aria-label="Site Index"
          className="fixed inset-0 z-[120]"
        >
          {/* Backdrop Scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={onClose}
            className="fixed inset-0 bg-[var(--menu-scrim)] backdrop-blur-md"
          />

          {/* Stacked Paper Under-sheets */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { y: "-100%" }}
            animate={shouldReduceMotion ? { opacity: 1 } : { y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { y: "-100%" }}
            transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1], delay: 0.04 }}
            className="nb-sheet-under-2"
            aria-hidden="true"
          />
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { y: "-100%" }}
            animate={shouldReduceMotion ? { opacity: 1 } : { y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { y: "-100%" }}
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1], delay: 0.02 }}
            className="nb-sheet-under-1"
            aria-hidden="true"
          />

          {/* Main Ruled Notebook Sheet */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { y: "-100%" }}
            animate={shouldReduceMotion ? { opacity: 1 } : { y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { y: "-100%" }}
            transition={{ duration: 0.56, ease: [0.16, 1, 0.3, 1] }}
            className="nb-sheet"
          >
            {/* Staggered Spiral Rings Along Top */}
            <div className="nb-rings-bar" aria-hidden="true">
              {Array.from({ length: RINGS_COUNT }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={shouldReduceMotion ? { opacity: 1 } : { y: -32, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.36, delay: 0.1 + i * 0.02, ease: [0.16, 1, 0.3, 1] }}
                  className="nb-ring"
                >
                  <div className="nb-ring-hole" />
                </motion.div>
              ))}
            </div>

            {/* Vertical Margin Line */}
            <div className="nb-margin-line hidden sm:block" aria-hidden="true" />

            {/* Sheet Content */}
            <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-14 md:px-20 pt-16 sm:pt-20 pb-12">
              {/* Top Bar inside Sheet */}
              <div className="flex items-center justify-between border-b border-[var(--menu-hairline)] pb-4 mb-8">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--menu-muted)]">
                    INDEX // TRIKAM DEVASI
                  </span>
                  <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-primary" />
                  <span className="hidden sm:inline font-mono text-[11px] text-[var(--menu-muted)]">
                    PORTFOLIO EDITION 2026
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    playClickSound(900, 0.03);
                    onClose();
                  }}
                  aria-label="Close site index"
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--menu-hairline)] bg-[var(--menu-paper-2)] text-[var(--menu-ink)] font-mono text-[11px] tracking-wider uppercase hover:border-[var(--menu-ink)] transition-all cursor-pointer"
                >
                  <span>Close</span>
                  <X size={13} />
                  <kbd className="hidden sm:inline px-1.5 py-0.5 text-[10px] rounded bg-[var(--menu-paper)] border border-[var(--menu-hairline)]">
                    ESC
                  </kbd>
                </button>
              </div>

              {/* 2-Column Notebook Layout: Index Rows + Live Stacked Preview Card */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                <nav aria-label="Notebook Navigation" className="lg:col-span-7 divide-y divide-[var(--menu-rule)]">
                  {NOTEBOOK_ITEMS.map((item, idx) => {
                    const isActive = activeSection === item.href || hoveredItem.href === item.href;
                    return (
                      <motion.div
                        key={item.id}
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.35, delay: 0.08 + idx * 0.035 }}
                        className="nb-tab-row group"
                        data-active={isActive}
                        onMouseEnter={() => setHoveredItem(item)}
                      >
                        <a
                          href={item.href}
                          onClick={(e) => {
                            e.preventDefault();
                            handleSelect(item);
                          }}
                          className="nb-tab-link"
                        >
                          <div className="flex items-baseline gap-4 sm:gap-6">
                            <span className="font-mono text-xs sm:text-sm text-[var(--menu-muted)] group-hover:text-primary transition-colors w-7">
                              {item.num}
                            </span>
                            <div className="nb-tab-label-wrap">
                              <span className="text-2xl sm:text-3xl md:text-4xl font-tight font-bold tracking-tight text-[var(--menu-ink)]">
                                {item.label}
                                {item.italic && (
                                  <span className="font-serif italic font-normal text-primary ml-2">
                                    {item.italic}
                                  </span>
                                )}
                              </span>
                              <span className="nb-tab-underline" aria-hidden="true" />
                            </div>
                          </div>

                          <div className="nb-tab-flag">
                            <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-wider font-semibold">
                              OPEN
                            </span>
                            <ArrowUpRight size={14} />
                          </div>
                        </a>
                      </motion.div>
                    );
                  })}
                </nav>

                {/* Right Column: Live Stacked Notebook Preview Card */}
                <div className="hidden lg:block lg:col-span-5 pt-2">
                  <div className="nb-preview-shell">
                    <div className="nb-preview-rings" aria-hidden="true">
                      {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="nb-preview-ring" />
                      ))}
                    </div>
                    <div className="nb-preview-stack-2" aria-hidden="true" />
                    <div className="nb-preview-stack-1" aria-hidden="true" />

                    <div className="nb-preview-card">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={hoveredItem.href}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.22 }}
                          className="flex flex-col justify-between h-full"
                        >
                          <div>
                            <div className="flex items-center justify-between border-b border-[var(--menu-hairline)] pb-3 mb-5">
                              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-primary font-bold">
                                CHAPTER {hoveredItem.num}
                              </span>
                              <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--menu-muted)]">
                                {hoveredItem.meta}
                              </span>
                            </div>

                            <h3 className="text-3xl font-tight font-extrabold text-[var(--menu-ink)] mb-3">
                              {hoveredItem.label}{" "}
                              {hoveredItem.italic && (
                                <span className="font-serif italic font-normal text-primary">
                                  {hoveredItem.italic}
                                </span>
                              )}
                            </h3>

                            <p className="text-sm text-[var(--menu-ink-2)] leading-relaxed mb-6">
                              {hoveredItem.summary}
                            </p>

                            <div className="flex flex-wrap gap-2">
                              {hoveredItem.highlights.map((h) => (
                                <span
                                  key={h}
                                  className="px-2.5 py-1 rounded-full bg-[var(--menu-paper-2)] border border-[var(--menu-hairline)] font-mono text-[10px] text-[var(--menu-ink-2)]"
                                >
                                  {h}
                                </span>
                              ))}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleSelect(hoveredItem)}
                            className="btn-primary w-full justify-center mt-6"
                          >
                            <span>Open {hoveredItem.label} Page</span>
                            <ArrowUpRight size={14} />
                          </button>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions Footer */}
              <div className="mt-8 pt-6 border-t border-[var(--menu-hairline)] flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      playClickSound(1000, 0.03);
                      onClose();
                      onOpenResume();
                    }}
                    className="btn-primary"
                  >
                    <FileText size={13} />
                    <span>View Resume</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playClickSound(600, 0.04);
                      onClose();
                      onOpenTerminal();
                    }}
                    className="btn-secondary"
                  >
                    <Terminal size={13} />
                    <span>Launch Dev CLI</span>
                  </button>
                </div>

                <div className="flex items-center gap-4 font-mono text-xs text-[var(--menu-muted)]">
                  <a
                    href="https://github.com/TrikamDevasi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--menu-ink)] transition-colors"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href="https://www.linkedin.com/in/trikam-devasi/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--menu-ink)] transition-colors"
                  >
                    LinkedIn ↗
                  </a>
                  <a
                    href="https://leetcode.com/u/TrikamDevasi/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--menu-ink)] transition-colors"
                  >
                    LeetCode ↗
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default NotebookMenu;
