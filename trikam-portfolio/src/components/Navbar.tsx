import { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, FileText, Search, Terminal, Volume2, VolumeX } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo";
import ResumeModal from "./ResumeModal";
import ThemeToggle from "./ThemeToggle";
import { playClickSound, toggleAudioMute, getAudioMuted } from "@/lib/audio";
import { toast } from "sonner";
import MagneticButton from "./MagneticButton";

const navLinks = [
  { label: "About", href: "/about", id: "about" },
  { label: "Skills", href: "/skills", id: "skills" },
  { label: "Projects", href: "/projects", id: "projects" },
  { label: "Hackathons", href: "/hackathons", id: "hackathons" },
  { label: "Milestones", href: "/achievements", id: "achievements" },
  { label: "Certifications", href: "/certifications", id: "certifications" },
  { label: "Contact", href: "/contact", id: "contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [isMuted, setIsMuted] = useState(getAudioMuted());
  const shouldReduceMotion = useReducedMotion();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Scroll Spy: identify active section based on scroll offset
      const scrollPosition = window.scrollY + 180;
      let found = "";
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            found = link.id;
            break;
          }
        }
      }
      setActiveSection(found);
    };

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

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, id: string) => {
    playClickSound(950, 0.03);
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
      window.history.pushState(null, "", href);
      setActiveSection(id);
    }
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

  return (
    <nav
      className={`fixed z-50 transition-all duration-300 ease-out flex justify-center w-full ${
        scrolled ? "top-4 px-4 sm:px-6" : "top-0 py-4 sm:py-5 px-4 sm:px-6"
      }`}
    >
      <div className={`w-full mx-auto flex items-center justify-between px-6 md:px-10 max-w-[1400px] transition-all duration-300 ${scrolled ? "bg-background/90 backdrop-blur-md border border-border/80 shadow-sm rounded-2xl py-2" : "bg-transparent"}`}>
        <Link
          to="/"
          aria-label="Trikam Devasi Home"
          onClick={() => playClickSound(1000, 0.03)}
          className="transition-transform duration-200 active:scale-95"
        >
          <Logo />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-7">
          <div className="flex items-center gap-4 xl:gap-5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id || location.pathname === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href, link.id)}
                  className={`relative text-xs font-semibold tracking-wide transition-colors duration-200 py-1 ${
                    isActive ? "text-primary font-bold" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                  {isActive && !shouldReduceMotion && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute -bottom-0.5 left-0 right-0 h-[1.5px] bg-primary rounded-full"
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </div>

          <div className="h-4 w-px bg-border" />

          {/* Action Hub */}
          <div className="flex items-center gap-2">
            {/* Command Palette Trigger */}
            <MagneticButton>
              <button
                data-cursor="pointer"
                onClick={handleOpenCommandPalette}
                aria-label="Open Command Menu"
                title="Quick Search & Actions (Ctrl+K)"
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-border bg-surface-elevated/60 hover:bg-surface-elevated hover:border-border-hover text-muted-foreground hover:text-foreground text-xs font-mono transition-all duration-150 active:scale-95"
              >
                <Search size={13} className="text-primary" />
                <span className="hidden xl:inline text-[11px]">Command</span>
                <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-surface border border-border/80 text-muted-foreground/80">
                  ⌘K
                </kbd>
              </button>
            </MagneticButton>

            {/* Interactive Terminal Trigger */}
            <MagneticButton>
              <button
                data-cursor="pointer"
                onClick={handleOpenTerminal}
                aria-label="Open Developer CLI"
                title="Open Interactive Terminal"
                className="p-1.5 rounded-lg border border-border bg-surface-elevated/60 hover:bg-surface-elevated hover:border-border-hover text-muted-foreground hover:text-emerald-400 transition-colors active:scale-95"
              >
                <Terminal size={14} />
              </button>
            </MagneticButton>

            {/* Sound Toggle */}
            <MagneticButton>
              <button
                data-cursor="pointer"
                onClick={handleToggleSound}
                aria-label={isMuted ? "Enable sound effects" : "Mute sound effects"}
                title={isMuted ? "Sound muted (click to enable)" : "Sound enabled (click to mute)"}
                className="p-1.5 rounded-lg border border-border bg-surface-elevated/60 hover:bg-surface-elevated hover:border-border-hover text-muted-foreground hover:text-foreground transition-colors active:scale-95"
              >
                {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} className="text-primary" />}
              </button>
            </MagneticButton>

            {/* Theme Toggle */}
            <MagneticButton>
              <div data-cursor="pointer">
                <ThemeToggle />
              </div>
            </MagneticButton>

            {/* Resume Button */}
            <MagneticButton>
              <button
                data-cursor="pointer"
                onClick={() => {
                  playClickSound(1000, 0.04);
                  setIsResumeOpen(true);
                }}
                aria-label="Open Resume PDF Viewer"
                className="group flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-surface-elevated hover:bg-surface-hover hover:border-border-hover text-foreground text-xs font-semibold uppercase tracking-wide transition-all duration-200 active:scale-95"
              >
                <FileText size={13} className="text-primary transition-transform duration-200 group-hover:-translate-y-0.5" />
                <span>Resume</span>
              </button>
            </MagneticButton>
          </div>
        </div>

        {/* Mobile quick actions + hamburger */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            onClick={handleOpenCommandPalette}
            className="p-2 text-foreground hover:bg-surface-elevated rounded-lg transition-colors border border-border bg-surface-elevated/60 text-xs font-mono flex items-center gap-1.5"
            aria-label="Command Menu"
          >
            <Search size={14} className="text-primary" />
            <span className="text-[10px]">⌘K</span>
          </button>

          <button
            onClick={handleOpenTerminal}
            className="p-2 text-foreground hover:bg-surface-elevated rounded-lg transition-colors border border-border bg-surface-elevated/60"
            aria-label="Developer Terminal"
          >
            <Terminal size={15} className="text-emerald-400" />
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 text-foreground hover:bg-surface-elevated rounded-lg transition-colors active:scale-95"
            aria-label={mobileOpen ? "Close menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="lg:hidden absolute top-full left-4 right-4 mt-2 p-6 bg-background/95 backdrop-blur-md border border-border rounded-xl shadow-lg"
          >
            <div className="flex flex-col gap-3.5">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id || location.pathname === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      handleNavClick(e, link.href, link.id);
                      setMobileOpen(false);
                    }}
                    className={`text-base font-semibold py-1 transition-colors ${
                      isActive ? "text-primary font-bold" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <div className="h-px bg-border w-full my-1.5" />
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => {
                    setIsResumeOpen(true);
                    setMobileOpen(false);
                  }}
                  aria-label="Open Resume PDF Viewer"
                  className="flex items-center justify-center gap-2 py-3 rounded-lg border border-border bg-surface-elevated text-foreground font-semibold text-sm hover:border-border-hover transition-colors active:scale-[0.98]"
                >
                  <FileText size={16} className="text-primary" />
                  View Resume
                </button>
              </div>

              <div className="flex items-center justify-between border-t border-border/40 pt-4">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mr-1">
                    Sound:
                  </span>
                  <button
                    onClick={handleToggleSound}
                    className="p-1.5 rounded-md border border-border bg-surface-elevated text-xs font-mono"
                  >
                    {isMuted ? "Off" : "On"}
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mr-1">
                    Theme:
                  </span>
                  <ThemeToggle />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </nav>
  );
};

export default Navbar;
