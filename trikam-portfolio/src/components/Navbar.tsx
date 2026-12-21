"use client";

import { useState, useEffect, useMemo } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { FileText, Search, Briefcase, Compass } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

const ResumeModal = dynamic(() => import("./ResumeModal"), { ssr: false });
const NotebookMenu = dynamic(() => import("./NotebookMenu"), { ssr: false });

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "API Lab", href: "/api-lab" },
  { label: "Workspace", href: "/workspace" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const ROUTE_TITLES: Record<string, string> = {
  "/": "OVERVIEW",
  "/projects": "SELECTED PROJECTS",
  "/api-lab": "API SANDBOX",
  "/incidents": "CASE STUDIES",
  "/workspace": "WORKSPACE",
  "/decisions": "ARCHITECTURE NOTES",
  "/about": "ABOUT",
  "/skills": "CAPABILITIES",
  "/hackathons": "HACKATHONS",
  "/achievements": "MILESTONES",
  "/certifications": "CREDENTIALS",
  "/figma": "UI PROTOTYPES",
  "/github": "GITHUB",
  "/contact": "CONTACT",
  "/recruiter": "RECRUITER BRIEF",
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [notebookOpen, setNotebookOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const pathname = usePathname() || "/";
  const router = useRouter();

  const shortcutLabel = useMemo(() => {
    if (typeof navigator === "undefined") return "Ctrl+K";
    return /Mac|iPod|iPhone|iPad/i.test(navigator.platform || navigator.userAgent)
      ? "⌘K"
      : "Ctrl+K";
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigateToPage = (_id: string, href: string) => {
    router.push(href);
  };

  const handleOpenCommandPalette = () => {
    window.dispatchEvent(new CustomEvent("trikam-open-command-palette"));
  };

  const handleOpenTerminal = () => {
    window.dispatchEvent(new CustomEvent("trikam-open-terminal"));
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
          className={`w-full mx-auto max-w-[1440px] flex items-center justify-between gap-2.5 px-3.5 sm:px-5 transition-all duration-300 rounded-full border ${
            scrolled
              ? "bg-surface/95 backdrop-blur-xl border-border shadow-hard-sm py-2"
              : "bg-surface/85 backdrop-blur-md border-border/80 py-2"
          }`}
        >
          {/* Left: Brand + Active Route Label (2xl+) */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/"
              aria-label="Trikam Devasi Home"
              className="flex items-center gap-2 transition-transform duration-200 active:scale-95 shrink-0"
            >
              <Logo />
            </Link>

            <div className="hidden 2xl:flex items-center gap-2 pl-2.5 border-l border-border">
              <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground whitespace-nowrap">
                {currentChapter}
              </span>
            </div>
          </div>

          {/* Center: Clean Desktop Navigation visible from 1024px (lg+) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-0.5 p-1 rounded-full bg-surface-elevated/90 border border-border shrink-0"
          >
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href === "/about" && (pathname === "/skills" || pathname === "/certifications"));

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-2.5 xl:px-3 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-[0.06em] whitespace-nowrap transition-colors z-10 ${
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

          {/* Right: Streamlined Utilities */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={handleOpenCommandPalette}
              aria-label="Open Command Palette"
              title={`Search (${shortcutLabel})`}
              className="hidden xl:inline-flex items-center gap-1.5 h-9 px-2.5 rounded-full border border-border bg-surface-elevated text-muted-foreground hover:text-foreground hover:border-foreground transition-all cursor-pointer whitespace-nowrap"
            >
              <Search size={13} />
              <kbd className="font-mono text-[10px] tracking-wider text-foreground">
                {shortcutLabel}
              </kbd>
            </button>

            <Link
              href={isRecruiter ? "/" : "/recruiter"}
              className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-full border font-mono text-[10px] uppercase tracking-wider whitespace-nowrap transition-all ${
                isRecruiter
                  ? "bg-primary text-primary-foreground border-primary font-bold shadow-hard-sm"
                  : "bg-surface-elevated border-border text-foreground hover:border-foreground"
              }`}
              title="Switch between Full Portfolio and 60s Recruiter Brief"
            >
              {isRecruiter ? <Compass size={12} /> : <Briefcase size={12} className="text-primary" />}
              <span className="hidden sm:inline">{isRecruiter ? "Full View" : "Recruiter"}</span>
            </Link>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setIsResumeOpen(true)}
              aria-label="Open Resume"
              className="hidden xl:inline-flex items-center gap-1.5 h-9 px-3 rounded-full border border-border bg-surface-elevated text-foreground font-mono text-[11px] uppercase tracking-wider hover:border-foreground transition-all cursor-pointer whitespace-nowrap"
            >
              <FileText size={13} className="text-primary" />
              <span>CV</span>
            </button>

            <button
              type="button"
              onClick={() => setNotebookOpen((prev) => !prev)}
              aria-haspopup="dialog"
              aria-expanded={notebookOpen}
              aria-controls="notebook-index"
              aria-label={notebookOpen ? "Close site directory" : "Open site directory"}
              className="nb-trigger !h-9 inline-flex items-center gap-2 px-3 cursor-pointer select-none"
            >
              <span className="font-mono text-[11px] font-medium uppercase tracking-wider">
                {notebookOpen ? "Close" : "Menu"}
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
