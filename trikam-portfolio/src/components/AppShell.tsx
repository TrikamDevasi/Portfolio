"use client";

import { ReactNode, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileDock from "@/components/MobileDock";
import BackToTop from "@/components/BackToTop";

const CustomCursor = dynamic(() => import("@/components/CustomCursor"), { ssr: false });
const AmbientCanvas = dynamic(() => import("@/components/AmbientCanvas"), { ssr: false });
const InteractiveSpotlight = dynamic(() => import("@/components/InteractiveSpotlight"), { ssr: false });
const StampRipple = dynamic(() => import("@/components/StampRipple"), { ssr: false });
const CommandPalette = dynamic(() => import("@/components/CommandPalette"), { ssr: false });
const InteractiveTerminal = dynamic(() => import("@/components/InteractiveTerminal"), { ssr: false });
const ResumeModal = dynamic(() => import("@/components/ResumeModal"), { ssr: false });

const queryClient = new QueryClient();

export default function AppShell({ children }: { children: ReactNode }) {
  const [mountEnhancements, setMountEnhancements] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  // Defer non-critical ambient canvas & cursor until after initial paint/idle
  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const isDesktop =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(min-width: 768px) and (pointer: fine)").matches
        : false;
    if (!isDesktop) return;
    if (win.requestIdleCallback) {
      const id = win.requestIdleCallback(() => setMountEnhancements(true), { timeout: 1200 });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = setTimeout(() => setMountEnhancements(true), 600);
    return () => clearTimeout(timer);
  }, []);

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
    <QueryClientProvider client={queryClient}>
      <ThemeProvider
        attribute="class"
        defaultTheme="dark"
        forcedTheme="dark"
        enableSystem={false}
        storageKey="trikam-theme"
      >
        <TooltipProvider>
          {mountEnhancements && <CustomCursor />}
          <Sonner />
          <div className="cinema-grain min-h-screen overflow-x-hidden bg-background text-foreground selection:bg-primary/20 selection:text-foreground flex flex-col">
            {mountEnhancements && (
              <>
                <AmbientCanvas />
                <InteractiveSpotlight />
                <StampRipple />
              </>
            )}
            <ScrollProgress />

            <Navbar />

            <main id="main-content" className="flex-1">
              {children}
            </main>

            <Footer />
            <MobileDock />
            <BackToTop />
            {mountEnhancements && (
              <CommandPalette
                onOpenResume={() => setIsResumeOpen(true)}
                onOpenTerminal={() => setIsTerminalOpen(true)}
              />
            )}
            {isTerminalOpen && (
              <InteractiveTerminal
                isOpen={isTerminalOpen}
                onClose={() => setIsTerminalOpen(false)}
                onOpenResume={() => setIsResumeOpen(true)}
              />
            )}
            {isResumeOpen && (
              <ResumeModal
                isOpen={isResumeOpen}
                onClose={() => setIsResumeOpen(false)}
              />
            )}
          </div>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
