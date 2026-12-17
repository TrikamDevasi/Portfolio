"use client";

import { useState, useEffect } from "react";
import { Cpu, Terminal as TermIcon, BookOpen, Github, ExternalLink, Star, GitFork } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import PageTransition from "@/components/PageTransition";
import PagePager from "@/components/PagePager";
import SectionWrapper from "@/components/SectionWrapper";
import {
  VERIFIED_TECH_STACK,
  JOURNAL_ENTRIES,
  PROFILE,
  type TechItem,
} from "@/data/portfolioData";
import { playClickSound } from "@/lib/audio";

type WorkspaceApp = "stack" | "terminal" | "journal" | "github";

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
}

const WorkspacePage = () => {
  const [activeApp, setActiveApp] = useState<WorkspaceApp>("stack");
  const [selectedTech, setSelectedTech] = useState<TechItem>(VERIFIED_TECH_STACK[0]);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [repoStatus, setRepoStatus] = useState<"idle" | "loading" | "ready" | "fallback">("idle");

  useEffect(() => {
    if (activeApp !== "github" || repoStatus !== "idle") return;

    const loadRepos = async () => {
      setRepoStatus("loading");
      try {
        const cached = sessionStorage.getItem("trikam_github_repos");
        if (cached) {
          setRepos(JSON.parse(cached));
          setRepoStatus("ready");
          return;
        }
        const res = await fetch(
          "https://api.github.com/users/TrikamDevasi/repos?sort=updated&per_page=6"
        );
        if (!res.ok) throw new Error("GitHub API rate limit or error");
        const data: GitHubRepo[] = await res.json();
        sessionStorage.setItem("trikam_github_repos", JSON.stringify(data));
        setRepos(data);
        setRepoStatus("ready");
      } catch {
        setRepoStatus("fallback");
      }
    };

    loadRepos();
  }, [activeApp, repoStatus]);

  const apps: { id: WorkspaceApp; label: string; icon: typeof Cpu }[] = [
    { id: "stack", label: "01 · Tech Stack Explorer", icon: Cpu },
    { id: "terminal", label: "02 · Project Terminal", icon: TermIcon },
    { id: "journal", label: "03 · Developer Journal", icon: BookOpen },
    { id: "github", label: "04 · GitHub Explorer", icon: Github },
  ];

  const categories: TechItem["category"][] = ["Frontend", "Backend", "Database", "Tools"];

  return (
    <PageTransition>
      <SectionWrapper
        id="workspace"
        title="My Digital Workspace"
        subtitle="A refined developer workstation housing verified tools, activity logs, and live GitHub telemetry"
      >
        {/* Workstation App Bar */}
        <div className="flex flex-wrap gap-2.5 mb-6">
          {apps.map((app) => {
            const Icon = app.icon;
            const isSelected = activeApp === app.id;
            return (
              <button
                key={app.id}
                type="button"
                onClick={() => {
                  playClickSound(1000, 0.03);
                  setActiveApp(app.id);
                }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-mono text-xs uppercase tracking-wider border transition-all cursor-pointer ${
                  isSelected
                    ? "bg-foreground text-background border-foreground font-bold shadow-hard-sm"
                    : "bg-surface border-border text-muted-foreground hover:text-foreground hover:border-foreground"
                }`}
              >
                <Icon size={14} />
                <span>{app.label}</span>
              </button>
            );
          })}
        </div>

        {/* App Viewport */}
        <div className="editorial-card p-6 sm:p-8 min-h-[420px]">
          <AnimatePresence mode="wait">
            {activeApp === "stack" && (
              <motion.div
                key="stack"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-7 space-y-5">
                  {categories.map((cat) => (
                    <div key={cat}>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary font-bold block mb-2">
                        {cat}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {VERIFIED_TECH_STACK.filter((t) => t.category === cat).map((tech) => {
                          const active = selectedTech.name === tech.name;
                          return (
                            <button
                              key={tech.name}
                              type="button"
                              onClick={() => {
                                playClickSound(1050, 0.03);
                                setSelectedTech(tech);
                              }}
                              className={`skill-badge cursor-pointer ${
                                active
                                  ? "!bg-foreground !text-background !border-foreground shadow-hard-sm font-bold"
                                  : ""
                              }`}
                            >
                              {tech.name}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="lg:col-span-5 p-6 rounded-xl bg-surface-elevated border border-border space-y-4">
                  <div className="flex items-center justify-between border-b border-border pb-3">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-primary font-bold">
                      {selectedTech.category} // INSPECTOR
                    </span>
                  </div>
                  <h3 className="text-2xl font-tight font-bold text-foreground">
                    {selectedTech.name}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {selectedTech.purpose}
                  </p>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block mb-1.5">
                      Used In
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedTech.usedIn.map((u) => (
                        <span key={u} className="tag-mono">
                          {u}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-surface border border-border">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-primary block mb-1">
                      Implementation Example
                    </span>
                    <p className="font-mono text-xs text-foreground">{selectedTech.example}</p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeApp === "terminal" && (
              <motion.div
                key="terminal"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col items-start justify-between gap-6 py-4"
              >
                <div className="space-y-3 max-w-2xl">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-primary font-bold">
                    RESTRICTED PORTFOLIO CLI
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-tight font-bold text-foreground">
                    Interactive Command Interface
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Launch the built-in portfolio terminal to run verified commands (
                    <code className="text-primary">help</code>,{" "}
                    <code className="text-primary">about</code>,{" "}
                    <code className="text-primary">projects</code>,{" "}
                    <code className="text-primary">skills</code>,{" "}
                    <code className="text-primary">contact</code>,{" "}
                    <code className="text-primary">github</code>). Press{" "}
                    <kbd className="px-1.5 py-0.5 rounded bg-surface-elevated border border-border font-mono text-xs">
                      ~
                    </kbd>{" "}
                    anywhere or click below.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    playClickSound(600, 0.05);
                    window.dispatchEvent(new CustomEvent("trikam-open-terminal"));
                  }}
                  className="btn-primary"
                >
                  <TermIcon size={14} />
                  <span>Open Project Terminal</span>
                </button>
              </motion.div>
            )}

            {activeApp === "journal" && (
              <motion.div
                key="journal"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="divide-y divide-border"
              >
                {JOURNAL_ENTRIES.map((entry, idx) => (
                  <div key={idx} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-6">
                    <div className="sm:w-36 shrink-0">
                      <span className="font-mono text-xs text-primary font-bold block">
                        {entry.date}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        {entry.tag}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-tight font-bold text-base text-foreground mb-1">
                        {entry.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {entry.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeApp === "github" && (
              <motion.div
                key="github"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-primary font-bold block">
                      LIVE PUBLIC REPOSITORIES (CACHED IN SESSION)
                    </span>
                    <h3 className="text-xl font-tight font-bold text-foreground">
                      @TrikamDevasi
                    </h3>
                  </div>
                  <a
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary !py-2 !px-4"
                  >
                    <ExternalLink size={13} />
                    <span>Open GitHub</span>
                  </a>
                </div>

                {repoStatus === "loading" && (
                  <p className="font-mono text-xs text-muted-foreground">
                    Fetching recent repositories from api.github.com...
                  </p>
                )}

                {repoStatus === "fallback" && (
                  <p className="font-mono text-xs text-muted-foreground">
                    GitHub API rate limit or offline mode active. View all repositories directly on{" "}
                    <a
                      href={PROFILE.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary underline"
                    >
                      github.com/TrikamDevasi
                    </a>
                    .
                  </p>
                )}

                {repoStatus === "ready" && (
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {repos.map((r) => (
                      <a
                        key={r.id}
                        href={r.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-4 rounded-xl bg-surface-elevated border border-border hover:border-foreground transition-all flex flex-col justify-between gap-3"
                      >
                        <div>
                          <h4 className="font-mono text-sm font-bold text-foreground truncate mb-1">
                            {r.name}
                          </h4>
                          <p className="text-xs text-muted-foreground line-clamp-2">
                            {r.description || "Public repository"}
                          </p>
                        </div>
                        <div className="flex items-center justify-between font-mono text-[11px] text-muted-foreground pt-2 border-t border-border/60">
                          <span>{r.language || "Code"}</span>
                          <span className="inline-flex items-center gap-2">
                            <span className="inline-flex items-center gap-1">
                              <Star size={11} className="text-primary" /> {r.stargazers_count}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <GitFork size={11} /> {r.forks_count}
                            </span>
                          </span>
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </SectionWrapper>
      <PagePager currentPath="/workspace" />
    </PageTransition>
  );
};

export default WorkspacePage;
