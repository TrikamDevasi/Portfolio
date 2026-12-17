"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

interface Ripple {
  id: number;
  x: number;
  y: number;
}

const StampRipple = () => {
  const shouldReduceMotion = useReducedMotion();
  const [ripples, setRipples] = useState<Ripple[]>([]);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const handlePointerDown = (e: PointerEvent) => {
      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 450);
    };

    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    return () => window.removeEventListener("pointerdown", handlePointerDown);
  }, [shouldReduceMotion]);

  if (shouldReduceMotion || ripples.length === 0) return null;

  return (
    <>
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="nb-stamp-ripple"
          style={{ left: r.x, top: r.y }}
        />
      ))}
    </>
  );
};

export default StampRipple;
