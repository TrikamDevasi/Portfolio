import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { playClickSound } from "@/lib/audio";

export interface PageOrderItem {
  path: string;
  num: string;
  title: string;
}

export const PAGE_ORDER: PageOrderItem[] = [
  { path: "/", num: "00", title: "Home" },
  { path: "/about", num: "01", title: "About & Capabilities" },
  { path: "/projects", num: "02", title: "Selected Work" },
  { path: "/hackathons", num: "03", title: "Hackathons & Milestones" },
  { path: "/certifications", num: "04", title: "Credentials & UI/UX" },
  { path: "/github", num: "05", title: "Telemetry" },
  { path: "/contact", num: "06", title: "Contact" },
];

interface PagePagerProps {
  currentPath: string;
}

const PagePager = ({ currentPath }: PagePagerProps) => {
  const idx = PAGE_ORDER.findIndex((p) => p.path === currentPath);
  const currentIdx = idx === -1 ? 0 : idx;
  const prev = currentIdx > 0 ? PAGE_ORDER[currentIdx - 1] : null;
  const next = currentIdx < PAGE_ORDER.length - 1 ? PAGE_ORDER[currentIdx + 1] : null;

  return (
    <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 py-10">
      <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-4 p-4 sm:p-5 rounded-xl bg-surface border border-border shadow-hard-sm">
        {/* Previous */}
        <div className="flex justify-start">
          {prev ? (
            <Link
              to={prev.path}
              onClick={() => playClickSound(900, 0.03)}
              className="group inline-flex items-center gap-3 text-left hover:text-primary transition-colors"
            >
              <span className="p-2 rounded-full border border-border bg-surface-elevated group-hover:border-foreground transition-colors">
                <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
              </span>
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Previous · {prev.num}
                </span>
                <span className="font-tight font-bold text-sm text-foreground group-hover:text-primary transition-colors">
                  {prev.title}
                </span>
              </div>
            </Link>
          ) : (
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground/50">
              Start of Edition
            </span>
          )}
        </div>

        {/* Center Indicator */}
        <div className="text-center font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
          PAGE <span className="text-primary font-bold">{PAGE_ORDER[currentIdx].num}</span> / 06
        </div>

        {/* Next */}
        <div className="flex justify-end">
          {next ? (
            <Link
              to={next.path}
              onClick={() => playClickSound(1000, 0.03)}
              className="group inline-flex items-center gap-3 text-right hover:text-primary transition-colors"
            >
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Next · {next.num}
                </span>
                <span className="font-tight font-bold text-sm text-foreground group-hover:text-primary transition-colors">
                  {next.title}
                </span>
              </div>
              <span className="p-2 rounded-full border border-border bg-surface-elevated group-hover:border-foreground transition-colors">
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          ) : (
            <Link
              to="/"
              onClick={() => playClickSound(1000, 0.03)}
              className="btn-secondary"
            >
              Back to Home ↗
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default PagePager;
