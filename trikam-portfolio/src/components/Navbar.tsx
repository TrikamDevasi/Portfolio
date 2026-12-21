"use client";

import { useState, useEffect, useMemo } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import {
  FileText,
  Terminal,
  Volume2,
  VolumeX,
  Search,
  Briefcase,
  Compass,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { playClickSound, toggleAudioMute, getAudioMuted } from "@/lib/audio";
import { toast } from "sonner";

const ResumeModal = dynamic(() => import("./ResumeModal"), { ssr: false });
const NotebookMenu = dynamic(() => import("./NotebookMenu"), { ssr: false });

const navLinks = [
  { label: "Home", href: "/", num: "00" },
  { label: "Projects", href: "/projects", num: "01" },
  { label: "Certificates", href: "/certifications", num: "08" },
  { label: "API Lab", href: "/api-lab", num: "02" },
  { label: "Incidents", href: "/incidents", num: "03" },
  { label: "Workspace", href: "/workspace", num: "04" },
  { label: "About", href: "/about", num: "06" },
  { label: "Contact", href: "/contact", num: "09" },
];

const ROUTE_TITLES: Record<string, string> = {
  "/": "00 // UNIVERSE",
  "/projects": "01 // PROJECT X-RAY",
  "/api-lab": "02 // API LAB",
  "/incidents": "03 // INCIDENT ROOM",
  "/workspace": "04 // WORKSPACE",
  "/decisions": "05 // DECISION ENGINE",
  "/about": "06 // BEHIND THE CODE",
  "/skills": "06 // CAPABILITIES",
  "/hackathons": "07 // HACKATHONS",
  "/achievements": "07 // MILESTONES",
  "/certifications": "08 // CREDENTIALS",
  "/figma": "08 // UI & UX LAB",
  "/github": "08 // TELEMETRY",
  "/contact": "09 // CONTACT",
  "/recruiter": "RECRUITER MODE",
  "/admin": "ADMIN STUDIO",
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [notebookOpen, setNotebookOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(getAudioMuted());
  const shouldReduceMotion = useReducedMotion();
  const pathname = usePathname() || "/";
  const router = useRouter();

  const shortcutLabel = useMemo(() => {
    if (typeof navigator === "undefined") return "Ctrl K";
    return /Mac|iPod|iPhone|iPad/i.test(navigator.platform || navigator.userAgent)
      ? "⌘K"
      : "Ctrl+K";
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    const handleSoundToggle = (e: Event) => {
      const customEvent = e as CustomEvent<{ isAudioMuted: boolean }>;
      setIsMuted(customEvent.detail.isAudioMuted);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("trikam-sound-toggle", handleSoundToggle);
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("trikam-sound-toggle", handleSoundToggle);
    };
  }, []);

  const navigateToPage = (_id: string, href: string) => {
    router.push(href);
  };

  const handleOpenCommandPalette = () => {
    playClickSound(900, 0.04);
    window.dispatchEvent(new CustomEvent("trikam-open-command-palette"));
  };

  const handleOpenTerminal = () => {
    playClickSound(600, 0.05);
    window.dispatchEvent(new CustomEvent("trikam-open-terminal"));
  };

  const handleToggleSound = () => {
    const nowMuted = toggleAudioMute();
    setIsMuted(nowMuted);
    toast(nowMuted ? "Sound muted" : "Tactile sounds enabled", {
      icon: nowMuted ? <VolumeX size={15} /> : <Volume2 size={15} />,
    });
    if (!nowMuted) playClickSound(1200, 0.04);
  };

  const isRecruiter = pathname === "/recruiter";
  const currentChapter = ROUTE_TITLES[pathname] || "TRIKAM.DEV";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "py-2.5 px-3 sm:px-6" : "py-3.5 sm:py-4 px-3 sm:px-6"
        }`}
      >
        <div
          className={`w-full mx-auto max-w-[1440px] flex items-center justify-between gap-3 px-3.5 sm:px-5 transition-all duration-300 rounded-full border ${
            scrolled
              ? "bg-surface/95 backdrop-blur-xl border-border shadow-hard-sm py-2"
              : "bg-surface/75 backdrop-blur-md border-border/70 py-2"
          }`}
        >
          {/* Left: Brand + Live Chapter HUD (2xl+) */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/"
              aria-label="Trikam Devasi Home"
              onClick={() => playClickSound(1000, 0.03)}
              className="flex items-center gap-2 transition-transform duration-200 active:scale-95 shrink-0"
            >
              <Logo />
            </Link>

            <div className="hidden 2xl:flex items-center gap-2 pl-2.5 border-l border-border">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse shrink-0" />
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground whitespace-nowrap">
                {currentChapter}
              </span>
            </div>
          </div>

          {/* Center: Sliding-Pill Navigation Rail */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-0.5 p-1 rounded-full bg-surface-elevated/80 border border-border shrink-0"
          >
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href === "/about" && pathname === "/skills") ||
                (link.href === "/certifications" && pathname === "/figma");

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => playClickSound(950, 0.03)}
                  className={`relative px-2.5 2xl:px-3 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-[0.06em] whitespace-nowrap transition-colors z-10 ${
                    isActive
                      ? "bg-primary text-primary-foreground font-bold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                      className="absolute inset-0 rounded-full bg-primary -z-10 shadow-sm"
                    />
                  )}
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right: Action Cluster */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Command Palette Pill */}
            <button
              type="button"
              onClick={handleOpenCommandPalette}
              aria-label="Open Command Palette"
              title={`Command Palette (${shortcutLabel})`}
              className="hidden md:inline-flex items-center gap-1.5 h-9 px-2.5 rounded-full border border-border bg-surface-elevated text-muted-foreground hover:text-foreground hover:border-foreground transition-all cursor-pointer whitespace-nowrap"
            >
              <Search size={13} />
              <kbd className="font-mono text-[10px] tracking-wider text-foreground/80">
                {shortcutLabel}
              </kbd>
            </button>

            {/* Explorer <-> Recruiter Mode Switch */}
            <Link
              href={isRecruiter ? "/" : "/recruiter"}
              onClick={() => playClickSound(1000, 0.03)}
              className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-full border font-mono text-[10px] uppercase tracking-wider whitespace-nowrap transition-all ${
                isRecruiter
                  ? "bg-primary text-primary-foreground border-primary font-bold shadow-hard-sm"
                  : "bg-surface-elevated border-border text-foreground hover:border-foreground"
              }`}
              title="Switch between Explorer Mode and 60s Recruiter Mode"
            >
              {isRecruiter ? <Compass size={12} /> : <Briefcase size={12} className="text-primary" />}
              <span className="hidden sm:inline">{isRecruiter ? "Explorer" : "Recruiter"}</span>
            </Link>

            {/* Dev CLI */}
            <button
              type="button"
              onClick={handleOpenTerminal}
              aria-label="Open Dev CLI"
              title="Interactive Terminal (~)"
              className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full border border-border bg-surface-elevated text-muted-foreground hover:text-foreground hover:border-foreground transition-all cursor-pointer shrink-0"
            >
              <Terminal size={14} />
            </button>

            {/* Theme Toggle (Sand Light <-> Espresso Dark) */}
            <ThemeToggle />

            {/* Audio Toggle */}
            <button
              type="button"
              onClick={handleToggleSound}
              aria-label={isMuted ? "Unmute sound" : "Mute sound"}
              title={isMuted ? "Unmute sound" : "Mute sound"}
              className="hidden 2xl:inline-flex items-center justify-center w-9 h-9 rounded-full border border-border bg-surface-elevated text-muted-foreground hover:text-foreground hover:border-foreground transition-all cursor-pointer shrink-0"
            >
              {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
            </button>

            {/* Resume */}
            <button
              type="button"
              onClick={() => {
                playClickSound(1000, 0.03);
                setIsResumeOpen(true);
              }}
              aria-label="Open Resume"
              className="hidden 2xl:inline-flex items-center gap-1.5 h-9 px-3 rounded-full border border-border bg-surface-elevated text-foreground font-mono text-[11px] uppercase tracking-wider hover:border-foreground transition-all cursor-pointer whitespace-nowrap"
            >
              <FileText size={13} className="text-primary" />
              <span>CV</span>
            </button>

            {/* Spiral Notebook Index Trigger */}
            <button
              type="button"
              onClick={() => {
                playClickSound(1050, 0.04);
                setNotebookOpen((prev) => !prev);
              }}
              aria-haspopup="dialog"
              aria-expanded={notebookOpen}
              aria-controls="notebook-index"
              aria-label={notebookOpen ? "Close site index" : "Open site index"}
              className="nb-trigger !h-9 inline-flex items-center gap-2 px-3.5 cursor-pointer select-none"
            >
              <span
                className="relative w-3.5 h-3.5 flex items-center justify-center"
                aria-hidden="true"
              >
                <span
                  className="absolute w-3.5 h-[1.8px] bg-current rounded-full transition-all duration-300"
                  style={{
                    transform: notebookOpen ? "scale(0)" : "translateY(-3px)",
                    opacity: notebookOpen ? 0 : 1,
                  }}
                />
                <span
                  className="absolute w-3.5 h-[1.8px] bg-current rounded-full transition-all duration-300"
                  style={{
                    transform: notebookOpen ? "scale(0)" : "translateY(3px)",
                    opacity: notebookOpen ? 0 : 1,
                  }}
                />
                <span
                  className="w-3.5 h-3.5 rounded-full border-2 border-current transition-all duration-300"
                  style={{
                    transform: notebookOpen ? "scale(1)" : "scale(0.35)",
                    opacity: notebookOpen ? 1 : 0,
                  }}
                />
              </span>
              <span className="font-mono text-[11px] font-medium uppercase tracking-wider">
                Index
              </span>
            </button>
          </div>
        </div>
      </header>

      {notebookOpen && (
        <NotebookMenu
          isOpen={notebookOpen}
          onClose={() => setNotebookOpen(false)}
          activeSection={pathname}
          onNavigate={navigateToPage}
          onOpenResume={() => setIsResumeOpen(true)}
          onOpenTerminal={handleOpenTerminal}
        />
      )}

      {isResumeOpen && (
        <ResumeModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar;
