"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FileText, Menu, X, Compass, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

const ResumeModal = dynamic(() => import("./ResumeModal"), { ssr: false });
const NotebookMenu = dynamic(() => import("./NotebookMenu"), { ssr: false });

const NAV_ITEMS = [
  { num: "01", label: "Home", id: "hero", href: "/#hero" },
  { num: "02", label: "About", id: "about", href: "/#about" },
  { num: "03", label: "Projects", id: "projects", href: "/#projects" },
  { num: "04", label: "Skills", id: "skills", href: "/#skills" },
  { num: "05", label: "Journey", id: "journey", href: "/#journey" },
  { num: "06", label: "Contact", id: "contact", href: "/#contact" },
] as const;

const ROUTE_SECTION_MAP: Record<string, string> = {
  "/about": "about",
  "/projects": "projects",
  "/skills": "skills",
  "/hackathons": "journey",
  "/achievements": "journey",
  "/certifications": "journey",
  "/contact": "contact",
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notebookOpen, setNotebookOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const pathname = usePathname() || "/";
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track visible homepage section for active indicator
  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection(ROUTE_SECTION_MAP[pathname] || "");
      return;
    }

    const elements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -54% 0px", threshold: [0.08, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  // Mobile drawer accessibility: Escape close, scroll lock, and focus management
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 40);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [mobileOpen]);

  const handleCloseMobile = useCallback(() => {
    setMobileOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  const handleSectionClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, id: string, href: string) => {
      setMobileOpen(false);
      if (pathname === "/") {
        const target = document.getElementById(id);
        if (target) {
          e.preventDefault();
          setActiveSection(id);
          target.scrollIntoView({
            behavior: shouldReduceMotion ? "auto" : "smooth",
            block: "start",
          });
          window.history.replaceState(null, "", id === "hero" ? "/" : `/#${id}`);
        }
      } else {
        e.preventDefault();
        router.push(href);
      }
    },
    [pathname, router, shouldReduceMotion]
  );

  const navigateToPage = (_id: string, href: string) => {
    router.push(href);
  };

  const handleOpenTerminal = () => {
    window.dispatchEvent(new CustomEvent("trikam-open-terminal"));
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 pointer-events-none transition-all duration-300 ${
          scrolled ? "pt-2.5 sm:pt-3 px-3 sm:px-6" : "pt-3.5 sm:pt-4 px-4 sm:px-8"
        }`}
      >
        <div
          className={`pointer-events-auto w-full mx-auto flex items-center justify-between gap-4 transition-all duration-300 ease-out rounded-xl ${
            scrolled
              ? "max-w-[1320px] h-12 px-4 sm:px-5 bg-surface/90 backdrop-blur-md border border-primary/25 shadow-sm"
              : "max-w-[1440px] h-14 px-3 sm:px-5 bg-background/70 backdrop-blur-sm border border-border/50"
          }`}
        >
          {/* LEFT: Refined TD Monogram + Brand Name */}
          <Link
            href="/"
            onClick={(e) => handleSectionClick(e, "hero", "/")}
            aria-label="Trikam Devasi Home"
            className="shrink-0 rounded-md focus-visible:outline-none"
          >
            <Logo />
          </Link>

          {/* CENTER: Restrained Editorial Navigation Links (Desktop lg+) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-7 shrink-0"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleSectionClick(e, item.id, item.href)}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-2 font-mono text-[11px] uppercase tracking-[0.12em] whitespace-nowrap transition-colors duration-150 ${
                    isActive
                      ? "text-foreground font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="navActiveUnderline"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
                      }
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-0.5 h-[1.5px] bg-primary rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* RIGHT: Streamlined Utilities (distinct without heavy pill clutter) */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <div className="hidden lg:block h-4 w-px bg-border/80 mr-1" aria-hidden="true" />

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setIsResumeOpen(true)}
              aria-label="Open Resume"
              className="hidden sm:inline-flex items-center gap-1.5 h-8 px-2.5 rounded-md border border-border/80 bg-surface-elevated/70 hover:border-primary/60 text-foreground font-mono text-[11px] uppercase tracking-[0.08em] transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              <FileText size={13} className="text-primary shrink-0" aria-hidden="true" />
              <span>Resume</span>
            </button>

            <button
              type="button"
              onClick={() => setNotebookOpen((prev) => !prev)}
              aria-haspopup="dialog"
              aria-expanded={notebookOpen}
              aria-controls="notebook-index"
              aria-label={notebookOpen ? "Close engineering labs" : "Open engineering labs"}
              className="hidden lg:inline-flex items-center gap-1.5 h-8 px-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-surface-elevated/70 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              <Compass size={13} className="text-primary/90 shrink-0" aria-hidden="true" />
              <span>Labs</span>
            </button>

            {/* Mobile Menu Toggle (< lg) */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="lg:hidden inline-flex items-center gap-1.5 h-8 px-2.5 rounded-md border border-border bg-surface-elevated/80 text-foreground hover:border-primary/60 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors duration-150 cursor-pointer"
            >
              {mobileOpen ? <X size={15} aria-hidden="true" /> : <Menu size={15} aria-hidden="true" />}
              <span className="hidden sm:inline">{mobileOpen ? "Close" : "Menu"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Dedicated Mobile Navigation Panel (< lg) */}
      <AnimatePresence>
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="fixed inset-0 z-[105] lg:hidden"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
              onClick={handleCloseMobile}
              className="fixed inset-0 bg-background/80 backdrop-blur-sm"
              aria-hidden="true"
            />

            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-[4.5rem] inset-x-3 sm:inset-x-6 rounded-xl border border-primary/30 bg-surface shadow-lg p-5 z-10 max-h-[calc(100dvh-6rem)] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-border/80">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary font-semibold">
                  DIRECTORY · TRIKAM.DEV
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={handleCloseMobile}
                  aria-label="Close mobile menu"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-border bg-surface-elevated text-foreground font-mono text-[10px] uppercase tracking-wider hover:border-foreground cursor-pointer"
                >
                  <span>Close</span>
                  <X size={13} aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile Navigation Links" className="divide-y divide-border/50">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={(e) => handleSectionClick(e, item.id, item.href)}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex items-center justify-between min-h-[48px] px-2 py-3 font-mono text-xs uppercase tracking-[0.12em] transition-colors ${
                        isActive
                          ? "text-primary font-semibold"
                          : "text-foreground/90 hover:text-foreground"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-[10px] text-muted-foreground w-5">{item.num}</span>
                        <span>{item.label}</span>
                      </span>
                      <ArrowUpRight
                        size={14}
                        className={isActive ? "text-primary" : "text-muted-foreground"}
                        aria-hidden="true"
                      />
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-4 pt-4 border-t border-border/80 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setIsResumeOpen(true);
                  }}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-md bg-foreground text-background font-mono text-xs uppercase tracking-[0.08em] font-semibold cursor-pointer"
                >
                  <FileText size={14} aria-hidden="true" />
                  <span>Resume</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setNotebookOpen(true);
                  }}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-md border border-border bg-surface-elevated text-foreground font-mono text-xs uppercase tracking-[0.08em] cursor-pointer"
                >
                  <Compass size={14} className="text-primary" aria-hidden="true" />
                  <span>Engineering Labs</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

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
