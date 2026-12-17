"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import KineticMarquee from "@/components/KineticMarquee";
import PageTransition from "@/components/PageTransition";
import PagePager from "@/components/PagePager";
import SpotlightCard from "@/components/SpotlightCard";
import { playClickSound } from "@/lib/audio";

const CHAPTERS = [
  {
    num: "01",
    title: "Project",
    italic: "X-Ray",
    desc: "Inspect 7 verified software systems with interactive architecture diagrams, animated request tracing, and engineering decisions.",
    to: "/projects",
    meta: "ARCHITECTURE · REQUEST TRACE",
  },
  {
    num: "02",
    title: "Interactive",
    italic: "API Lab",
    desc: "Postman-style endpoint tester with validation, rate-limiting, response timing, and live GitHub API integration.",
    to: "/api-lab",
    meta: "REST SANDBOX · LIVE API",
  },
  {
    num: "03",
    title: "Engineering",
    italic: "Incident Room",
    desc: "Real debugging postmortems covering Redis async queues, WebSocket state desync, and SPA routing fixes.",
    to: "/incidents",
    meta: "ROOT CAUSE · CODE DIFFS",
  },
  {
    num: "04",
    title: "My Digital",
    italic: "Workspace",
    desc: "Developer workstation featuring the Tech Stack Explorer, Project Terminal, Developer Journal, and GitHub Explorer.",
    to: "/workspace",
    meta: "WORKSTATION · 4 APPS",
  },
  {
    num: "05",
    title: "Decision",
    italic: "Engine",
    desc: "Interactive trade-off simulator comparing MongoDB vs PostgreSQL, Session vs JWT, and Monolith vs Microservices.",
    to: "/decisions",
    meta: "SYSTEM DESIGN SIMULATOR",
  },
  {
    num: "06",
    title: "Behind",
    italic: "The Code",
    desc: "B.Tech CSE journey, SU Hackathon 2026 (3rd Place), 250+ LeetCode solved, certifications, and direct contact.",
    to: "/about",
    meta: "STORY · MILESTONES",
  },
];

const HomePage = () => {
  return (
    <PageTransition topPadding={false}>
      <HeroSection />
      <KineticMarquee />

      {/* ── Engineering Universe Directory ── */}
      <section className="section-padding border-b border-border/60 overflow-x-hidden">
        <div className="w-full max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-10 border-b border-border">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="section-accent-line" />
                <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-primary">
                  TRIKAM.DEV // INTERACTIVE LABORATORIES
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-tight font-extrabold tracking-tight text-foreground">
                Explore the{" "}
                <span className="font-serif italic font-normal text-primary">
                  Engineering Universe
                </span>
              </h2>
            </div>
            <div className="flex flex-col md:items-end gap-2">
              <p className="text-sm font-serif italic text-muted-foreground max-w-md md:text-right">
                Building ideas into systems. Turning problems into products.
              </p>
              <Link
                href="/recruiter"
                onClick={() => playClickSound(1000, 0.03)}
                className="font-mono text-[11px] uppercase tracking-wider text-primary hover:underline"
              >
                Short on time? Open 60-Second Recruiter Mode →
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 groww-bento-grid">
            {CHAPTERS.map((ch, idx) => (
              <SpotlightCard
                key={ch.to}
                className={`editorial-card groww-bento-${idx}`}
              >
                <Link
                  href={ch.to}
                  data-cursor="open"
                  onClick={() => playClickSound(1000, 0.03)}
                  className="p-6 flex flex-col justify-between group h-full relative"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs font-bold text-primary">
                        {ch.num}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        {ch.meta}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-tight font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {ch.title}{" "}
                      <span className="font-serif italic font-normal text-primary">
                        {ch.italic}
                      </span>
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-6">
                      {ch.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border/60">
                    <div className="flex items-center justify-between font-mono text-xs uppercase tracking-wider text-foreground">
                      <span>Launch Experience</span>
                      <span className="groww-arrow-slide inline-flex items-center justify-center w-8 h-8 rounded-full border border-border bg-surface-elevated group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary">
                        <ArrowUpRight size={15} />
                      </span>
                    </div>
                    <div className="groww-clip-wipe h-[2px] bg-primary mt-3 rounded-full" />
                  </div>
                </Link>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <PagePager currentPath="/" />
    </PageTransition>
  );
};

export default HomePage;
