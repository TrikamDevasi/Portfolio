"use client";

import { ReactNode, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { ThemeProvider } from "next-themes";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileDock from "@/components/MobileDock";
import BackToTop from "@/components/BackToTop";

const CommandPalette = dynamic(() => import("@/components/CommandPalette"), { ssr: false });
const InteractiveTerminal = dynamic(() => import("@/components/InteractiveTerminal"), { ssr: false });
const ResumeModal = dynamic(() => import("@/components/ResumeModal"), { ssr: false });

export default function AppShell({ children }: { children: ReactNode }) {
  const [mountPalette, setMountPalette] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (win.requestIdleCallback) {
      const id = win.requestIdleCallback(() => setMountPalette(true), { timeout: 1200 });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = setTimeout(() => setMountPalette(true), 400);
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
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem
      storageKey="trikam-theme"
    >
      <TooltipProvider>
        <Sonner />
        <div className="min-h-screen overflow-x-hidden bg-background text-foreground selection:bg-primary/20 selection:text-foreground flex flex-col">
          <ScrollProgress />
          <Navbar />

          <main id="main-content" className="flex-1">
            {children}
          </main>

          <Footer />
          <MobileDock />
          <BackToTop />

          {mountPalette && (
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
  );
}
