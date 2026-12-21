"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { playClickSound } from "@/lib/audio";

const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";
  const label = isDark ? "Switch to Sand light theme" : "Switch to Espresso dark theme";

  const handleToggle = () => {
    playClickSound(1100, 0.03);
    const root = document.documentElement;
    root.classList.add("theme-transitioning");
    setTheme(isDark ? "light" : "dark");
    window.setTimeout(() => root.classList.remove("theme-transitioning"), 320);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={label}
      title={label}
      className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-border bg-surface-elevated text-muted-foreground hover:text-foreground hover:border-foreground transition-all cursor-pointer shrink-0"
    >
      {isDark ? <Sun size={14} className="text-primary" /> : <Moon size={14} />}
    </button>
  );
};

export default ThemeToggle;