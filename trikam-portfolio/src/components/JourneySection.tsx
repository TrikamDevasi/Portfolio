import Link from "next/link";
import { GraduationCap, Trophy, Code2, Smartphone, ArrowUpRight } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import { JOURNAL_ENTRIES } from "@/data/portfolioData";

const MILESTONE_ICONS = [Trophy, Code2, GraduationCap, Smartphone];

const JourneySection = () => {
  return (
    <SectionWrapper
      id="journey"
      title="Development Journey"
      subtitle="Verified academic foundation, national hackathons, and continuous engineering growth"
    >
      <div className="max-w-[1400px] mx-auto space-y-10">
        {/* Authentic Milestone Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {JOURNAL_ENTRIES.map((entry, idx) => {
            const Icon = MILESTONE_ICONS[idx % MILESTONE_ICONS.length];
            return (
              <article
                key={`${entry.date}-${entry.title}`}
                className="editorial-card p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-border">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
                      {entry.tag}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {entry.date}
                      </span>
                      <Icon size={14} className="text-muted-foreground" />
                    </div>
                  </div>
                  <h3 className="text-base sm:text-lg font-tight font-bold text-foreground mb-2 leading-snug">
                    {entry.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {entry.detail}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Supporting Artifact Archives (Verified Hackathons, Certificates & Case Studies) */}
        <div className="p-5 sm:p-6 rounded-xl bg-surface border border-border flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-hard-sm">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary font-bold block mb-1">
              VERIFIED ARTIFACTS &amp; LABS
            </span>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Explore documented hackathon participation photos, verified certificates, and architecture case studies.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              href="/hackathons"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-border bg-surface-elevated text-xs font-mono text-foreground hover:border-foreground transition-colors"
            >
              <span>Hackathons</span>
              <ArrowUpRight size={13} />
            </Link>
            <Link
              href="/certifications"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-border bg-surface-elevated text-xs font-mono text-foreground hover:border-foreground transition-colors"
            >
              <span>Certificates</span>
              <ArrowUpRight size={13} />
            </Link>
            <Link
              href="/incidents"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-border bg-surface-elevated text-xs font-mono text-foreground hover:border-foreground transition-colors"
            >
              <span>Case Studies</span>
              <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default JourneySection;
