"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandSeparator,
} from "@/components/ui/command";
import {
  FileText,
  Copy,
  Terminal,
  ExternalLink,
  Laptop,
  Trophy,
  User,
  Wrench,
  Award,
  Github,
  Mail,
  ArrowUpRight,
  Code2,
} from "lucide-react";
import { toast } from "sonner";

interface CommandPaletteProps {
  onOpenResume: () => void;
  onOpenTerminal: () => void;
}

const CommandPalette = ({ onOpenResume, onOpenTerminal }: CommandPaletteProps) => {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };

    const handleCustomOpen = () => setOpen(true);

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("trikam-open-command-palette", handleCustomOpen);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("trikam-open-command-palette", handleCustomOpen);
    };
  }, []);

  const navigateTo = (path: string) => {
    setOpen(false);
    router.push(path);
  };

  const copyEmail = () => {
    setOpen(false);
    navigator.clipboard.writeText("trikam.devasi.cg@gmail.com");
    toast.success("Email copied to clipboard", {
      description: "trikam.devasi.cg@gmail.com",
    });
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <div className="bg-surface border border-border rounded-xl overflow-hidden shadow-2xl">
        <CommandInput placeholder="Search routes, live applications, or actions..." />
        <CommandList className="max-h-[380px] p-2 text-sm font-sans">
          <CommandEmpty className="py-6 text-center text-xs text-muted-foreground font-mono">
            No matching results found.
          </CommandEmpty>

          <CommandGroup heading="Quick Actions">
            <CommandItem
              onSelect={() => {
                setOpen(false);
                onOpenResume();
              }}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <FileText size={15} className="text-primary" />
              <span>View Resume (PDF)</span>
              <span className="ml-auto text-[10px] font-mono text-muted-foreground">Preview</span>
            </CommandItem>

            <CommandItem
              onSelect={() => {
                setOpen(false);
                onOpenTerminal();
              }}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <Terminal size={15} className="text-primary" />
              <span>Open Developer Terminal</span>
              <span className="ml-auto text-[10px] font-mono text-muted-foreground">~ / CLI</span>
            </CommandItem>

            <CommandItem
              onSelect={copyEmail}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <Copy size={15} className="text-muted-foreground" />
              <span>Copy Email Address</span>
              <span className="ml-auto text-[10px] font-mono text-muted-foreground">trikam.devasi.cg@gmail.com</span>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator className="my-1.5" />

          <CommandGroup heading="Navigation">
            <CommandItem
              onSelect={() => navigateTo("/")}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <Laptop size={15} className="text-primary" />
              <span>Home Overview</span>
            </CommandItem>
            <CommandItem
              onSelect={() => navigateTo("/projects")}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <Laptop size={15} className="text-primary" />
              <span>Selected Projects</span>
            </CommandItem>
            <CommandItem
              onSelect={() => navigateTo("/api-lab")}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <Terminal size={15} className="text-primary" />
              <span>API Sandbox</span>
            </CommandItem>
            <CommandItem
              onSelect={() => navigateTo("/incidents")}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <Code2 size={15} className="text-primary" />
              <span>Engineering Case Studies</span>
            </CommandItem>
            <CommandItem
              onSelect={() => navigateTo("/workspace")}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <Wrench size={15} className="text-primary" />
              <span>Developer Workspace</span>
            </CommandItem>
            <CommandItem
              onSelect={() => navigateTo("/decisions")}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <Code2 size={15} className="text-primary" />
              <span>Architecture Trade-Offs</span>
            </CommandItem>
            <CommandItem
              onSelect={() => navigateTo("/recruiter")}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <FileText size={15} className="text-primary" />
              <span>Recruiter Brief (60s View)</span>
            </CommandItem>
            <CommandItem
              onSelect={() => navigateTo("/about")}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <User size={15} className="text-muted-foreground" />
              <span>About &amp; Technical Skills</span>
            </CommandItem>
            <CommandItem
              onSelect={() => navigateTo("/hackathons")}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <Trophy size={15} className="text-primary" />
              <span>Hackathons &amp; Milestones</span>
            </CommandItem>
            <CommandItem
              onSelect={() => navigateTo("/certifications")}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <Award size={15} className="text-muted-foreground" />
              <span>Certificates &amp; Credentials</span>
            </CommandItem>
            <CommandItem
              onSelect={() => navigateTo("/contact")}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <Mail size={15} className="text-primary" />
              <span>Contact</span>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator className="my-1.5" />

          <CommandGroup heading="Live Deployments">
            <CommandItem
              onSelect={() => {
                setOpen(false);
                window.open("https://tic-tech-toe-ecommerce-website.vercel.app/", "_blank");
              }}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <ArrowUpRight size={15} className="text-primary" />
              <div className="flex flex-col">
                <span className="font-semibold text-foreground">PriceIQ</span>
                <span className="text-[11px] text-muted-foreground">Dynamic Pricing · React, Express, Redis &amp; PyTorch</span>
              </div>
              <span className="ml-auto text-[10px] font-mono text-primary bg-primary/10 px-2 py-0.5 rounded">Live</span>
            </CommandItem>

            <CommandItem
              onSelect={() => {
                setOpen(false);
                window.open("https://ryyvora-ai.vercel.app/", "_blank");
              }}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <ArrowUpRight size={15} className="text-primary" />
              <div className="flex flex-col">
                <span className="font-semibold text-foreground">Ryyvora AI</span>
                <span className="text-[11px] text-muted-foreground">SIH 2026 Workforce Intelligence · Next.js &amp; MongoDB</span>
              </div>
              <span className="ml-auto text-[10px] font-mono text-primary bg-primary/10 px-2 py-0.5 rounded">Live</span>
            </CommandItem>

            <CommandItem
              onSelect={() => {
                setOpen(false);
                window.open("https://agenttrio.vercel.app/", "_blank");
              }}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <ArrowUpRight size={15} className="text-primary" />
              <div className="flex flex-col">
                <span className="font-semibold text-foreground">AgentTrio</span>
                <span className="text-[11px] text-muted-foreground">Multi-Agent Event Planner · TypeScript &amp; Google GenAI</span>
              </div>
              <span className="ml-auto text-[10px] font-mono text-primary bg-primary/10 px-2 py-0.5 rounded">Live</span>
            </CommandItem>

            <CommandItem
              onSelect={() => {
                setOpen(false);
                window.open("https://e-commerce-theta-one-51.vercel.app/", "_blank");
              }}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <ArrowUpRight size={15} className="text-primary" />
              <div className="flex flex-col">
                <span className="font-semibold text-foreground">Kanso Market</span>
                <span className="text-[11px] text-muted-foreground">Next.js Storefront · MongoDB &amp; jose Auth</span>
              </div>
              <span className="ml-auto text-[10px] font-mono text-primary bg-primary/10 px-2 py-0.5 rounded">Live</span>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator className="my-1.5" />

          <CommandGroup heading="Profiles">
            <CommandItem
              onSelect={() => {
                setOpen(false);
                window.open("https://github.com/TrikamDevasi", "_blank");
              }}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <Github size={15} className="text-muted-foreground" />
              <span>GitHub (@TrikamDevasi)</span>
              <ExternalLink size={12} className="ml-auto text-muted-foreground" />
            </CommandItem>
            <CommandItem
              onSelect={() => {
                setOpen(false);
                window.open("https://leetcode.com/u/TrikamDevasi/", "_blank");
              }}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <Code2 size={15} className="text-primary" />
              <span>LeetCode (250+ Solved)</span>
              <ExternalLink size={12} className="ml-auto text-muted-foreground" />
            </CommandItem>
            <CommandItem
              onSelect={() => {
                setOpen(false);
                window.open("https://www.linkedin.com/in/trikam-devasi/", "_blank");
              }}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <ExternalLink size={15} className="text-primary" />
              <span>LinkedIn</span>
              <ExternalLink size={12} className="ml-auto text-muted-foreground" />
            </CommandItem>
          </CommandGroup>
        </CommandList>

        <div className="flex items-center justify-between p-2.5 border-t border-border bg-surface-elevated/40 text-[10px] font-mono text-muted-foreground">
          <div className="flex items-center gap-3">
            <span><kbd className="px-1.5 py-0.5 rounded bg-surface border border-border">↑↓</kbd> Navigate</span>
            <span><kbd className="px-1.5 py-0.5 rounded bg-surface border border-border">↵</kbd> Select</span>
            <span><kbd className="px-1.5 py-0.5 rounded bg-surface border border-border">Esc</kbd> Close</span>
          </div>
          <span className="text-primary font-semibold">Trikam Devasi</span>
        </div>
      </div>
    </CommandDialog>
  );
};

export default CommandPalette;
