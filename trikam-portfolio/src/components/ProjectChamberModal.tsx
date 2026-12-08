import { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  X,
  ExternalLink,
  Github,
  Figma,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Cpu,
  ArrowDown,
} from "lucide-react";
import type { Project } from "./ProjectCard";
import { playClickSound } from "@/lib/audio";

interface ProjectChamberModalProps {
  projects: Project[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

const ProjectChamberModal = ({
  projects,
  activeIndex,
  onClose,
  onSelectIndex,
}: ProjectChamberModalProps) => {
  const shouldReduceMotion = useReducedMotion();
  const [selectedNodeIdx, setSelectedNodeIdx] = useState<number>(0);

  const project = activeIndex !== null ? projects[activeIndex] : null;

  useEffect(() => {
    setSelectedNodeIdx(0);
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        onSelectIndex((activeIndex + 1) % projects.length);
      }
      if (e.key === "ArrowLeft") {
        onSelectIndex((activeIndex - 1 + projects.length) % projects.length);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeIndex, projects.length, onClose, onSelectIndex]);

  if (!project || activeIndex === null) return null;

  const archNodes = (
    project.architectureDetails?.filter((n) => !n.startsWith("↓")) || [
      `${project.name} Client Interface`,
      "Application State & Routing",
      `${project.tech.slice(0, 3).join(" · ")} Core`,
      "Production Deployment",
    ]
  );

  const chamberNum = String(activeIndex + 1).padStart(2, "0");
  const totalNum = String(projects.length).padStart(2, "0");

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${project.name} Interactive Chamber`}
        className="fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-6 md:p-10"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-background/85 backdrop-blur-md"
        />

        {/* Portal Chamber Container */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 12 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl bg-surface border border-foreground/80 shadow-hard p-6 sm:p-8 md:p-10"
        >
          {/* Top Chamber Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-border">
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-1 rounded-full bg-primary/15 border border-primary/40 text-primary font-mono text-[11px] font-bold tracking-widest uppercase">
                CHAMBER {chamberNum} / {totalNum}
              </span>
              <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                {project.category}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  playClickSound(900, 0.03);
                  onSelectIndex((activeIndex - 1 + projects.length) % projects.length);
                }}
                aria-label="Previous project chamber"
                className="p-2 rounded-full border border-border bg-surface-elevated text-foreground hover:border-foreground transition-colors cursor-pointer"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => {
                  playClickSound(900, 0.03);
                  onSelectIndex((activeIndex + 1) % projects.length);
                }}
                aria-label="Next project chamber"
                className="p-2 rounded-full border border-border bg-surface-elevated text-foreground hover:border-foreground transition-colors cursor-pointer"
              >
                <ChevronRight size={16} />
              </button>
              <button
                type="button"
                onClick={() => {
                  playClickSound(850, 0.03);
                  onClose();
                }}
                aria-label="Close chamber"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-surface-elevated text-foreground font-mono text-[11px] uppercase tracking-wider hover:border-foreground cursor-pointer ml-1"
              >
                <span>Exit</span>
                <X size={14} />
              </button>
            </div>
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Narrative, Features & Actions */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h2 className="text-3xl sm:text-4xl font-tight font-extrabold text-foreground tracking-tight mb-1">
                  {project.name}
                </h2>
                <p className="text-lg font-serif italic text-primary">
                  {project.tagline}
                </p>
              </div>

              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {project.description}
              </p>

              {project.keyFeatures && project.keyFeatures.length > 0 && (
                <div className="p-5 rounded-xl bg-surface-elevated border border-border space-y-2.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary font-bold block">
                    Engineering Highlights
                  </span>
                  {project.keyFeatures.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/90">
                      <CheckCircle2 size={15} className="text-primary shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Tech Stack */}
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground block mb-2.5">
                  Technology Stack
                </span>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="skill-badge">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <ExternalLink size={14} />
                    <span>Launch Live Demo</span>
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    <Github size={14} />
                    <span>Source Code</span>
                  </a>
                )}
                {project.figma && (
                  <a
                    href={project.figma}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    <Figma size={14} />
                    <span>Figma Prototype</span>
                  </a>
                )}
              </div>
            </div>

            {/* Right: Interactive Architecture Explorer */}
            <div className="lg:col-span-5 p-5 rounded-xl bg-surface-elevated border border-border space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div className="flex items-center gap-2">
                  <Cpu size={14} className="text-primary" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-foreground font-semibold">
                    Interactive Pipeline
                  </span>
                </div>
                <span className="font-mono text-[10px] text-muted-foreground">
                  Click any node
                </span>
              </div>

              <div className="flex flex-col items-center gap-1.5">
                {archNodes.map((node, idx) => {
                  const isSelected = selectedNodeIdx === idx;
                  return (
                    <div key={idx} className="w-full flex flex-col items-center">
                      <button
                        type="button"
                        onClick={() => {
                          playClickSound(1100, 0.03);
                          setSelectedNodeIdx(idx);
                        }}
                        className={`w-full px-3.5 py-2.5 rounded-lg border font-mono text-xs text-left transition-all cursor-pointer flex items-center justify-between ${
                          isSelected
                            ? "bg-foreground text-background border-foreground font-bold shadow-hard-sm"
                            : "bg-surface border-border text-muted-foreground hover:text-foreground hover:border-foreground"
                        }`}
                      >
                        <span>{node}</span>
                        <span className="text-[10px] opacity-70">
                          0{idx + 1}
                        </span>
                      </button>
                      {idx < archNodes.length - 1 && (
                        <ArrowDown size={13} className="text-primary/70 my-1" />
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="p-3.5 rounded-lg bg-surface border border-border">
                <span className="font-mono text-[10px] uppercase tracking-wider text-primary block mb-1">
                  Layer 0{selectedNodeIdx + 1} // Active Node
                </span>
                <p className="text-xs font-mono text-foreground">
                  {archNodes[selectedNodeIdx]}
                </p>
                {project.deploymentNote && (
                  <p className="text-[11px] text-muted-foreground mt-2 pt-2 border-t border-border/60 leading-relaxed">
                    {project.deploymentNote}
                  </p>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ProjectChamberModal;
