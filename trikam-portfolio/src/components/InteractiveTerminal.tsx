import { useState, useRef, useEffect, KeyboardEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal as TerminalIcon, X, Minus, Square, Send, CornerDownLeft } from "lucide-react";
import { playTerminalBeep, playClickSound } from "@/lib/audio";
import { useTheme } from "next-themes";

interface InteractiveTerminalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume: () => void;
}

interface CommandOutput {
  id: string;
  command: string;
  result: React.ReactNode;
}

const COMMANDS = [
  "help",
  "whoami",
  "skills",
  "projects",
  "hackathon",
  "leetcode",
  "contact",
  "resume",
  "clear",
  "theme",
  "matrix",
  "sudo",
  "exit",
];

const InteractiveTerminal = ({ isOpen, onClose, onOpenResume }: InteractiveTerminalProps) => {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<CommandOutput[]>([
    {
      id: "initial",
      command: "welcome",
      result: (
        <div className="space-y-1 text-emerald-400">
          <p className="font-bold">Trikam Devasi — Portfolio Developer CLI [Version 2.4.0]</p>
          <p className="text-muted-foreground text-xs">
            Type <span className="text-emerald-400 font-bold">help</span> to view available commands or press <span className="text-foreground font-mono">ESC</span> to exit.
          </p>
        </div>
      ),
    },
  ]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [matrixActive, setMatrixActive] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
      playTerminalBeep();
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history, matrixActive]);

  const handleCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    playTerminalBeep();
    setCommandHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    const parts = trimmed.toLowerCase().split(" ");
    const cmd = parts[0];

    let resultNode: React.ReactNode = null;

    switch (cmd) {
      case "help":
        resultNode = (
          <div className="space-y-1 py-1 text-xs font-mono">
            <p className="text-emerald-400 font-bold mb-1">Available System Commands:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-muted-foreground">
              <div><span className="text-foreground font-bold">whoami</span> — Biography & academic credentials</div>
              <div><span className="text-foreground font-bold">skills</span> — Technical capabilities & toolset</div>
              <div><span className="text-foreground font-bold">projects</span> — Deployed apps & architecture notes</div>
              <div><span className="text-foreground font-bold">hackathon</span> — SU Hackathon 2026 winning recap</div>
              <div><span className="text-foreground font-bold">leetcode</span> — Algorithmic problem-solving stats</div>
              <div><span className="text-foreground font-bold">contact</span> — Email, social links & location</div>
              <div><span className="text-foreground font-bold">resume</span> — Open verified PDF resume</div>
              <div><span className="text-foreground font-bold">theme</span> — Toggle light / dark theme</div>
              <div><span className="text-foreground font-bold">matrix</span> — Toggle cyber matrix visualization</div>
              <div><span className="text-foreground font-bold">clear</span> — Clear terminal output history</div>
              <div><span className="text-foreground font-bold">exit</span> — Close terminal window</div>
            </div>
          </div>
        );
        break;

      case "whoami":
        resultNode = (
          <div className="space-y-1 text-xs font-mono leading-relaxed text-muted-foreground">
            <p className="text-foreground font-bold">Trikam Devasi</p>
            <p>Role: Full-Stack Developer &amp; B.Tech CSE Student (2025–2029)</p>
            <p>University: Swaminarayan University, Kalol, Gujarat, India</p>
            <p>Focus: Connecting high-fidelity React frontends with resilient Node.js backends, real-time WebSocket rooms, and AI diagnostic pipelines.</p>
            <p className="text-emerald-400">Status: Actively open to Software Engineering Internships for Summer/Fall 2026.</p>
          </div>
        );
        break;

      case "skills":
        resultNode = (
          <div className="space-y-2 text-xs font-mono text-muted-foreground">
            <div>
              <span className="text-primary font-bold">[01] Frontend:</span> React.js, Next.js, TypeScript, JavaScript (ES6+), Tailwind CSS, Framer Motion
            </div>
            <div>
              <span className="text-primary font-bold">[02] Backend:</span> Node.js, Express.js, Socket.io, RESTful APIs, JWT Auth, C++ (OOP & Algorithms)
            </div>
            <div>
              <span className="text-primary font-bold">[03] Databases:</span> MongoDB & Mongoose, PostgreSQL, Redis (Pub/Sub & Caching)
            </div>
            <div>
              <span className="text-primary font-bold">[04] DevOps & AI:</span> Docker (Compose), Git, GitHub, OpenAI API, Gemini API, Vercel
            </div>
          </div>
        );
        break;

      case "projects":
        resultNode = (
          <div className="space-y-2 text-xs font-mono">
            <p className="text-primary font-bold">Production Applications:</p>
            <ul className="space-y-1.5 text-muted-foreground">
              <li>
                <span className="text-foreground font-semibold">1. SkillSense AI</span> (Next.js, Node, Redis, LLM) — 3rd Place SU Hackathon Winner
                <br />
                <a href="https://skillsense-ai-seven.vercel.app/" target="_blank" rel="noreferrer" className="text-primary hover:underline ml-4">↳ Live Demo: skillsense-ai-seven.vercel.app</a>
              </li>
              <li>
                <span className="text-foreground font-semibold">2. Game Hub</span> (React, Node, Socket.io) — Real-time multiplayer rooms, synchronized state
                <br />
                <a href="https://trikamdevasi.github.io/game-portal" target="_blank" rel="noreferrer" className="text-primary hover:underline ml-4">↳ Live Demo: trikamdevasi.github.io/game-portal</a>
              </li>
              <li>
                <span className="text-foreground font-semibold">3. Cinephiles Watch</span> (React, TMDB API, Tailwind) — Live movie exploration portal
                <br />
                <a href="https://cinephiles-watch-react-js.onrender.com/" target="_blank" rel="noreferrer" className="text-primary hover:underline ml-4">↳ Live Demo: cinephiles-watch-react-js.onrender.com</a>
              </li>
              <li>
                <span className="text-foreground font-semibold">4. Expense Manager</span> (Node, Express, MongoDB, JWT) — Financial dashboard
                <br />
                <a href="https://expense-management-odoo.netlify.app/" target="_blank" rel="noreferrer" className="text-primary hover:underline ml-4">↳ Live Demo: expense-management-odoo.netlify.app</a>
              </li>
            </ul>
          </div>
        );
        break;

      case "hackathon":
        resultNode = (
          <div className="space-y-1 text-xs font-mono text-muted-foreground">
            <p className="text-amber-400 font-bold">🏆 SU Hackathon 2026 — 3rd Place Overall (Podium Finish)</p>
            <p>Venue: Sangam University, Bhilwara (36-Hour Intensive National Hackathon)</p>
            <p>Team: Quantum Coders (Trikam Devasi &amp; Teammates)</p>
            <p>Project: SkillSense AI — automated diagnostic evaluation platform featuring asynchronous Redis task queue processing.</p>
            <p>Field: 50+ collegiate teams from premier Indian universities.</p>
          </div>
        );
        break;

      case "leetcode":
        resultNode = (
          <div className="space-y-1 text-xs font-mono text-muted-foreground">
            <p className="text-amber-500 font-bold">⚡ LeetCode Problem Solving Profile</p>
            <p>Problems Solved: 250+ Algorithmic Challenges</p>
            <p>Core Language: C++ (Standard Template Library, OOP)</p>
            <p>Topics: Arrays, Two Pointers, Sliding Window, Trees, Graphs (BFS/DFS), Dynamic Programming</p>
            <p>Profile: <a href="https://leetcode.com/u/TrikamDevasi/" target="_blank" rel="noreferrer" className="text-primary underline">https://leetcode.com/u/TrikamDevasi/</a></p>
          </div>
        );
        break;

      case "contact":
        resultNode = (
          <div className="space-y-1 text-xs font-mono text-muted-foreground">
            <p className="text-primary font-bold">Direct Communication Channels:</p>
            <p>Email: <a href="mailto:trikam.devasi.cg@gmail.com" className="text-foreground underline">trikam.devasi.cg@gmail.com</a></p>
            <p>Location: Ahmedabad, Gujarat, India (IST UTC+5:30)</p>
            <p>GitHub: github.com/TrikamDevasi</p>
            <p>LinkedIn: linkedin.com/in/trikam-devasi</p>
            <p>X: x.com/TrikamDevasi16</p>
          </div>
        );
        break;

      case "resume":
        resultNode = <p className="text-xs font-mono text-primary">Opening PDF Resume viewer...</p>;
        setTimeout(() => onOpenResume(), 400);
        break;

      case "theme":
        const nextTheme = theme === "dark" ? "light" : "dark";
        setTheme(nextTheme);
        resultNode = <p className="text-xs font-mono text-primary">System theme switched to: {nextTheme.toUpperCase()}</p>;
        break;

      case "matrix":
        setMatrixActive((prev) => !prev);
        resultNode = (
          <p className="text-xs font-mono text-emerald-400">
            {matrixActive ? "Matrix visualization deactivated." : "Wake up, Neo... Matrix mode initiated."}
          </p>
        );
        break;

      case "sudo":
        resultNode = (
          <p className="text-xs font-mono text-rose-400">
            Permission denied: You already possess root access in our hearts.
          </p>
        );
        break;

      case "clear":
        setHistory([]);
        setInput("");
        return;

      case "exit":
        onClose();
        return;

      default:
        resultNode = (
          <p className="text-xs font-mono text-rose-400">
            Command not recognized: "{cmd}". Type <span className="text-emerald-400 font-bold">help</span> for available commands.
          </p>
        );
        break;
    }

    setHistory((prev) => [
      ...prev,
      {
        id: Math.random().toString(),
        command: trimmed,
        result: resultNode,
      },
    ]);
    setInput("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommand(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const nextIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(nextIndex);
        setInput(commandHistory[nextIndex]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex !== -1) {
        const nextIndex = historyIndex + 1;
        if (nextIndex >= commandHistory.length) {
          setHistoryIndex(-1);
          setInput("");
        } else {
          setHistoryIndex(nextIndex);
          setInput(commandHistory[nextIndex]);
        }
      }
    } else if (e.key === "Escape") {
      onClose();
    } else if (e.key === "Tab") {
      e.preventDefault();
      // Auto-complete command
      const match = COMMANDS.find((c) => c.startsWith(input.toLowerCase().trim()));
      if (match) {
        setInput(match);
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="w-full max-w-2xl bg-[#0c0d10] border border-border/80 rounded-xl overflow-hidden shadow-2xl flex flex-col h-[520px] max-h-[85vh] text-foreground font-mono"
            onClick={() => inputRef.current?.focus()}
          >
            {/* Window Title Bar */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#14151b] border-b border-border/60 select-none">
              <div className="flex items-center gap-2">
                <button
                  onClick={onClose}
                  className="w-3 h-3 rounded-full bg-rose-500/80 hover:bg-rose-500 transition-colors flex items-center justify-center group"
                  aria-label="Close terminal"
                >
                  <X size={8} className="text-black opacity-0 group-hover:opacity-100" />
                </button>
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <div className="flex items-center gap-1.5 ml-3 text-xs text-muted-foreground font-semibold">
                  <TerminalIcon size={13} className="text-emerald-400" />
                  <span>trikam@portfolio: ~ (zsh)</span>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="hidden sm:inline text-[11px] text-muted-foreground/70">Press Tab to auto-complete</span>
                <button
                  onClick={onClose}
                  className="text-muted-foreground hover:text-foreground p-1 transition-colors"
                  aria-label="Close"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Matrix rain background overlay if activated */}
            {matrixActive && (
              <div className="absolute inset-x-0 bottom-0 top-10 pointer-events-none opacity-20 overflow-hidden text-emerald-400 text-[10px] leading-3 select-none flex justify-around">
                {Array.from({ length: 16 }).map((_, i) => (
                  <div key={i} className="animate-pulse">
                    0101010110010101011010101011001010101101010101100101010110101
                  </div>
                ))}
              </div>
            )}

            {/* Terminal Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3 font-mono text-xs sm:text-sm">
              {history.map((item) => (
                <div key={item.id} className="space-y-1">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <span className="text-emerald-400 font-bold">trikam@portfolio</span>
                    <span>:</span>
                    <span className="text-blue-400 font-bold">~</span>
                    <span>$</span>
                    <span className="text-foreground font-bold">{item.command}</span>
                  </div>
                  <div className="pl-4 border-l border-border/40 py-1">
                    {item.result}
                  </div>
                </div>
              ))}

              <div ref={bottomRef} />
            </div>

            {/* Input Line */}
            <div className="flex items-center gap-2 p-3 sm:p-4 bg-[#14151b]/80 border-t border-border/60">
              <span className="text-emerald-400 font-bold text-xs sm:text-sm">trikam@portfolio</span>
              <span className="text-muted-foreground text-xs">:</span>
              <span className="text-blue-400 font-bold text-xs sm:text-sm">~</span>
              <span className="text-emerald-400 font-bold text-xs sm:text-sm">$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="type a command... (e.g. help, skills, projects, hackathon)"
                className="flex-1 bg-transparent text-foreground text-xs sm:text-sm outline-none placeholder:text-muted-foreground/40 font-mono"
                autoComplete="off"
                spellCheck="false"
              />
              <button
                onClick={() => handleCommand(input)}
                className="text-muted-foreground hover:text-emerald-400 p-1.5 rounded transition-colors"
                aria-label="Send command"
              >
                <CornerDownLeft size={14} />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default InteractiveTerminal;
