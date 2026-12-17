"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const InteractiveSpotlight = () => {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (shouldReduceMotion || !ref.current) return;
    const el = ref.current;
    let rafId = 0;

    const handleMove = (e: PointerEvent) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        el.style.opacity = "1";
        el.style.background = `radial-gradient(600px circle at ${e.clientX}px ${e.clientY}px, rgba(168, 185, 160, 0.16), transparent 65%)`;
      });
    };
    const handleLeave = () => {
      el.style.opacity = "0";
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 opacity-0 transition-opacity duration-300"
    />
  );
};

export default InteractiveSpotlight;
