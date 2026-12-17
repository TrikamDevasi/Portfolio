"use client";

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
  Play,
  Pause,
  RotateCcw,
  StepForward,
  GitBranch,
  Layers,
  Info,
  Monitor,
} from "lucide-react";
import ArchitectureGraph from "./ArchitectureGraph";
import type { EnrichedProject } from "@/data/portfolioData";
import { playClickSound } from "@/lib/audio";

interface ProjectChamberModalProps {
  projects: EnrichedProject[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

type XRayTab = "identity" | "architecture" | "journey" | "decisions";

const ProjectChamberModal = ({
  projects,
  activeIndex,
  onClose,
  onSelectIndex,
}: ProjectChamberModalProps) => {
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<XRayTab>("identity");
  const [selectedNodeIdx, setSelectedNodeIdx] = useState<number>(0);
  const [journeyStep, setJourneyStep] = useState<number>(0);
  const [isPlayingJourney, setIsPlayingJourney] = useState<boolean>(false);
  const [showLiveFrame, setShowLiveFrame] = useState<boolean>(false);

  const project = activeIndex !== null ? projects[activeIndex] : null;

  useEffect(() => {
    setSelectedNodeIdx(0);
    setJourneyStep(0);
    setIsPlayingJourney(false);
    setShowLiveFrame(false);
  }, [activeIndex]);

  // Animated Request Journey playback
  useEffect(() => {
    if (!isPlayingJourney || !project) return;
    const stages = project.requestJourney;
    if (journeyStep >= stages.length - 1) {
      setIsPlayingJourney(false);
      return;
    }
    const timer = setTimeout(() => {
      setJourneyStep((prev) => prev + 1);
    }, 1150);
    return () => clearTimeout(timer);
  }, [isPlayingJourney, journeyStep, project]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onSelectIndex((activeIndex + 1) % projects.length);
      if (e.key === "ArrowLeft") onSelectIndex((activeIndex - 1 + projects.length) % projects.length);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeIndex, projects.length, onClose, onSelectIndex]);

  if (!project || activeIndex === null) return null;

  const xrayNodes = project.xrayNodes;
  const activeNode = xrayNodes[selectedNodeIdx] || xrayNodes[0];
  const stages = project.requestJourney;
  const activeStage = stages[journeyStep] || stages[0];

  const chamberNum = String(activeIndex + 1).padStart(2, "0");
  const totalNum = String(projects.length).padStart(2, "0");

  const tabs: { id: XRayTab; label: string; icon: typeof Info }[] = [
    { id: "identity", label: "01 · Product Identity", icon: Info },
    { id: "architecture", label: "02 · System Architecture", icon: Cpu },
    { id: "journey", label: "03 · Request Journey", icon: Play },
    { id: "decisions", label: "04 · Engineering Decisions", icon: GitBranch },
  ];

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${project.name} Project X-Ray`}
        className="fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-6 md:p-8"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-background/88 backdrop-blur-md"
        />

        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl bg-surface border border-foreground/80 shadow-hard p-5 sm:p-8"
        >
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-5 border-b border-border">
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-1 rounded-full bg-primary/15 border border-primary/40 text-primary font-mono text-[11px] font-bold tracking-widest uppercase">
                PROJECT X-RAY · {chamberNum}/{totalNum}
              </span>
              <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground hidden sm:inline">
                {project.status || project.category}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  playClickSound(900, 0.03);
                  onSelectIndex((activeIndex - 1 + projects.length) % projects.length);
                }}
                aria-label="Previous project"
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
                aria-label="Next project"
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
                aria-label="Close Project X-Ray"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-surface-elevated text-foreground font-mono text-[11px] uppercase tracking-wider hover:border-foreground cursor-pointer ml-1"
              >
                <span>Exit</span>
                <X size={14} />
              </button>
            </div>
          </div>

          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-3xl sm:text-4xl font-tight font-extrabold text-foreground tracking-tight">
                {project.name}
              </h2>
              <p className="text-base sm:text-lg font-serif italic text-primary mt-0.5">
                {project.tagline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-primary !py-2 !px-4">
                  <ExternalLink size={13} />
                  <span>Live Demo</span>
                </a>
              )}
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-secondary !py-2 !px-4">
                  <Github size={13} />
                  <span>GitHub</span>
                </a>
              )}
              {project.figma && (
                <a href={project.figma} target="_blank" rel="noopener noreferrer" className="btn-secondary !py-2 !px-4">
                  <Figma size={13} />
                  <span>Figma</span>
                </a>
              )}
            </div>
          </div>

          {/* X-Ray Navigation Tabs */}
          <div className="flex flex-wrap gap-2 pb-5 mb-6 border-b border-border">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    playClickSound(1000, 0.03);
                    setActiveTab(tab.id);
                  }}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full font-mono text-[11px] uppercase tracking-wider border transition-all cursor-pointer ${
                    isActive
                      ? "bg-foreground text-background border-foreground font-bold shadow-hard-sm"
                      : "bg-surface-elevated border-border text-muted-foreground hover:text-foreground hover:border-foreground"
                  }`}
                >
                  <Icon size={13} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            {activeTab === "identity" && (
              <motion.div
                key="identity"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6"
              >
                <div className="lg:col-span-7 space-y-5">
                  <div className="p-5 rounded-xl bg-surface-elevated border border-border space-y-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary font-bold block">
                      Problem Statement
                    </span>
                    <p className="text-sm text-foreground/90 leading-relaxed">{project.problem}</p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-surface-elevated border border-border">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block mb-1.5">
                        Intended Users
                      </span>
                      <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                        {project.intendedUsers}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-surface-elevated border border-border">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block mb-1.5">
                        Core Functionality
                      </span>
                      <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                        {project.mainFunctionality}
                      </p>
                    </div>
                  </div>

                  {/* Interactive Live Preview Frame */}
                  {project.live && (
                    <div className="rounded-xl border border-border bg-surface-elevated overflow-hidden">
                      <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-surface">
                        <div className="flex items-center gap-2 font-mono text-[11px] text-foreground">
                          <Monitor size={13} className="text-primary" />
                          <span className="truncate max-w-[220px] sm:max-w-xs">{project.live}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            playClickSound(1000, 0.03);
                            setShowLiveFrame((p) => !p);
                          }}
                          className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-primary text-primary-foreground font-bold cursor-pointer"
                        >
                          {showLiveFrame ? "Hide Preview" : "Load Live Frame"}
                        </button>
                      </div>
                      {showLiveFrame ? (
                        <div className="relative h-64 sm:h-72 bg-[#0D0D0D]">
                          <iframe
                            src={project.live}
                            title={`${project.name} Live Preview`}
                            className="w-full h-full border-0"
                            loading="lazy"
                            sandbox="allow-scripts allow-same-origin allow-forms"
                          />
                        </div>
                      ) : (
                        <div className="px-4 py-3 font-mono text-[11px] text-muted-foreground">
                          Click &ldquo;Load Live Frame&rdquo; to preview the deployed application inline, or open in a new tab.
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="lg:col-span-5 space-y-5">
                  {project.keyFeatures && (
                    <div className="p-5 rounded-xl bg-surface-elevated border border-border space-y-2.5">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary font-bold block">
                        Verified Results &amp; Features
                      </span>
                      {project.keyFeatures.map((feat, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/90">
                          <CheckCircle2 size={14} className="text-primary shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground block mb-2">
                      Technology Stack
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span key={t} className="skill-badge">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "architecture" && (
              <motion.div
                key="architecture"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-5 p-5 rounded-xl bg-surface-elevated border border-border space-y-2">
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-border">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-foreground font-semibold">
                      Live Data-Flow Graph
                    </span>
                    <Layers size={14} className="text-primary" />
                  </div>
                  <ArchitectureGraph
                    nodes={xrayNodes}
                    selectedIndex={selectedNodeIdx}
                    onSelect={(idx) => setSelectedNodeIdx(idx)}
                  />
                </div>

                <div className="lg:col-span-7 p-6 rounded-xl bg-surface-elevated border border-border space-y-4">
                  <div className="flex items-center justify-between border-b border-border pb-3">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-primary font-bold">
                        {activeNode.layer} LAYER
                      </span>
                      <h3 className="text-xl font-tight font-bold text-foreground">
                        {activeNode.label}
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs sm:text-sm">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block mb-1">
                        What It Does
                      </span>
                      <p className="text-foreground/90">{activeNode.role}</p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block mb-1">
                        Why It Exists
                      </span>
                      <p className="text-muted-foreground">{activeNode.whyItExists}</p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block mb-1">
                        Communication Path
                      </span>
                      <p className="text-muted-foreground">{activeNode.communicatesWith}</p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block mb-1">
                        Implementation Detail
                      </span>
                      <p className="font-mono text-xs text-primary bg-surface p-3 rounded-lg border border-border">
                        {activeNode.implementation}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "journey" && (
              <motion.div
                key="journey"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-5"
              >
                {/* Controls */}
                <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-surface-elevated border border-border">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        playClickSound(1000, 0.03);
                        if (journeyStep >= stages.length - 1 && !isPlayingJourney) {
                          setJourneyStep(0);
                        }
                        setIsPlayingJourney((p) => !p);
                      }}
                      className="btn-primary !py-2 !px-4"
                    >
                      {isPlayingJourney ? <Pause size={13} /> : <Play size={13} />}
                      <span>{isPlayingJourney ? "Pause" : "Trace Request"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        playClickSound(950, 0.03);
                        setIsPlayingJourney(false);
                        setJourneyStep((prev) => (prev + 1) % stages.length);
                      }}
                      className="btn-secondary !py-2 !px-3.5"
                    >
                      <StepForward size={13} />
                      <span>Next Step</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        playClickSound(850, 0.03);
                        setIsPlayingJourney(false);
                        setJourneyStep(0);
                      }}
                      className="btn-secondary !py-2 !px-3.5"
                    >
                      <RotateCcw size={13} />
                      <span>Replay</span>
                    </button>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">
                    STAGE <strong className="text-primary">0{journeyStep + 1}</strong> / 0{stages.length}
                  </span>
                </div>

                {/* Stage Stepper */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-2.5">
                  {stages.map((st, idx) => {
                    const isCurrent = idx === journeyStep;
                    const isPassed = idx < journeyStep;
                    return (
                      <button
                        key={st.step}
                        type="button"
                        onClick={() => {
                          setIsPlayingJourney(false);
                          setJourneyStep(idx);
                        }}
                        className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                          isCurrent
                            ? "bg-foreground text-background border-foreground shadow-hard-sm"
                            : isPassed
                            ? "bg-primary/10 border-primary/40 text-foreground"
                            : "bg-surface-elevated border-border text-muted-foreground hover:border-foreground"
                        }`}
                      >
                        <span className="font-mono text-[10px] uppercase tracking-wider block opacity-75">
                          0{st.step} · {st.actor}
                        </span>
                        <span className="font-tight font-bold text-xs sm:text-sm block mt-1">
                          {st.title}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Active Stage Inspector */}
                {activeStage && (
                  <div className="p-5 rounded-xl bg-surface-elevated border border-border space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-primary uppercase tracking-wider">
                        Stage 0{activeStage.step}: {activeStage.title}
                      </span>
                      <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-surface border border-border text-foreground">
                        {activeStage.actor}
                      </span>
                    </div>
                    <p className="font-mono text-xs text-primary bg-surface p-3 rounded-lg border border-border">
                      {activeStage.payload}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {activeStage.detail}
                    </p>
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === "decisions" && (
              <motion.div
                key="decisions"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                {project.engineeringDecisions.map((dec, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-xl bg-surface-elevated border border-border space-y-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h4 className="font-tight font-bold text-base text-foreground">
                        {dec.question}
                      </h4>
                      <span className="px-2.5 py-0.5 rounded-full bg-primary/15 border border-primary/40 text-primary font-mono text-[11px] font-semibold">
                        {dec.choice}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {dec.rationale}
                    </p>
                    <div className="grid sm:grid-cols-2 gap-3 pt-2 border-t border-border/60 text-xs">
                      <div>
                        <span className="font-mono uppercase text-[10px] text-muted-foreground block mb-0.5">
                          Alternatives Considered
                        </span>
                        <span className="text-foreground/90">{dec.alternatives}</span>
                      </div>
                      <div>
                        <span className="font-mono uppercase text-[10px] text-muted-foreground block mb-0.5">
                          Limitation / Next Version
                        </span>
                        <span className="text-foreground/90">{dec.limitationOrNext}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ProjectChamberModal;
