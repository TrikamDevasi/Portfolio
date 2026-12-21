"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import KineticMarquee from "@/components/KineticMarquee";
import PageTransition from "@/components/PageTransition";
import PagePager from "@/components/PagePager";

const CHAPTERS = [
  {
    num: "01",
    title: "Selected",
    italic: "Projects",
    desc: "Inspect verified full-stack, AI, and multiplayer systems with live screenshots, system architecture, and direct GitHub repositories.",
    to: "/projects",
    meta: "PRICEIQ · RYYVORA · AGENTTRIO",
  },
  {
    num: "02",
    title: "API",
    italic: "Sandbox",
    desc: "Test live Next.js route handlers (/api/health, /api/projects, /api/contact) with request validation, timing metrics, and GitHub telemetry.",
    to: "/api-lab",
    meta: "REST ENDPOINTS · LIVE API",
  },
  {
    num: "03",
    title: "Engineering",
    italic: "Case Studies",
    desc: "Technical write-ups on atomic MongoDB stock decrements, Socket.io + chess.js server validation, and multi-agent schedule guardrails.",
    to: "/incidents",
    meta: "ARCHITECTURE · CODE DIFFS",
  },
  {
    num: "04",
    title: "Developer",
    italic: "Workspace",
    desc: "Interactive capability explorer, developer CLI terminal, engineering journal, and live GitHub repository activity.",
    to: "/workspace",
    meta: "STACK · TIMELINE · GITHUB",
  },
  {
    num: "05",
    title: "Architecture",
    italic: "Trade-Offs",
    desc: "Interactive comparison notes covering MongoDB vs PostgreSQL, Cookie JWT vs Sessions, and service boundaries.",
    to: "/decisions",
    meta: "SYSTEM DESIGN NOTES",
  },
  {
    num: "06",
    title: "Behind",
    italic: "The Code",
    desc: "B.Tech CSE background at Swaminarayan University, SU Hackathon 2026 (3rd Place), 250+ LeetCode solved, and contact details.",
    to: "/about",
    meta: "EDUCATION · HACKATHONS",
  },
];

const HomePage = () => {
  return (
    <PageTransition topPadding={false}>
      <HeroSection />
      <KineticMarquee />

      {/* ── Portfolio Sections Directory ── */}
      <section className="section-padding border-b border-border/60 overflow-x-hidden">
        <div className="w-full max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-10 border-b border-border">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="section-accent-line" />
                <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-primary">
                  PORTFOLIO DIRECTORY
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-tight font-extrabold tracking-tight text-foreground">
                Explore{" "}
                <span className="font-serif italic font-normal text-primary">
                  Work &amp; Architecture
                </span>
              </h2>
            </div>
            <div className="flex flex-col md:items-end gap-2">
              <p className="text-sm font-serif italic text-muted-foreground max-w-md md:text-right">
                Practical software built cleanly from database schema to user interface.
              </p>
              <Link
                href="/recruiter"
                className="font-mono text-[11px] uppercase tracking-wider text-primary hover:underline"
              >
                Short on time? Open 60-Second Recruiter Brief →
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 groww-bento-grid">
            {CHAPTERS.map((ch, idx) => (
              <div key={ch.to} className={`editorial-card groww-bento-${idx}`}>
                <Link
                  href={ch.to}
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
                      <span>Open Section</span>
                      <span className="groww-arrow-slide inline-flex items-center justify-center w-8 h-8 rounded-full border border-border bg-surface-elevated group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary">
                        <ArrowUpRight size={15} />
                      </span>
                    </div>
                    <div className="groww-clip-wipe h-[2px] bg-primary mt-3 rounded-full" />
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PagePager currentPath="/" />
    </PageTransition>
  );
};

export default HomePage;
