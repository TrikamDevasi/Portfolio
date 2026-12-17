"use client";

import { useState, useEffect, useCallback } from "react";
import { useReducedMotion } from "framer-motion";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·#";

interface ScrambleTextProps {
  text: string;
  className?: string;
}

const ScrambleText = ({ text, className = "" }: ScrambleTextProps) => {
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(text);

  const runScramble = useCallback(() => {
    if (shouldReduceMotion) {
      setDisplay(text);
      return;
    }
    let iteration = 0;
    const interval = window.setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((char, idx) => {
            if (char === " " || char === "." || char === "/") return char;
            if (idx < iteration) return text[idx];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("")
      );
      iteration += 0.6;
      if (iteration >= text.length) {
        window.clearInterval(interval);
        setDisplay(text);
      }
    }, 24);
    return () => window.clearInterval(interval);
  }, [text, shouldReduceMotion]);

  useEffect(() => {
    const cleanup = runScramble();
    return cleanup;
  }, [runScramble]);

  return (
    <span onMouseEnter={runScramble} className={className}>
      {display}
    </span>
  );
};

export default ScrambleText;
