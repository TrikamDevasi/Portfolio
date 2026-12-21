"use client";

import { useState } from "react";
import Link from "next/link";
import { Award, Code2, Layers, BookCheck, ExternalLink, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import AnimatedCounter from "./AnimatedCounter";
import { playClickSound } from "@/lib/audio";

interface Achievement {
  id: string;
  title: string;
  statDisplay: string;
  countValue?: number;
  countPrefix?: string;
  countSuffix?: string;
  titleRemainder?: string;
  organization: string;
  date: string;
  description: string;
  icon: typeof Award;
  link: string;
  linkLabel: string;
}

const achievements: Achievement[] = [
  {
    id: "01",
    title: "3rd Place Overall",
    statDisplay: "3rd",
    countValue: 3,
    countSuffix: "rd",
    titleRemainder: "Place Overall",
    organization: "SU Hackathon 2026",
    date: "Mar 2026",
    description:
      "Placed 3rd among 50+ teams with Team Quantum Coders at Sangam University Hackathon 2026; the prototype evolved into the full-stack Ryyvora AI platform.",
    icon: Award,
    link: "https://github.com/TrikamDevasi/TEAM_QUANTUM_CODERS-SU-",
    linkLabel: "View Hackathon Project",
  },
  {
    id: "02",
    title: "250+ Problems Solved",
    statDisplay: "250+",
    countValue: 250,
    countSuffix: "+",
    titleRemainder: "Problems Solved",
    organization: "LeetCode · C++",
    date: "2024 — Present",
    description:
      "Actively solving algorithmic problems focusing on Arrays, Two Pointers, Trees, Dynamic Programming, and Graph Traversals.",
    icon: Code2,
    link: "https://leetcode.com/u/TrikamDevasi/",
    linkLabel: "LeetCode Profile",
  },
  {
    id: "03",
    title: "6+ Deployed Projects",
    statDisplay: "6+",
    countValue: 6,
    countSuffix: "+",
    titleRemainder: "Deployed Projects",
    organization: "Full-Stack Applications",
    date: "2024 — 2026",
    description:
      "Developed and deployed functional web platforms spanning real-time multiplayer WebSockets, TMDB movie discovery, and MERN expense tracking.",
    icon: Layers,
    link: "https://github.com/TrikamDevasi?tab=repositories",
    linkLabel: "GitHub Repositories",
  },
  {
    id: "04",
    title: "Course Certifications",
    statDisplay: "4+",
    organization: "Sololearn Verified",
    date: "2023 — 2024",
    description:
      "Completed certification tracks in JavaScript, HTML5/CSS3, Python Core, and C++ programming.",
    icon: BookCheck,
    link: "/certifications",
    linkLabel: "View Certificates",
  },
];

const AchievementsSection = () => {
  const [activeId, setActiveId] = useState<string>("01");
  const active = achievements.find((a) => a.id === activeId) || achievements[0];
  const ActiveIcon = active.icon;

  return (
    <SectionWrapper
      id="achievements"
      title="Milestones"
      subtitle="Select a milestone to inspect competitive results and engineering proof"
    >
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive Selector List */}
        <div className="lg:col-span-7 divide-y divide-border border border-border rounded-xl overflow-hidden bg-surface shadow-hard-sm">
          {achievements.map((achievement) => {
            const isSelected = achievement.id === activeId;
            return (
              <button
                key={achievement.id}
                type="button"
                onClick={() => {
                  playClickSound(1000, 0.03);
                  setActiveId(achievement.id);
                }}
                className={`w-full text-left flex items-center justify-between gap-4 p-5 transition-colors cursor-pointer ${
                  isSelected ? "bg-surface-elevated" : "bg-surface hover:bg-surface-hover"
                }`}
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span
                    className={`font-mono text-xs font-bold w-6 shrink-0 ${
                      isSelected ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {achievement.id}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-bold text-foreground text-base flex items-center gap-1.5">
                      {achievement.countValue !== undefined ? (
                        <>
                          <AnimatedCounter
                            value={achievement.countValue}
                            prefix={achievement.countPrefix}
                            suffix={achievement.countSuffix}
                            className="text-primary font-mono font-bold"
                          />
                          <span className="truncate">{achievement.titleRemainder}</span>
                        </>
                      ) : (
                        <span>{achievement.title}</span>
                      )}
                    </h3>
                    <p className="text-xs font-mono text-muted-foreground truncate">
                      {achievement.organization} · {achievement.date}
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  size={16}
                  className={`shrink-0 transition-transform ${
                    isSelected ? "text-primary translate-x-0.5 -translate-y-0.5" : "text-muted-foreground"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Right: Sticky Spotlight Centerpiece */}
        <div className="lg:col-span-5 editorial-card p-6 sm:p-7 lg:sticky lg:top-28">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between border-b border-border pb-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary font-bold">
                  SPOTLIGHT // {active.id}
                </span>
                <ActiveIcon size={18} className="text-primary" />
              </div>

              <div className="font-serif italic text-5xl sm:text-6xl text-foreground leading-none">
                {active.statDisplay}
              </div>

              <div>
                <h4 className="font-tight font-bold text-lg text-foreground">
                  {active.title}
                </h4>
                <p className="font-mono text-xs text-muted-foreground mt-0.5">
                  {active.organization} · {active.date}
                </p>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {active.description}
              </p>

              <div className="pt-2">
                {active.link.startsWith("http") ? (
                  <a
                    href={active.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary w-full justify-center"
                  >
                    <span>{active.linkLabel}</span>
                    <ExternalLink size={13} />
                  </a>
                ) : (
                  <Link href={active.link} className="btn-primary w-full justify-center">
                    <span>{active.linkLabel}</span>
                    <ExternalLink size={13} />
                  </Link>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default AchievementsSection;
