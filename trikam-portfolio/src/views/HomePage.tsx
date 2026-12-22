import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import JourneySection from "@/components/JourneySection";
import GitHubStatsSection from "@/components/GitHubStatsSection";
import ContactSection from "@/components/ContactSection";

const LAB_LINKS = [
  { label: "API Sandbox", href: "/api-lab", desc: "Inspect live REST handlers" },
  { label: "Case Studies", href: "/incidents", desc: "Engineering bug write-ups" },
  { label: "Decision Engine", href: "/decisions", desc: "Architecture trade-offs" },
  { label: "Recruiter Brief", href: "/recruiter", desc: "60-second summary view" },
];

const HomePage = () => {
  return (
    <div>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <JourneySection />
      <GitHubStatsSection />
      <ContactSection />

      {/* Compact Secondary Labs Strip */}
      <section aria-label="Additional Engineering Pages" className="py-10 px-6 md:px-12 bg-surface/50">
        <div className="w-full max-w-[1400px] mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            MORE TECHNICAL EXPLORATIONS
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full lg:w-auto">
            {LAB_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-4 py-2.5 rounded-xl border border-border bg-surface-elevated hover:border-foreground transition-colors flex items-center justify-between gap-2 group"
              >
                <div className="min-w-0">
                  <span className="block font-mono text-xs font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                    {item.label}
                  </span>
                  <span className="block text-[10px] text-muted-foreground truncate">
                    {item.desc}
                  </span>
                </div>
                <ArrowUpRight size={13} className="text-muted-foreground group-hover:text-primary shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
