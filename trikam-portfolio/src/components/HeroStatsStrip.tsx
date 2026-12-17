"use client";

import { Trophy, Code2, Layers, GitBranch } from "lucide-react";
import AnimatedCounter from "./AnimatedCounter";

const stats = [
  {
    icon: Trophy,
    value: 3,
    suffix: "rd",
    label: "Podium Finish",
    meta: "SU Hackathon '26 (50+ Teams)",
  },
  {
    icon: Code2,
    value: 250,
    suffix: "+",
    label: "LeetCode Solved",
    meta: "DSA & Algorithms in C++",
  },
  {
    icon: Layers,
    value: 6,
    suffix: "+",
    label: "Production Systems",
    meta: "Full-Stack Web & Real-Time",
  },
  {
    icon: GitBranch,
    value: 40,
    suffix: "+",
    label: "Open Source Repos",
    meta: "Public Repositories on GitHub",
  },
];

const HeroStatsStrip = () => {
  return (
    <div className="w-full max-w-[1400px] mx-auto relative z-20">
      <div className="grid grid-cols-2 lg:grid-cols-4 border border-border rounded-xl overflow-hidden bg-surface shadow-hard-sm divide-y lg:divide-y-0 lg:divide-x divide-border">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className="flex items-start gap-3.5 p-4 sm:p-5 hover:bg-surface-hover transition-colors group"
            >
              <div className="p-2 rounded-lg bg-surface-elevated border border-border text-muted-foreground group-hover:text-primary group-hover:border-primary/40 transition-colors shrink-0 mt-0.5">
                <Icon size={15} />
              </div>

              <div className="flex flex-col min-w-0">
                <div className="flex items-baseline gap-1 font-serif text-2xl sm:text-3xl text-foreground tracking-tight leading-none mb-1">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    className="text-primary font-serif font-normal"
                  />
                </div>
                <span className="text-xs font-semibold text-foreground truncate">
                  {stat.label}
                </span>
                <span className="text-[10px] font-mono text-muted-foreground truncate mt-0.5">
                  {stat.meta}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HeroStatsStrip;
