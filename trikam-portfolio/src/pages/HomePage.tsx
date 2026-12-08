import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import KineticMarquee from "@/components/KineticMarquee";
import PageTransition from "@/components/PageTransition";
import PagePager from "@/components/PagePager";
import { playClickSound } from "@/lib/audio";

const CHAPTERS = [
  {
    num: "01",
    title: "About & Capabilities",
    italic: "Story",
    desc: "Engineering background, chronology, and interactive tech stack playground.",
    to: "/about",
    meta: "PROFILE · STACK",
  },
  {
    num: "02",
    title: "Selected Work",
    italic: "Chambers",
    desc: "Explore 7 full-stack, real-time WebSocket, and AI systems with interactive architecture pipelines.",
    to: "/projects",
    meta: "7 SYSTEMS · LIVE DEMOS",
  },
  {
    num: "03",
    title: "Hackathons &",
    italic: "Milestones",
    desc: "3rd Place at SU Hackathon 2026, 250+ LeetCode problems solved, and event gallery.",
    to: "/hackathons",
    meta: "AWARDS · PROOF",
  },
  {
    num: "04",
    title: "Credentials &",
    italic: "UI/UX Lab",
    desc: "IIT Bombay, IISc Bangalore & verified certificates alongside Figma prototypes.",
    to: "/certifications",
    meta: "CERTIFICATES · FIGMA",
  },
  {
    num: "05",
    title: "Engineering",
    italic: "Telemetry",
    desc: "Live GitHub commit velocity, repository breakdown, and coding activity.",
    to: "/github",
    meta: "GITHUB · STATS",
  },
  {
    num: "06",
    title: "Start a",
    italic: "Conversation",
    desc: "Open to Software Engineering internships, collaborations, and technical chats.",
    to: "/contact",
    meta: "DIRECT MESSAGE",
  },
];

const HomePage = () => {
  return (
    <PageTransition topPadding={false}>
      <HeroSection />
      <KineticMarquee />

      {/* ── Chapter Directory Portal ── */}
      <section className="section-padding border-b border-border/60">
        <div className="w-full max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-10 border-b border-border">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="section-accent-line" />
                <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-primary">
                  PORTFOLIO CHAPTERS
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-tight font-extrabold tracking-tight text-foreground">
                Choose a{" "}
                <span className="font-serif italic font-normal text-primary">
                  Chapter
                </span>
              </h2>
            </div>
            <p className="text-sm font-serif italic text-muted-foreground max-w-md md:text-right">
              Navigate page by page through projects, competitive sprints, and engineering telemetry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CHAPTERS.map((ch) => (
              <Link
                key={ch.to}
                to={ch.to}
                onClick={() => playClickSound(1000, 0.03)}
                className="editorial-card p-6 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-bold text-primary">
                      {ch.num}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      {ch.meta}
                    </span>
                  </div>
                  <h3 className="text-xl font-tight font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {ch.title}{" "}
                    <span className="font-serif italic font-normal text-primary">
                      {ch.italic}
                    </span>
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-6">
                    {ch.desc}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-border/60 font-mono text-xs uppercase tracking-wider text-foreground">
                  <span>Open Page</span>
                  <ArrowUpRight
                    size={15}
                    className="text-primary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PagePager currentPath="/" />
    </PageTransition>
  );
};

export default HomePage;
