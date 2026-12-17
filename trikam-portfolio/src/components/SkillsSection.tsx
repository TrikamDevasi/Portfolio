"use client";

import { useState } from "react";
import SectionWrapper from "./SectionWrapper";
import { Code2, Server, Database, Cpu, ArrowUpRight, Sparkles } from "lucide-react";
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
    title: "Frontend Architecture",
    subtitle: "Responsive client interfaces, component state, and fluid interaction systems",
    icon: Code2,
    skills: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "Framer Motion", "HTML5 & CSS3"],
  },
  {
    id: "02",
    title: "Backend & Real-Time Engines",
    subtitle: "Modular REST gateways, WebSocket room pipelines, and server-side state machines",
    icon: Server,
    skills: ["Node.js", "Express.js", "Socket.io", "RESTful APIs", "JWT Authentication", "C++ (OOP & Algorithms)"],
  },
  {
    id: "03",
    title: "Databases & Caching",
    subtitle: "Document stores, relational schemas, and low-latency cache architectures",
    icon: Database,
    skills: ["MongoDB & Mongoose", "PostgreSQL", "Redis (Pub/Sub & Caching)", "Aggregation Pipelines"],
  },
  {
    id: "04",
    title: "DevOps & AI Integrations",
    subtitle: "Containerized environments, LLM prompt engineering, and automated testing",
    icon: Cpu,
    skills: ["Docker (Compose)", "Git & GitHub", "Postman", "OpenAI API", "Google Gemini API", "Vercel & Netlify"],
  },
];

const SKILL_USAGE: Record<string, { project: string; note: string }> = {
  "React.js": { project: "Game Hub · Cinephiles Watch", note: "Component-driven UIs, custom hooks, and responsive state synchronization." },
  "Next.js": { project: "SkillSense AI", note: "SSR/App Router client architecture for AI diagnostic assessments." },
  "TypeScript": { project: "SkillSense AI · Portfolio", note: "Strict static typing across API contracts and UI components." },
  "Node.js": { project: "SkillSense AI · Game Hub · Expense Manager", note: "Event-driven REST APIs and WebSocket server gateways." },
  "Express.js": { project: "SkillSense AI · Tic Tech Toe", note: "Modular middleware, JWT auth guards, and structured route controllers." },
  "Socket.io": { project: "Game Hub", note: "Room-based matchmaking and sub-50ms authoritative state broadcasts." },
  "Redis (Pub/Sub & Caching)": { project: "SkillSense AI", note: "Async background job queuing preventing timeouts during LLM evaluation." },
  "MongoDB & Mongoose": { project: "SkillSense AI · Expense Manager", note: "Schema validation and aggregation pipelines for analytics." },
  "PostgreSQL": { project: "Tic Tech Toe (E-Commerce)", note: "Relational product catalog, cart, and order persistence." },
  "Docker (Compose)": { project: "Tic Tech Toe (E-Commerce)", note: "Isolated multi-container backend and PostgreSQL environments." },
  "OpenAI API": { project: "SkillSense AI", note: "Structured JSON schema prompt engineering for automated skill scoring." },
  "C++ (OOP & Algorithms)": { project: "250+ LeetCode Solved", note: "Dynamic programming, graphs, trees, and competitive problem solving." },
};

const SkillsSection = () => {
  const [selectedSkill, setSelectedSkill] = useState<string>("Redis (Pub/Sub & Caching)");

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

            <a
              href="#projects"
              onClick={() => playClickSound(950, 0.03)}
              className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-border bg-surface-elevated font-mono text-[11px] uppercase tracking-wider text-foreground hover:border-foreground transition-colors"
            >
              <span>See Projects</span>
              <ArrowUpRight size={13} />
            </a>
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
