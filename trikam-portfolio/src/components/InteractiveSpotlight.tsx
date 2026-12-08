import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const InteractiveSpotlight = () => {
  const shouldReduceMotion = useReducedMotion();
  const [pos, setPos] = useState({ x: -1000, y: -1000 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const handleMove = (e: PointerEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
    };
    const handleLeave = () => setVisible(false);

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [shouldReduceMotion, visible]);

  if (shouldReduceMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
      style={{
        opacity: visible ? 1 : 0,
        background: `radial-gradient(650px circle at ${pos.x}px ${pos.y}px, rgba(245, 158, 11, 0.075), transparent 65%)`,
      }}
    />
  );
};

export default InteractiveSpotlight;
