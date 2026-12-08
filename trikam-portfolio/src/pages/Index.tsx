import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import ScrollProgress from "@/components/ScrollProgress";
import IntroScreen from "@/components/IntroScreen";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import KineticMarquee from "@/components/KineticMarquee";
import InteractiveSpotlight from "@/components/InteractiveSpotlight";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import HackathonsSection from "@/components/HackathonsSection";
import AchievementsSection from "@/components/AchievementsSection";
import CertificationsSection from "@/components/CertificationsSection";
import FigmaSection from "@/components/FigmaSection";
import GitHubStatsSection from "@/components/GitHubStatsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import CommandPalette from "@/components/CommandPalette";
import InteractiveTerminal from "@/components/InteractiveTerminal";
import BackToTop from "@/components/BackToTop";
import ResumeModal from "@/components/ResumeModal";

const Index = () => {
  const { pathname } = useLocation();
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return !sessionStorage.getItem("hasSeenIntro");
    } catch {
      return false;
    }
  });

  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  // Prevent background scroll while the intro is visible
  useEffect(() => {
    if (showIntro) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [showIntro]);

  // Global listeners for Terminal & Resume
  useEffect(() => {
    const handleOpenTerminal = () => setIsTerminalOpen(true);
    const handleOpenResume = () => setIsResumeOpen(true);

    const handleKeyDown = (e: KeyboardEvent) => {
      // Toggle terminal on grave accent / tilde key if not inside an input
      if (
        (e.key === "`" || e.key === "~") &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        setIsTerminalOpen((prev) => !prev);
      }
    };

    window.addEventListener("trikam-open-terminal", handleOpenTerminal);
    window.addEventListener("trikam-open-resume", handleOpenResume);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("trikam-open-terminal", handleOpenTerminal);
      window.removeEventListener("trikam-open-resume", handleOpenResume);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    // Wait until intro is dismissed before scrolling to targets
    if (showIntro) return;

    // If we're at a sub-route (e.g., /about, /hackathons, /achievements), scroll to that section
    if (pathname !== "/" && pathname !== "") {
      const sectionId = pathname.slice(1);
      const scrollToTarget = () => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      };

      // Immediate scroll attempt
      scrollToTarget();

      // Second attempt after layout stabilizes on initial page load / asset render
      const timer = setTimeout(scrollToTarget, 100);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [pathname, showIntro]);

  return (
    <div className="cinema-grain min-h-screen bg-background text-foreground selection:bg-primary/20 selection:text-foreground">
      <InteractiveSpotlight />
      <ScrollProgress />
      <AnimatePresence mode="wait">
        {showIntro && (
          <IntroScreen key="intro-screen" onComplete={() => setShowIntro(false)} />
        )}
      </AnimatePresence>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <KineticMarquee />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <HackathonsSection />
        <AchievementsSection />
        <CertificationsSection />
        <FigmaSection />
        <GitHubStatsSection />
        <ContactSection />
      </main>
      <Footer />

      {/* Floating Utilities & Dialogs */}
      <BackToTop />
      <CommandPalette
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenTerminal={() => setIsTerminalOpen(true)}
      />
      <InteractiveTerminal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
        onOpenResume={() => setIsResumeOpen(true)}
      />
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
};

export default Index;
