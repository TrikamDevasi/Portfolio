import { Terminal, MapPin, Briefcase } from "lucide-react";
import SectionWrapper from "./SectionWrapper";

const AboutSection = () => {
  return (
    <SectionWrapper id="about" title="About" subtitle="Background, craft, and engineering focus">
      <div className="space-y-12 max-w-[1400px] mx-auto">
        {/* ── Editorial Spread ── */}
        <div className="grid md:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="md:col-span-7">
            <div className="flex items-center gap-2.5 mb-4 text-primary">
              <Terminal size={15} />
              <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em]">
                Engineering Profile
              </span>
            </div>

            <blockquote className="text-xl sm:text-2xl font-serif italic text-foreground leading-snug mb-5">
              &ldquo;I build practical, resilient web software — connecting crisp React interfaces
              with scalable Node.js backends and real-time event engines.&rdquo;
            </blockquote>

            <p className="text-muted-foreground leading-relaxed mb-4 text-sm sm:text-base">
              I&apos;m a Computer Science Engineering student focused on building complete, working
              software—combining clean TypeScript interfaces, server-authoritative WebSocket &amp; REST
              APIs, and practical MongoDB and Redis data flows.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-muted-foreground pt-3 border-t border-border">
              <span className="flex items-center gap-1.5 text-foreground">
                <MapPin size={13} className="text-primary shrink-0" />
                Ahmedabad, India
              </span>
              <span className="text-subtle-foreground" aria-hidden="true">/</span>
              <span className="flex items-center gap-1.5">
                <Briefcase size={13} className="text-primary shrink-0" />
                Open to Software Engineering Internships
              </span>
            </div>
          </div>

          {/* ── Dossier Card ── */}
          <div className="md:col-span-5 editorial-card p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                DOSSIER // 2026
              </span>
              <span className="w-2 h-2 rounded-full bg-primary" />
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-primary font-semibold mb-1">
                What I Build
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Full-stack web applications, real-time WebSocket platforms, and AI-assisted software.
              </p>
            </div>
            <div className="border-t border-border/60 pt-4">
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-primary font-semibold mb-1">
                Currently Learning
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                React Native mobile architecture, PostgreSQL relational schemas, Redis caching patterns, and C/C++ algorithms.
              </p>
            </div>
            <div className="border-t border-border/60 pt-4">
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-primary font-semibold mb-1">
                Education
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                B.Tech CSE (2025–2029) at Swaminarayan University, Kalol.
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default AboutSection;
