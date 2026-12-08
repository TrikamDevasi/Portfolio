import { useState, useEffect, useMemo } from "react";
import { FileText, Terminal, Volume2, VolumeX, Search } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Logo from "./Logo";
import ResumeModal from "./ResumeModal";
import NotebookMenu from "./NotebookMenu";
import { playClickSound, toggleAudioMute, getAudioMuted } from "@/lib/audio";
import { toast } from "sonner";

const navLinks = [
  { label: "Home", href: "/", id: "home" },
  { label: "About", href: "/about", id: "about" },
  { label: "Work", href: "/projects", id: "projects" },
  { label: "Hackathons", href: "/hackathons", id: "hackathons" },
  { label: "Credentials", href: "/certifications", id: "certifications" },
  { label: "Telemetry", href: "/github", id: "github" },
  { label: "Contact", href: "/contact", id: "contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [notebookOpen, setNotebookOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(getAudioMuted());
  const location = useLocation();
  const navigate = useNavigate();

  const shortcutLabel = useMemo(() => {
    if (typeof navigator === "undefined") return "Ctrl K";
    return /Mac|iPod|iPhone|iPad/i.test(navigator.platform || navigator.userAgent)
      ? "⌘ K"
      : "Ctrl K";
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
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
    navigate(href);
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
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "py-2.5 px-4 sm:px-8" : "py-4 sm:py-5 px-4 sm:px-8"
        }`}
      >
        <div
          className={`w-full mx-auto max-w-[1400px] flex items-center justify-between px-4 sm:px-6 transition-all duration-300 ${
            scrolled
              ? "bg-surface/92 backdrop-blur-md border border-border shadow-hard-sm rounded-full py-2"
              : "bg-transparent py-1"
          }`}
        >
          {/* Left: Brand Signature */}
          <Link
            to="/"
            aria-label="Trikam Devasi Home"
            onClick={() => playClickSound(1000, 0.03)}
            className="flex items-center gap-2.5 transition-transform duration-200 active:scale-95"
          >
            <Logo />
            <span className="hidden sm:inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground border-l border-border pl-2.5">
              B.Tech CSE · Full-Stack
            </span>
          </Link>

          {/* Center: Multi-Page Route Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-6"
          >
            {navLinks.map((link) => {
              const isActive =
                location.pathname === link.href ||
                (link.href === "/about" && location.pathname === "/skills") ||
                (link.href === "/hackathons" && location.pathname === "/achievements") ||
                (link.href === "/certifications" && location.pathname === "/figma");
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => playClickSound(950, 0.03)}
                  className={`relative font-mono text-[11px] uppercase tracking-[0.12em] transition-colors py-1 ${
                    isActive
                      ? "text-foreground font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-0.5 left-0 right-0 h-[1.5px] bg-primary rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Utility Cluster + Spiral Notebook Index */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleOpenCommandPalette}
              aria-label="Quick Search"
              title={`Quick Search (${shortcutLabel})`}
              className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full border border-border bg-surface text-muted-foreground hover:text-foreground hover:border-foreground transition-all cursor-pointer"
            >
              <Search size={14} />
            </button>

            <button
              type="button"
              onClick={handleOpenTerminal}
              aria-label="Open Dev CLI"
              title="Interactive Terminal (~)"
              className="hidden md:inline-flex items-center justify-center w-9 h-9 rounded-full border border-border bg-surface text-muted-foreground hover:text-foreground hover:border-foreground transition-all cursor-pointer"
            >
              <Terminal size={14} />
            </button>

            <button
              type="button"
              onClick={handleToggleSound}
              aria-label={isMuted ? "Unmute sound" : "Mute sound"}
              title={isMuted ? "Unmute sound" : "Mute sound"}
              className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full border border-border bg-surface text-muted-foreground hover:text-foreground hover:border-foreground transition-all cursor-pointer"
            >
              {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
            </button>

            <button
              type="button"
              onClick={() => {
                playClickSound(1000, 0.03);
                setIsResumeOpen(true);
              }}
              aria-label="Open Resume"
              className="hidden xl:inline-flex items-center gap-1.5 h-10 px-3.5 rounded-full border border-border bg-surface text-foreground font-mono text-[11px] uppercase tracking-wider hover:border-foreground hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard-sm transition-all cursor-pointer"
            >
              <FileText size={13} />
              <span>CV</span>
            </button>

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
              className="nb-trigger inline-flex items-center gap-2.5 px-3.5 cursor-pointer select-none"
            >
              <span
                className="relative w-4 h-4 flex items-center justify-center"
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

      <NotebookMenu
        isOpen={notebookOpen}
        onClose={() => setNotebookOpen(false)}
        activeSection={location.pathname}
        onNavigate={navigateToPage}
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenTerminal={handleOpenTerminal}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </>
  );
};

export default Navbar;
