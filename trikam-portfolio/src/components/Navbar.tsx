"use client";

import { useState, useEffect, useCallback } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { FileText, Menu, X, Compass, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

const ResumeModal = dynamic(() => import("./ResumeModal"), { ssr: false });
const NotebookMenu = dynamic(() => import("./NotebookMenu"), { ssr: false });

const NAV_ITEMS = [
  { label: "Home", id: "hero", href: "/#hero" },
  { label: "About", id: "about", href: "/#about" },
  { label: "Projects", id: "projects", href: "/#projects" },
  { label: "Skills", id: "skills", href: "/#skills" },
  { label: "Journey", id: "journey", href: "/#journey" },
  { label: "Contact", id: "contact", href: "/#contact" },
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
  const shouldReduceMotion = useReducedMotion();
  const pathname = usePathname() || "/";
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track visible homepage section for active nav highlight
  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection(ROUTE_SECTION_MAP[pathname] || "");
      return;
    }

    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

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
      { rootMargin: "-32% 0px -52% 0px", threshold: [0.08, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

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
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "py-2.5 px-3 sm:px-6" : "py-3.5 sm:py-4 px-3 sm:px-6"
        }`}
      >
        <div
          className={`w-full mx-auto max-w-[1440px] flex items-center justify-between gap-3 px-3.5 sm:px-5 transition-all duration-300 rounded-full border ${
            scrolled
              ? "bg-surface/95 backdrop-blur-xl border-border shadow-hard-sm py-2"
              : "bg-surface/85 backdrop-blur-md border-border/80 py-2"
          }`}
        >
          {/* Left: Brand Identity */}
          <Link
            href="/"
            onClick={(e) => handleSectionClick(e, "hero", "/")}
            aria-label="Trikam Devasi Home"
            className="flex items-center gap-2 transition-transform duration-200 active:scale-95 shrink-0"
          >
            <Logo />
          </Link>

          {/* Center: Primary 6-Link Navigation (Desktop lg+) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-0.5 p-1 rounded-full bg-surface-elevated/90 border border-border shrink-0"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleSectionClick(e, item.id, item.href)}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative px-3 xl:px-3.5 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-[0.06em] whitespace-nowrap transition-colors z-10 ${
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
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right: Focused Utilities */}
          <div className="flex items-center gap-2 shrink-0">
            <ThemeToggle />

            <button
              type="button"
              onClick={() => setIsResumeOpen(true)}
              aria-label="Open Resume"
              className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3 rounded-full border border-border bg-surface-elevated text-foreground font-mono text-[11px] uppercase tracking-wider hover:border-foreground transition-all cursor-pointer whitespace-nowrap"
            >
              <FileText size={13} className="text-primary" />
              <span>Resume</span>
            </button>

            <button
              type="button"
              onClick={() => setNotebookOpen((prev) => !prev)}
              aria-haspopup="dialog"
              aria-expanded={notebookOpen}
              aria-controls="notebook-index"
              aria-label={notebookOpen ? "Close engineering index" : "Open engineering index"}
              className="hidden lg:inline-flex nb-trigger !h-9 items-center gap-1.5 px-3 cursor-pointer select-none"
            >
              <Compass size={13} className="text-primary" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-wider">
                Labs
              </span>
            </button>

            {/* Accessible Mobile Menu Trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-border bg-surface-elevated text-foreground hover:border-foreground transition-colors cursor-pointer"
            >
              {mobileOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-[105] lg:hidden"
        >
          <div
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm"
            aria-hidden="true"
          />
          <div className="fixed top-20 inset-x-4 rounded-2xl border border-foreground/75 bg-surface shadow-hard p-5 z-10">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-border">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary font-bold">
                NAVIGATION
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close mobile menu"
                className="p-1.5 rounded-full border border-border bg-surface-elevated text-foreground"
              >
                <X size={14} />
              </button>
            </div>

            <nav aria-label="Mobile Navigation Links" className="grid grid-cols-1 gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleSectionClick(e, item.id, item.href)}
                    className={`flex items-center justify-between px-4 py-2.5 rounded-xl font-mono text-xs uppercase tracking-wider border transition-colors ${
                      isActive
                        ? "bg-primary text-primary-foreground border-primary font-bold"
                        : "bg-surface-elevated border-border text-foreground hover:border-foreground"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={13} />
                  </Link>
                );
              })}
            </nav>

            <div className="mt-4 pt-4 border-t border-border flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setIsResumeOpen(true);
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-foreground text-background font-mono text-xs uppercase tracking-wider font-semibold"
              >
                <FileText size={13} />
                <span>Resume</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setNotebookOpen(true);
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-border bg-surface-elevated text-foreground font-mono text-xs uppercase tracking-wider"
              >
                <Compass size={13} className="text-primary" />
                <span>Engineering Labs</span>
              </button>
            </div>
          </div>
        </div>
      )}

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
