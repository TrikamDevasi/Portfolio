import { useEffect, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { AnimatePresence } from "framer-motion";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import CustomCursor from "@/components/CustomCursor";
import InteractiveSpotlight from "@/components/InteractiveSpotlight";
import AmbientCanvas from "@/components/AmbientCanvas";
import StampRipple from "@/components/StampRipple";
import ScrollProgress from "@/components/ScrollProgress";
import IntroScreen from "@/components/IntroScreen";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileDock from "@/components/MobileDock";
import BackToTop from "@/components/BackToTop";
import CommandPalette from "@/components/CommandPalette";
import InteractiveTerminal from "@/components/InteractiveTerminal";
import ResumeModal from "@/components/ResumeModal";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ProjectsPage from "./pages/ProjectsPage";
import HackathonsPage from "./pages/HackathonsPage";
import CertificationsPage from "./pages/CertificationsPage";
import GithubPage from "./pages/GithubPage";
import ContactPage from "./pages/ContactPage";
import ApiLabPage from "./pages/ApiLabPage";
import IncidentRoomPage from "./pages/IncidentRoomPage";
import WorkspacePage from "./pages/WorkspacePage";
import DecisionEnginePage from "./pages/DecisionEnginePage";
import RecruiterPage from "./pages/RecruiterPage";
import AdminStudioPage from "./pages/AdminStudioPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const AppShell = () => {
  const location = useLocation();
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

  useEffect(() => {
    document.body.style.overflow = showIntro ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [showIntro]);

  useEffect(() => {
    const handleOpenTerminal = () => setIsTerminalOpen(true);
    const handleOpenResume = () => setIsResumeOpen(true);
    const handleKeyDown = (e: KeyboardEvent) => {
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

  return (
    <div className="cinema-grain min-h-screen bg-background text-foreground selection:bg-primary/20 selection:text-foreground flex flex-col">
      <AmbientCanvas />
      <InteractiveSpotlight />
      <StampRipple />
      <ScrollProgress />
      <AnimatePresence mode="wait">
        {showIntro && (
          <IntroScreen key="intro-screen" onComplete={() => setShowIntro(false)} />
        )}
      </AnimatePresence>

      <Navbar />

      <main id="main-content" className="flex-1">
        <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/skills" element={<AboutPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/api-lab" element={<ApiLabPage />} />
            <Route path="/incidents" element={<IncidentRoomPage />} />
            <Route path="/workspace" element={<WorkspacePage />} />
            <Route path="/decisions" element={<DecisionEnginePage />} />
            <Route path="/recruiter" element={<RecruiterPage />} />
            <Route path="/admin" element={<AdminStudioPage />} />
            <Route path="/hackathons" element={<HackathonsPage />} />
            <Route path="/achievements" element={<HackathonsPage />} />
            <Route path="/certifications" element={<CertificationsPage />} />
            <Route path="/figma" element={<CertificationsPage />} />
            <Route path="/github" element={<GithubPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
      </main>

      <Footer />
      <MobileDock />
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

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      forcedTheme="dark"
      enableSystem={false}
      storageKey="trikam-theme"
      suppressHydrationWarning
    >
      <TooltipProvider>
        <CustomCursor />
        <Toaster />
        <Sonner />
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <AppShell />
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
