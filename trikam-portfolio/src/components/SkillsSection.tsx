"use client";

import { useState } from "react";
import Link from "next/link";
import SectionWrapper from "./SectionWrapper";
import { Code2, Server, Database, Wrench, ArrowUpRight, Layers } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SKILL_PROFICIENCY_TIERS } from "@/data/portfolioData";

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
    title: "Programming Languages",
    subtitle: "Core languages used across coursework, algorithms, and full-stack software",
    icon: Code2,
    skills: ["C", "C++", "JavaScript", "TypeScript"],
  },
  {
    id: "02",
    title: "Frontend & Mobile",
    subtitle: "Responsive interfaces, React Server Components, and Expo mobile navigation",
    icon: Code2,
    skills: ["HTML5", "CSS3", "React", "Next.js", "React Native", "Tailwind CSS"],
  },
  {
    id: "03",
    title: "Backend & Databases",
    subtitle: "REST APIs, WebSocket servers, document stores, and relational schemas",
    icon: Server,
    skills: ["Node.js", "Express.js", "MongoDB", "PostgreSQL", "Redis", "Socket.io"],
  },
  {
    id: "04",
    title: "Developer Tools",
    subtitle: "Version control, API verification, wireframing, and daily editor workflows",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "Figma", "Postman"],
  },
];

const SKILL_USAGE: Record<string, { project: string; note: string }> = {
  "HTML5": { project: "All Web Applications", note: "Semantic document landmarks, accessible forms, and SEO structure." },
  "CSS3": { project: "Portfolio · Kanso Market · NaturePulse", note: "Responsive Flexbox/Grid layouts and CSS custom property themes." },
  "JavaScript": { project: "NaturePulse · SmartFieldSurvey · Chess Multiplayer", note: "Async/await flows, Express route handlers, and Socket.io rooms." },
  "TypeScript": { project: "PriceIQ · Ryyvora AI · AgentTrio · Kanso Market", note: "Strict static typing across UI components and backend contracts." },
  "React": { project: "PriceIQ · Ryyvora AI · AgentTrio · NaturePulse", note: "Component architecture, custom hooks, and state synchronization." },
  "Next.js": { project: "Ryyvora AI · Kanso Market · Cinephiles Watch · Portfolio", note: "App Router SSR/SSG, metadata optimization, and API route handlers." },
  "React Native": { project: "SmartFieldSurvey · CineTrip", note: "Currently learning — Expo Router navigation with camera and location APIs." },
  "Tailwind CSS": { project: "PriceIQ · AgentTrio · NaturePulse · Portfolio", note: "Consistent light/dark design tokens and responsive utilities." },
  "C": { project: "CS Foundations", note: "Currently learning systems fundamentals, pointers, and memory models." },
  "C++": { project: "250+ LeetCode Solved", note: "Data structures, algorithms, graphs, trees, and STL problem solving." },
  "Node.js": { project: "PriceIQ · Ryyvora AI · NaturePulse · Chess Multiplayer", note: "Event-driven REST APIs and real-time room backends." },
  "Express.js": { project: "PriceIQ · Ryyvora AI · AgentTrio · NaturePulse", note: "Middleware validation, security headers, JWT auth, and routing." },
  "Socket.io": { project: "Chess Online Multiplayer", note: "Room-scoped bidirectional gameplay synced with server-side `chess.js`." },
  "MongoDB": { project: "PriceIQ · Ryyvora AI · Kanso Market · NaturePulse", note: "Mongoose schemas and atomic `$gte` stock decrements." },
  "PostgreSQL": { project: "AgentTrio / NaturePulse (Supabase) · DBMS", note: "Currently learning relational schemas, joins, and SQL constraints." },
  "Redis": { project: "PriceIQ · Ryyvora AI · Cinephiles Watch", note: "Currently learning caching (`ioredis`) and serverless rate limiting." },
  "Git": { project: "All Repositories", note: "Branching workflows, commit hygiene, and clean project history." },
  "GitHub": { project: "github.com/TrikamDevasi", note: "Public source hosting, documentation, and Vercel CI deploys." },
  "VS Code": { project: "Daily Development Environment", note: "TypeScript language diagnostics, ESLint, and Git integration." },
  "Figma": { project: "Cinephiles Watch · Portfolio", note: "Interface wireframes translated into reusable Tailwind components." },
  "Postman": { project: "Backend REST APIs", note: "Request payload verification and HTTP status inspection." },
};

const SkillsSection = () => {
  const [selectedSkill, setSelectedSkill] = useState<string>("TypeScript");
  const shouldReduceMotion = useReducedMotion();

  const usage = SKILL_USAGE[selectedSkill] || {
    project: "Full-Stack Projects",
    note: "Applied across verifiable academic and hackathon repositories.",
  };

  return (
    <SectionWrapper
      id="skills"
      title="Technical Skills"
      subtitle="Categorized capabilities grouped honestly by experience stage—without artificial percentages"
    >
      {/* Experience Stage Tiers (Learning / Comfortable / Strong Practical Experience) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-[1400px] mx-auto mb-10">
        {SKILL_PROFICIENCY_TIERS.map((tier, idx) => (
          <div
            key={tier.level}
            className="editorial-card p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5 pb-2.5 border-b border-border">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                  TIER 0{idx + 1}
                </span>
                <Database size={14} className="text-muted-foreground" />
              </div>
              <h3 className="text-base font-tight font-bold text-foreground mb-1.5">
                {tier.level}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                {tier.summary}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border/50">
              {tier.items.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSelectedSkill(item)}
                  className={`text-[11px] font-mono px-2.5 py-1 rounded-full border transition-colors cursor-pointer ${
                    selectedSkill === item
                      ? "bg-foreground text-background border-foreground font-semibold"
                      : "bg-surface-elevated border-border text-foreground/90 hover:border-foreground"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Selected Technology Proof Inspector */}
      <div className="max-w-[1400px] mx-auto mb-8 p-4 sm:p-5 rounded-xl bg-surface border border-border shadow-hard-sm">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedSkill}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <Layers size={13} className="text-primary" />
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
              href="/#projects"
              className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-border bg-surface-elevated font-mono text-[11px] uppercase tracking-wider text-foreground hover:border-foreground transition-colors"
            >
              <span>Inspect Projects</span>
              <ArrowUpRight size={13} />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 2x2 Category Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[1400px] mx-auto">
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
                    onClick={() => setSelectedSkill(skill)}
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
