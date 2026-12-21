import { GraduationCap, Code2, Trophy, Terminal, MapPin, Briefcase } from "lucide-react";
import SectionWrapper from "./SectionWrapper";

const timeline = [
  {
    period: "2026",
    title: "Full-Stack Products & National Hackathons",
    institution: "SIH 2026 · Tic-Tech-Toe · SU Hackathon",
    description:
      "Secured 3rd Place at SU Hackathon 2026 (50+ teams) and shipped full-stack Next.js, TypeScript, Express, MongoDB, and Redis applications including PriceIQ, Ryyvora AI, AgentTrio, and Kanso Market.",
    icon: Trophy,
  },
  {
    period: "2025 — 2029",
    title: "B.Tech in Computer Science & Engineering",
    institution: "Swaminarayan University, Kalol",
    description:
      "Pursuing undergraduate studies in Data Structures & Algorithms (250+ LeetCode solved in C++), DBMS, OOP, and Computer Networks.",
    icon: GraduationCap,
  },
  {
    period: "2024 — 2025",
    title: "Core Web Engineering & Real-Time Servers",
    institution: "Foundations & WebSockets",
    description:
      "Transitioned from C++ fundamentals into web engineering—building Socket.io + chess.js multiplayer game servers and Next.js + MongoDB applications.",
    icon: Code2,
  },
];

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
                Advanced Data Structures &amp; Algorithms in C++, distributed caching, and containerized deployments.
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

        {/* ── Timeline Ledger ── */}
        <div>
          <div className="flex items-center gap-2.5 mb-5">
            <span className="text-primary font-mono text-xs font-bold">//</span>
            <h3 className="text-sm font-mono uppercase tracking-[0.14em] text-foreground font-semibold">
              Chronology
            </h3>
          </div>
          <div className="grid sm:grid-cols-3 border border-border rounded-xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-border bg-surface shadow-hard-sm">
            {timeline.map((item) => (
              <div
                key={item.period}
                className="p-6 flex flex-col h-full hover:bg-surface-hover transition-colors duration-200"
              >
                <div className="flex items-center justify-between mb-3">
                  <item.icon size={16} className="text-primary" />
                  <span className="text-[11px] font-mono font-semibold text-muted-foreground px-2 py-0.5 rounded-full border border-border bg-surface-elevated">
                    {item.period}
                  </span>
                </div>
                <h4 className="font-tight font-bold text-foreground text-base mb-1 leading-snug">
                  {item.title}
                </h4>
                <p className="text-[11px] font-mono text-primary mb-2.5">{item.institution}</p>
                <p className="text-xs text-muted-foreground leading-relaxed mt-auto">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default AboutSection;
