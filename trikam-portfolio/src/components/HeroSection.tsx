"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download, Github, Linkedin, Code2 } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { EASING, DURATION } from "@/lib/motion";
import { VERIFIED_PROJECTS } from "@/data/portfolioData";

const ResumeModal = dynamic(() => import("./ResumeModal"), { ssr: false });
const ProjectChamberModal = dynamic(() => import("./ProjectChamberModal"), { ssr: false });

const FEATURED_PROJECT_INDEX = Math.max(
  0,
  VERIFIED_PROJECTS.findIndex((p) => p.slug === "priceiq")
);

const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/TrikamDevasi", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/trikam-devasi/", icon: Linkedin },
  { label: "LeetCode", href: "https://leetcode.com/u/TrikamDevasi/", icon: Code2 },
] as const;

const HeroSection = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [modalIndex, setModalIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const priceIq = VERIFIED_PROJECTS[FEATURED_PROJECT_INDEX];

  const getEntrance = (delay: number) => ({
    initial: shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: shouldReduceMotion ? 0 : DURATION.medium,
      ease: EASING.easeOut,
      delay: shouldReduceMotion ? 0 : delay,
    },
  });

  const handleExploreWork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const projectsEl = document.getElementById("projects");
    if (projectsEl) {
      e.preventDefault();
      projectsEl.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
        block: "start",
      });
      window.history.replaceState(null, "", "/#projects");
    }
  };

  return (
    <section
      id="hero"
      aria-label="Hero Introduction"
      className="relative scroll-mt-20 min-h-[calc(100svh-3.5rem)] flex items-center pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-28 lg:pb-16 px-6 md:px-10 lg:px-12 border-b border-border/60 overflow-hidden"
    >
      {/* Restrained hairline background grid */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10" aria-hidden="true">
        <div className="absolute inset-0 [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] bg-[size:64px_64px] text-foreground/[0.028] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_55%,transparent_100%)]" />
      </div>

      <div className="w-full max-w-[1440px] mx-auto">
        {/* Asymmetric Two-Column Composition (~54% Left / ~46% Right on desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.16fr)_minmax(0,1fr)] items-center gap-10 lg:gap-12 xl:gap-16">
          {/* LEFT COLUMN — PERSONAL IDENTITY & TYPOGRAPHY */}
          <div className="flex flex-col items-start text-left">
            {/* A. Understated Availability Status Strip */}
            <motion.div
              {...getEntrance(0.02)}
              className="w-full max-w-xl flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 pb-4 mb-6 border-b border-border/80"
            >
              <div className="inline-flex items-center gap-2.5">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  {!shouldReduceMotion && (
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60" />
                  )}
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-foreground">
                  Available for SWE Internships
                </span>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                Ahmedabad, India · 2026
              </span>
            </motion.div>

            {/* B. Identity & Role Kicker */}
            <motion.p
              {...getEntrance(0.06)}
              className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.15em] text-primary mb-4 leading-relaxed"
            >
              <span className="block sm:inline text-foreground font-semibold">Trikam Devasi</span>
              <span className="hidden sm:inline mx-2 text-subtle-foreground" aria-hidden="true">/</span>
              <span className="block sm:inline">Full-Stack Developer · B.Tech CSE</span>
            </motion.p>

            {/* C. Confident Typography Focal Point (rendered immediately without opacity-0 gate for crisp LCP) */}
            <h1 className="text-[clamp(2.35rem,7.8vw,4.35rem)] lg:text-[clamp(2.9rem,4.3vw,4.4rem)] font-tight font-extrabold tracking-[-0.038em] leading-[1.01] text-foreground mb-6">
              <span className="block">Building software.</span>
              <span className="block mt-1">
                Solving{" "}
                <span className="font-serif italic font-normal text-primary tracking-[-0.015em]">
                  real
                </span>{" "}
                problems.
              </span>
            </h1>

            {/* D. Concise Editorial Description */}
            <motion.div {...getEntrance(0.12)} className="space-y-2.5 max-w-xl mb-8">
              <p className="text-base sm:text-[17px] text-foreground/90 leading-relaxed">
                I&apos;m Trikam Devasi, a Computer Science undergraduate who builds practical full-stack
                applications, real-time systems and AI-powered tools.
              </p>
              <p className="text-xs sm:text-sm font-mono text-muted-foreground leading-relaxed">
                Working primarily with TypeScript, Next.js, Node.js, Express, MongoDB and Redis.
              </p>
            </motion.div>

            {/* E. Two Visually Distinct Primary Actions */}
            <motion.div
              {...getEntrance(0.18)}
              className="flex flex-wrap items-center gap-3.5 sm:gap-4 mb-8"
            >
              <Link
                href="/#projects"
                onClick={handleExploreWork}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-foreground text-background font-mono text-xs font-semibold uppercase tracking-[0.08em] border border-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors duration-200"
              >
                <span>Explore Selected Work</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <a
                href="/resume/Trikam_Devasi_Resume.pdf"
                download="Trikam_Devasi_Resume.pdf"
                className="group inline-flex items-center gap-2 px-5 py-3.5 rounded-md bg-transparent text-foreground font-mono text-xs font-medium uppercase tracking-[0.08em] border border-border hover:border-foreground hover:bg-surface/70 transition-colors duration-200"
              >
                <Download size={14} className="text-primary" aria-hidden="true" />
                <span>Download Resume</span>
                <ArrowUpRight
                  size={14}
                  className="text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </motion.div>

            {/* F. Minimal Typographic Social Links + Preview CV trigger */}
            <motion.div
              {...getEntrance(0.24)}
              className="w-full max-w-xl pt-5 border-t border-border/80 flex flex-wrap items-center justify-between gap-4"
            >
              <div className="flex flex-wrap items-center gap-5 sm:gap-6">
                {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Icon size={13} className="text-muted-foreground group-hover:text-primary transition-colors" aria-hidden="true" />
                    <span className="link-grow">{label}</span>
                  </a>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setIsResumeOpen(true)}
                className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground hover:text-primary transition-colors cursor-pointer"
              >
                Preview CV ↗
              </button>
            </motion.div>
          </div>

          {/* RIGHT COLUMN — EDITORIAL PHOTOGRAPHY & INTEGRATED PROJECT CAPTION */}
          <div className="flex flex-col gap-4 w-full max-w-[640px] lg:max-w-none mx-auto lg:mx-0">
            <figure className="m-0 rounded-lg border border-border bg-surface/50 overflow-hidden">
              {/* Magazine Top Caption */}
              <div className="px-4 py-2.5 border-b border-border/80 flex items-center justify-between gap-3 bg-surface-elevated/60">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  STUDIO / 001
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  AHMEDABAD, INDIA
                </span>
              </div>

              {/* Authentic Unobstructed Photograph */}
              <div className="p-2 sm:p-2.5 bg-background/40">
                <div className="relative w-full aspect-video overflow-hidden rounded-[4px] border border-border/60 bg-surface">
                  <Image
                    src="/hero-portrait.jpg"
                    alt="Trikam Devasi working at his development desk with laptop and computer science books"
                    width={1672}
                    height={941}
                    quality={95}
                    priority
                    sizes="(max-width: 1023px) 92vw, 46vw"
                    className="w-full h-full object-cover object-center block"
                  />
                </div>
              </div>

              {/* Editorial Nameplate Footer */}
              <figcaption className="px-4 py-3 border-t border-border/80 flex items-center justify-between gap-3 bg-surface-elevated/60">
                <div className="min-w-0">
                  <span className="block font-mono text-xs font-semibold uppercase tracking-[0.1em] text-foreground truncate">
                    Trikam Devasi
                  </span>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground mt-0.5 truncate">
                    Full-Stack Developer
                  </span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-primary shrink-0">
                  B.Tech CSE · 2029
                </span>
              </figcaption>
            </figure>

            {/* Compact Signature Project Highlight */}
            {priceIq && (
              <motion.div
                {...getEntrance(0.2)}
                className="group rounded-lg border border-border bg-surface/40 hover:bg-surface/80 hover:border-border-hover transition-colors px-4 py-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary font-semibold">
                    Currently Building
                  </span>
                  <button
                    type="button"
                    onClick={() => setModalIndex(FEATURED_PROJECT_INDEX)}
                    className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.08em] text-foreground hover:text-primary transition-colors cursor-pointer"
                  >
                    <span>View Project</span>
                    <ArrowUpRight
                      size={13}
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                  <div className="min-w-0">
                    <span className="font-mono text-xs font-bold text-foreground uppercase tracking-wider mr-2">
                      01 / {priceIq.name}
                    </span>
                    <span className="font-serif italic text-base text-foreground/90">
                      Event-Driven Dynamic Pricing Engine
                    </span>
                  </div>
                </div>

                <p className="font-mono text-[11px] text-muted-foreground mt-1.5 truncate">
                  React · TypeScript · Express · Redis · FastAPI
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {isResumeOpen && (
        <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
      )}

      {modalIndex !== null && (
        <ProjectChamberModal
          projects={VERIFIED_PROJECTS}
          activeIndex={modalIndex}
          onClose={() => setModalIndex(null)}
          onSelectIndex={(idx) => setModalIndex(idx)}
        />
      )}
    </section>
  );
};

export default HeroSection;
