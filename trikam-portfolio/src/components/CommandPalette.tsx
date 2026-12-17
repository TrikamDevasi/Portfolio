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
  Sun,
  Moon,
  Volume2,
  VolumeX,
  ExternalLink,
  Laptop,
  Trophy,
  User,
  Wrench,
  Award,
  Figma,
  Github,
  Mail,
  ArrowUpRight,
  Code2,
  Sparkles,
} from "lucide-react";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import { playClickSound, toggleAudioMute, getAudioMuted } from "@/lib/audio";

interface CommandPaletteProps {
  onOpenResume: () => void;
  onOpenTerminal: () => void;
}

const CommandPalette = ({ onOpenResume, onOpenTerminal }: CommandPaletteProps) => {
  const [open, setOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(getAudioMuted());
  const { theme, setTheme } = useTheme();
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
        playClickSound(900, 0.04);
      }
    };

    const handleCustomOpen = () => {
      setOpen(true);
      playClickSound(900, 0.04);
    };

    const handleSoundToggle = (e: Event) => {
      const customEvent = e as CustomEvent<{ isAudioMuted: boolean }>;
      setIsMuted(customEvent.detail.isAudioMuted);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("trikam-open-command-palette", handleCustomOpen);
    window.addEventListener("trikam-sound-toggle", handleSoundToggle);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("trikam-open-command-palette", handleCustomOpen);
      window.removeEventListener("trikam-sound-toggle", handleSoundToggle);
    };
  }, []);

  const scrollToSection = (_id: string, path: string) => {
    setOpen(false);
    playClickSound(1000, 0.03);
    router.push(path);
  };

  const copyEmail = () => {
    setOpen(false);
    playClickSound(1100, 0.04);
    navigator.clipboard.writeText("trikam.devasi.cg@gmail.com");
    toast.success("Email copied to clipboard!", {
      description: "trikam.devasi.cg@gmail.com",
    });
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
    <CommandDialog open={open} onOpenChange={setOpen}>
      <div className="bg-surface border border-border rounded-xl overflow-hidden shadow-2xl">
        <CommandInput placeholder="Type a command, project, or section..." />
        <CommandList className="max-h-[380px] p-2 text-sm font-sans">
          <CommandEmpty className="py-6 text-center text-xs text-muted-foreground font-mono">
            No matching results found.
          </CommandEmpty>

          {/* Quick Actions */}
          <CommandGroup heading="Quick Actions">
            <CommandItem
              onSelect={() => {
                setOpen(false);
                onOpenResume();
                playClickSound();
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
                playClickSound(600, 0.05);
              }}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <Terminal size={15} className="text-emerald-400" />
              <span>Launch Interactive Dev Terminal</span>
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

            <CommandItem
              onSelect={handleToggleSound}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              {isMuted ? <VolumeX size={15} className="text-muted-foreground" /> : <Volume2 size={15} className="text-primary" />}
              <span>Tactile Feedback Sounds: {isMuted ? "Disabled (Click to Enable)" : "Enabled"}</span>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator className="my-1.5" />

          {/* Navigation Sections */}
          <CommandGroup heading="Jump to Section">
            <CommandItem
              onSelect={() => scrollToSection("main-content", "/")}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <Sparkles size={15} className="text-primary" />
              <span>Hero & Identity</span>
            </CommandItem>
            <CommandItem
              onSelect={() => scrollToSection("home", "/")}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <Sparkles size={15} className="text-primary" />
              <span>Home — TRIKAM.DEV Universe</span>
            </CommandItem>
            <CommandItem
              onSelect={() => scrollToSection("api-lab", "/api-lab")}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <Terminal size={15} className="text-primary" />
              <span>Interactive API Lab</span>
            </CommandItem>
            <CommandItem
              onSelect={() => scrollToSection("incidents", "/incidents")}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <Award size={15} className="text-primary" />
              <span>Engineering Incident Room</span>
            </CommandItem>
            <CommandItem
              onSelect={() => scrollToSection("workspace", "/workspace")}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <Wrench size={15} className="text-primary" />
              <span>My Digital Workspace (Tech Stack &amp; Journal)</span>
            </CommandItem>
            <CommandItem
              onSelect={() => scrollToSection("decisions", "/decisions")}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <Code2 size={15} className="text-primary" />
              <span>Engineering Decision Engine</span>
            </CommandItem>
            <CommandItem
              onSelect={() => scrollToSection("recruiter", "/recruiter")}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <FileText size={15} className="text-primary" />
              <span>Recruiter Mode (60-Second Briefing)</span>
            </CommandItem>
            <CommandItem
              onSelect={() => scrollToSection("about", "/about")}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <User size={15} className="text-muted-foreground" />
              <span>About & Engineering Profile</span>
            </CommandItem>
            <CommandItem
              onSelect={() => scrollToSection("skills", "/skills")}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <Wrench size={15} className="text-muted-foreground" />
              <span>Technical Capabilities & Architecture</span>
            </CommandItem>
            <CommandItem
              onSelect={() => scrollToSection("projects", "/projects")}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <Laptop size={15} className="text-primary" />
              <span>Selected Work (Projects)</span>
            </CommandItem>
            <CommandItem
              onSelect={() => scrollToSection("hackathons", "/hackathons")}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <Trophy size={15} className="text-amber-400" />
              <span>Competitive Engineering & Hackathons</span>
            </CommandItem>
            <CommandItem
              onSelect={() => scrollToSection("achievements", "/achievements")}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <Award size={15} className="text-muted-foreground" />
              <span>Milestones & LeetCode</span>
            </CommandItem>
            <CommandItem
              onSelect={() => scrollToSection("certifications", "/certifications")}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <Award size={15} className="text-muted-foreground" />
              <span>Verified Certifications</span>
            </CommandItem>
            <CommandItem
              onSelect={() => scrollToSection("figma", "/figma")}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <Figma size={15} className="text-muted-foreground" />
              <span>UI/UX Figma Prototypes</span>
            </CommandItem>
            <CommandItem
              onSelect={() => scrollToSection("github", "/github")}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <Github size={15} className="text-muted-foreground" />
              <span>GitHub Activity & Repositories</span>
            </CommandItem>
            <CommandItem
              onSelect={() => scrollToSection("contact", "/contact")}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <Mail size={15} className="text-primary" />
              <span>Contact & Direct Inquiries</span>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator className="my-1.5" />

          {/* Direct Live Projects */}
          <CommandGroup heading="Launch Live Applications">
            <CommandItem
              onSelect={() => {
                setOpen(false);
                window.open("https://skillsense-ai-seven.vercel.app/", "_blank");
              }}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <ArrowUpRight size={15} className="text-primary" />
              <div className="flex flex-col">
                <span className="font-semibold text-foreground">SkillSense AI</span>
                <span className="text-[11px] text-muted-foreground">SU Hackathon 3rd Place · Next.js, Redis & LLM</span>
              </div>
              <span className="ml-auto text-[10px] font-mono text-primary bg-primary/10 px-2 py-0.5 rounded">Live Demo</span>
            </CommandItem>

            <CommandItem
              onSelect={() => {
                setOpen(false);
                window.open("https://trikamdevasi.github.io/game-portal", "_blank");
              }}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <ArrowUpRight size={15} className="text-primary" />
              <div className="flex flex-col">
                <span className="font-semibold text-foreground">Game Hub</span>
                <span className="text-[11px] text-muted-foreground">Real-Time Multiplayer Rooms · Socket.io & React</span>
              </div>
              <span className="ml-auto text-[10px] font-mono text-primary bg-primary/10 px-2 py-0.5 rounded">Live Demo</span>
            </CommandItem>

            <CommandItem
              onSelect={() => {
                setOpen(false);
                window.open("https://cinephiles-watch-react-js.onrender.com/", "_blank");
              }}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <ArrowUpRight size={15} className="text-primary" />
              <div className="flex flex-col">
                <span className="font-semibold text-foreground">Cinephiles Watch</span>
                <span className="text-[11px] text-muted-foreground">Movie Discovery Platform · TMDB & React</span>
              </div>
              <span className="ml-auto text-[10px] font-mono text-primary bg-primary/10 px-2 py-0.5 rounded">Live Demo</span>
            </CommandItem>

            <CommandItem
              onSelect={() => {
                setOpen(false);
                window.open("https://expense-management-odoo.netlify.app/", "_blank");
              }}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <ArrowUpRight size={15} className="text-primary" />
              <div className="flex flex-col">
                <span className="font-semibold text-foreground">Expense Manager</span>
                <span className="text-[11px] text-muted-foreground">MERN Stack Financial Analytics · MongoDB Aggregation</span>
              </div>
              <span className="ml-auto text-[10px] font-mono text-primary bg-primary/10 px-2 py-0.5 rounded">Live Demo</span>
            </CommandItem>
          </CommandGroup>

          <CommandSeparator className="my-1.5" />

          {/* External Profiles */}
          <CommandGroup heading="Engineering Profiles">
            <CommandItem
              onSelect={() => {
                setOpen(false);
                window.open("https://github.com/TrikamDevasi", "_blank");
              }}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <Github size={15} className="text-muted-foreground" />
              <span>GitHub Profile (@TrikamDevasi)</span>
              <ExternalLink size={12} className="ml-auto text-muted-foreground" />
            </CommandItem>

            <CommandItem
              onSelect={() => {
                setOpen(false);
                window.open("https://leetcode.com/u/TrikamDevasi/", "_blank");
              }}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <Code2 size={15} className="text-amber-500" />
              <span>LeetCode (250+ Problems Solved)</span>
              <ExternalLink size={12} className="ml-auto text-muted-foreground" />
            </CommandItem>

            <CommandItem
              onSelect={() => {
                setOpen(false);
                window.open("https://www.linkedin.com/in/trikam-devasi/", "_blank");
              }}
              className="flex items-center gap-2.5 px-3 py-2 cursor-pointer rounded-lg hover:bg-surface-elevated"
            >
              <ExternalLink size={15} className="text-blue-500" />
              <span>LinkedIn Profile</span>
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
          <span className="text-primary font-semibold">Trikam Devasi Portfolio</span>
        </div>
      </div>
    </CommandDialog>
  );
};

export default CommandPalette;
