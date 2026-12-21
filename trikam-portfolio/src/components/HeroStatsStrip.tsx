"use client";

import { useEffect, useState } from "react";
import { Trophy, Code2, Layers, GitBranch } from "lucide-react";
import AnimatedCounter from "./AnimatedCounter";
import { VERIFIED_PROJECTS } from "@/data/portfolioData";

const HeroStatsStrip = () => {
  const [repoCount, setRepoCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    fetch("https://api.github.com/users/TrikamDevasi")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { public_repos?: number } | null) => {
        if (active && data && typeof data.public_repos === "number") {
          setRepoCount(data.public_repos);
        }
      })
      .catch(() => {
        // Leave null to avoid displaying fabricated or stale counts
      });
    return () => {
      active = false;
    };
  }, []);

  const stats = [
    {
      icon: Trophy,
      value: 3,
      suffix: "rd",
      label: "SU Hackathon '26",
      meta: "50+ Participating Teams",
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
      value: VERIFIED_PROJECTS.length,
      suffix: "",
      label: "Featured Systems",
      meta: "Verified Full-Stack & Real-Time",
    },
    {
      icon: GitBranch,
      value: repoCount,
      suffix: "",
      label: "GitHub Repositories",
      meta: repoCount !== null ? "Live via GitHub API" : "github.com/TrikamDevasi",
    },
  ];

  return (
    <div className="w-full max-w-[1400px] mx-auto relative z-20">
      <div className="grid grid-cols-2 lg:grid-cols-4 border border-border rounded-xl overflow-hidden bg-surface shadow-hard-sm divide-y lg:divide-y-0 lg:divide-x divide-border">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="flex items-start gap-3.5 p-4 sm:p-5 hover:bg-surface-hover transition-colors group"
            >
              <div className="p-2 rounded-lg bg-surface-elevated border border-border text-muted-foreground group-hover:text-primary group-hover:border-primary/40 transition-colors shrink-0 mt-0.5">
                <Icon size={15} />
              </div>

              <div className="flex flex-col min-w-0">
                <div className="flex items-baseline gap-1 font-serif text-2xl sm:text-3xl text-foreground tracking-tight leading-none mb-1">
                  {stat.value !== null ? (
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      className="text-primary font-serif font-normal"
                    />
                  ) : (
                    <span className="text-primary font-serif font-normal text-xl">Active</span>
                  )}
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
