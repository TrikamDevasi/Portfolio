import { ReactNode } from "react";

interface SectionWrapperProps {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  sectionIndex?: number;
}

const sectionNumberMap: Record<string, string> = {
  about: "01 / ABOUT",
  projects: "02 / FEATURED PROJECTS",
  skills: "03 / SKILLS",
  journey: "04 / DEVELOPMENT JOURNEY",
  github: "05 / GITHUB ACTIVITY",
  contact: "06 / CONTACT",
  hackathons: "MILESTONES / HACKATHONS",
  achievements: "MILESTONES",
  certifications: "CREDENTIALS",
  figma: "UI & UX LAB",
};

const SectionWrapper = ({ id, title, subtitle, children, sectionIndex }: SectionWrapperProps) => {
  const sectionLabel =
    sectionNumberMap[id] ||
    (sectionIndex ? `0${sectionIndex} / ${id.toUpperCase()}` : id.toUpperCase());

  return (
    <section id={id} className="section-padding scroll-mt-20 relative border-b border-border/60">
      <div className="w-full mx-auto max-w-[1400px] relative z-10">
        <div className="mb-10 md:mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-6 border-b border-border">
          <div>
            <div className="flex items-center gap-3 mb-2.5">
              <div className="section-accent-line" />
              <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-primary">
                {sectionLabel}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-tight font-extrabold tracking-[-0.03em] leading-[1.18] text-foreground">
              {title}
            </h2>
          </div>

          {subtitle && (
            <p className="text-sm font-serif italic text-muted-foreground max-w-md md:text-right">
              {subtitle}
            </p>
          )}
        </div>

        {children}
      </div>
    </section>
  );
};

export default SectionWrapper;
