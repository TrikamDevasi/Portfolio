"use client";

import { useState } from "react";
import Link from "next/link";
import SectionWrapper from "./SectionWrapper";
import { Code2, Server, Database, ArrowUpRight, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { playClickSound } from "@/lib/audio";

interface SkillDomain {
  id: string;
  title: string;
  subtitle: string;
  icon: typeof Code2;
  skills: string[];
}

const skillDomains: SkillDomain[] = [
  {
    id: "01",
    title: "Languages & Core CS",
    subtitle: "Foundational languages for systems logic, data structures, and web engineering",
    icon: Code2,
    skills: ["TypeScript", "JavaScript (ES6+)", "C++ (OOP & Algorithms)", "HTML5 & CSS3"],
  },
  {
    id: "02",
    title: "Frontend Development",
    subtitle: "Component architectures, App Router SSR/SSG, and responsive UI styling",
    icon: Code2,
    skills: ["React", "Next.js", "Tailwind CSS", "Framer Motion"],
  },
  {
    id: "03",
    title: "Backend & Real-Time",
    subtitle: "RESTful API gateways, WebSocket state rooms, and token-based authentication",
    icon: Server,
    skills: ["Node.js", "Express.js", "Socket.io", "REST APIs", "JWT Authentication"],
  },
  {
    id: "04",
    title: "Databases & Developer Tools",
    subtitle: "Document and relational persistence, async queues, containers, and design handoff",
    icon: Database,
    skills: ["MongoDB", "PostgreSQL", "Redis", "Docker", "Git & GitHub", "Figma", "Postman"],
  },
];

const SKILL_USAGE: Record<string, { project: string; note: string }> = {
  "React": { project: "Game Hub · Cinephiles Watch · Tic Tech Toe", note: "Component-driven UIs, custom hooks, and Context reducer state." },
  "Next.js": { project: "SkillSense AI · Portfolio", note: "App Router SSR/SSG pages and API route handlers." },
  "TypeScript": { project: "SkillSense AI · Portfolio", note: "Strict static typing across API contracts, data models, and UI components." },
  "JavaScript (ES6+)": { project: "Expense Manager · Cinephiles Watch", note: "Async/await data flows, debounced search, and REST error handling." },
  "HTML5 & CSS3": { project: "All Web Applications", note: "Semantic landmarks, CSS Grid/Flexbox, and WCAG AA contrast tokens." },
  "Tailwind CSS": { project: "SkillSense AI · Game Hub · Portfolio", note: "Consistent design token theming and responsive breakpoints." },
  "Framer Motion": { project: "Portfolio", note: "Reduced-motion-aware interactive transitions and spring micro-interactions." },
  "Node.js": { project: "SkillSense AI · Game Hub · Expense Manager", note: "Event-driven REST APIs, workers, and WebSocket servers." },
  "Express.js": { project: "SkillSense AI · Expense Manager · Tic Tech Toe", note: "Modular middleware, JWT auth guards, and validated REST controllers." },
  "Socket.io": { project: "Game Hub", note: "Room-based matchmaking and authoritative turn-state broadcasts." },
  "REST APIs": { project: "SkillSense AI · Expense Manager · Cinephiles Watch", note: "Structured HTTP endpoints with status validation and error responses." },
  "JWT Authentication": { project: "SkillSense AI · Expense Manager", note: "Stateless bearer token verification for protected routes." },
  "Redis": { project: "SkillSense AI", note: "Async background job queuing preventing HTTP request timeouts during LLM evaluation." },
  "MongoDB": { project: "SkillSense AI · Expense Manager", note: "Document storage and server-side aggregation pipelines for category analytics." },
  "PostgreSQL": { project: "Tic Tech Toe (E-Commerce)", note: "Relational product catalog, cart, and ACID order persistence." },
  "Docker": { project: "Tic Tech Toe (E-Commerce)", note: "Docker Compose multi-container backend and PostgreSQL environments." },
  "Git & GitHub": { project: "40+ Public Repositories", note: "Branching, pull requests, and static deployments via GitHub Pages & Vercel." },
  "Figma": { project: "Cinephiles Watch · Portfolio", note: "Wireframing and interactive prototypes translated into responsive React views." },
  "Postman": { project: "All Backend Services", note: "Endpoint contract verification and payload testing before UI integration." },
  "C++ (OOP & Algorithms)": { project: "250+ LeetCode Solved", note: "Dynamic programming, graphs, trees, and algorithmic problem solving." },
};

const SkillsSection = () => {
  const [selectedSkill, setSelectedSkill] = useState<string>("Redis");

  const usage = SKILL_USAGE[selectedSkill] || {
    project: "Full-Stack Production Builds",
    note: `Actively applied across Trikam's deployed web applications and hackathon prototypes.`,
  };

  return (
    <SectionWrapper
      id="skills"
      title="Technical Capabilities"
      subtitle="Click any technology pill to inspect where it is applied in production"
    >
      {/* Interactive Applied-In-Production Bar */}
      <div className="max-w-5xl mx-auto mb-8 p-4 sm:p-5 rounded-xl bg-surface border border-border shadow-hard-sm">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedSkill}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Sparkles size={13} className="text-primary" />
                <span className="font-mono text-xs font-bold text-primary uppercase tracking-wider">
                  {selectedSkill}
                </span>
                <span className="text-subtle-foreground" aria-hidden="true">·</span>
                <span className="font-mono text-xs text-foreground font-semibold">
                  {usage.project}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground">{usage.note}</p>
            </div>

            <Link
              href="/projects"
              onClick={() => playClickSound(950, 0.03)}
              className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-border bg-surface-elevated font-mono text-[11px] uppercase tracking-wider text-foreground hover:border-foreground transition-colors"
            >
              <span>See Projects</span>
              <ArrowUpRight size={13} />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 2x2 Capability Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {skillDomains.map((domain) => (
          <div
            key={domain.title}
            className="editorial-card p-6 sm:p-7 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono font-bold text-primary">
                    [{domain.id}]
                  </span>
                  <h3 className="text-base font-bold text-foreground">
                    {domain.title}
                  </h3>
                </div>
                <domain.icon
                  size={16}
                  className="text-muted-foreground group-hover:text-primary transition-colors"
                />
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed mb-5">
                {domain.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-4 border-t border-border/40">
              {domain.skills.map((skill) => {
                const isSelected = selectedSkill === skill;
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => {
                      playClickSound(1050, 0.03);
                      setSelectedSkill(skill);
                    }}
                    className={`skill-badge cursor-pointer ${
                      isSelected
                        ? "!bg-foreground !text-background !border-foreground shadow-hard-sm font-bold"
                        : ""
                    }`}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default SkillsSection;
