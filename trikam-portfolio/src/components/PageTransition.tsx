"use client";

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

  // Home page renders immediately at opacity: 1 for instant FCP & LCP
  if (!topPadding || shouldReduceMotion) {
    return (
      <div className={topPadding ? "pt-14 sm:pt-16 min-h-[calc(100vh-140px)]" : "min-h-[calc(100vh-140px)]"}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0.7, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.32,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="pt-14 sm:pt-16 min-h-[calc(100vh-140px)]"
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;
