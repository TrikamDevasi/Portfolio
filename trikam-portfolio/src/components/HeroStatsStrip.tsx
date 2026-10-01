import { Trophy, Code2, Layers, GitBranch } from "lucide-react";
import AnimatedCounter from "./AnimatedCounter";

const stats = [
  {
    icon: Trophy,
    value: 3,
    suffix: "rd",
    label: "Podium Finish",
    meta: "SU Hackathon '26 (50+ Teams)",
    accent: "text-amber-400",
  },
  {
    icon: Code2,
    value: 250,
    suffix: "+",
    label: "LeetCode Solved",
    meta: "DSA & Algorithms in C++",
    accent: "text-primary",
  },
  {
    icon: Layers,
    value: 6,
    suffix: "+",
    label: "Production Deployments",
    meta: "Full-Stack Web & Real-Time",
    accent: "text-emerald-400",
  },
  {
    icon: GitBranch,
    value: 40,
    suffix: "+",
    label: "Open Source Repos",
    meta: "Public Repositories on GitHub",
    accent: "text-primary",
  },
];

const HeroStatsStrip = () => {
  return (
    <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 -mt-4 sm:-mt-6 mb-12 sm:mb-16 relative z-20">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-surface/80 backdrop-blur-md border border-border shadow-sm">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className="flex items-center gap-3.5 p-3 sm:p-3.5 rounded-lg bg-surface-elevated/40 hover:bg-surface-elevated hover:border-border-hover border border-transparent transition-all duration-200 group"
            >
              <div className="p-2 sm:p-2.5 rounded-md bg-surface border border-border text-muted-foreground group-hover:text-primary transition-colors shrink-0">
                <Icon size={16} />
              </div>

              <div className="flex flex-col min-w-0">
                <div className="flex items-baseline gap-1 font-mono font-bold text-lg sm:text-xl text-foreground tracking-tight">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    className={stat.accent}
                  />
                </div>
                <span className="text-xs font-semibold text-foreground/90 truncate">
                  {stat.label}
                </span>
                <span className="text-[10px] font-mono text-muted-foreground truncate">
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
