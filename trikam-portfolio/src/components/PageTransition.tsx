import { ReactNode, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface PageTransitionProps {
  children: ReactNode;
  topPadding?: boolean;
}

const PageTransition = ({ children, topPadding = true }: PageTransitionProps) => {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  return (
    <motion.div
      initial={
        shouldReduceMotion
          ? { opacity: 0 }
          : {
              opacity: 0.4,
              y: 28,
              clipPath: "ellipse(92% 90% at 50% 100%)",
            }
      }
      animate={
        shouldReduceMotion
          ? { opacity: 1 }
          : {
              opacity: 1,
              y: 0,
              clipPath: "ellipse(150% 150% at 50% 50%)",
            }
      }
      exit={
        shouldReduceMotion
          ? { opacity: 0 }
          : {
              opacity: 0,
              y: -18,
              clipPath: "ellipse(90% 80% at 50% 0%)",
            }
      }
      transition={{
        duration: shouldReduceMotion ? 0.15 : 0.48,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={
        topPadding
          ? "pt-14 sm:pt-16 min-h-[calc(100vh-140px)] will-change-[transform,clip-path,opacity]"
          : "min-h-[calc(100vh-140px)] will-change-[transform,clip-path,opacity]"
      }
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;
