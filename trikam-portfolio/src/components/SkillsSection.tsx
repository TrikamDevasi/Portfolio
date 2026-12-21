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
    skills: ["MongoDB", "PostgreSQL", "Redis", "Git & GitHub", "Figma", "Postman"],
  },
];

const SKILL_USAGE: Record<string, { project: string; note: string }> = {
  "React": { project: "PriceIQ · Ryyvora AI · AgentTrio · Kanso Market", note: "Component-driven UIs, hooks, Zustand, and state synchronization." },
  "Next.js": { project: "Ryyvora AI · Kanso Market · Cinephiles Watch · Portfolio", note: "App Router SSR/SSG pages, route handlers, and metadata optimization." },
  "TypeScript": { project: "PriceIQ · Ryyvora AI · AgentTrio · Kanso Market · Portfolio", note: "Strict static typing across API contracts, validators, and UI components." },
  "JavaScript (ES6+)": { project: "Chess Multiplayer · Cinephiles Watch", note: "Async/await data flows, Socket.io listeners, and API route handlers." },
  "HTML5 & CSS3": { project: "All Web Applications", note: "Semantic landmarks, CSS Grid/Flexbox, and WCAG AA contrast tokens." },
  "Tailwind CSS": { project: "PriceIQ · AgentTrio · Kanso Market · Portfolio", note: "Consistent design token theming and responsive breakpoints." },
  "Framer Motion": { project: "Portfolio · Ryyvora AI · Cinephiles Watch", note: "Reduced-motion-aware interactive transitions." },
  "Node.js": { project: "PriceIQ · Ryyvora AI · Chess Multiplayer", note: "Event-driven REST APIs and WebSocket room servers." },
  "Express.js": { project: "PriceIQ · Ryyvora AI · AgentTrio · Chess Multiplayer", note: "Modular middleware, Helmet/Passport guards, and REST controllers." },
  "Socket.io": { project: "Chess Online Multiplayer", note: "Room-based matchmaking, spectator support, and server move validation." },
  "REST APIs": { project: "PriceIQ · Ryyvora AI · Kanso Market · Portfolio", note: "Validated HTTP JSON contracts with status codes and Zod checks." },
  "JWT Authentication": { project: "Kanso Market · Ryyvora AI · PriceIQ", note: "`jose` HttpOnly JWT cookies and Express middleware verification." },
  "Redis": { project: "PriceIQ · Ryyvora AI · Cinephiles Watch", note: "`ioredis` caching and Upstash sliding-window API rate limiting." },
  "MongoDB": { project: "PriceIQ · Ryyvora AI · Kanso Market · Cinephiles Watch", note: "Mongoose schemas and atomic `$gte` checkout stock decrements." },
  "PostgreSQL": { project: "Coursework & Supabase (AgentTrio)", note: "Relational tables, foreign keys, and SQL queries." },
  "Git & GitHub": { project: "github.com/TrikamDevasi", note: "Branching, repository documentation, and automated Vercel deploys." },
  "Figma": { project: "Cinephiles Watch · Portfolio", note: "Interface wireframing translated into Tailwind components." },
  "Postman": { project: "Backend REST Services", note: "Endpoint contract verification and payload testing." },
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
