"use client";

import React from "react";

interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className = "" }) => {
  return (
    <span className={`group inline-flex items-center gap-2.5 select-none ${className}`}>
      <span
        aria-hidden="true"
        className="relative inline-flex h-8 w-8 items-center justify-center rounded-md bg-primary/12 border border-primary/35 group-hover:border-primary/70 group-hover:bg-primary/18 transition-colors duration-200"
      >
        <span className="font-tight text-[13px] font-extrabold tracking-tighter text-foreground">
          T
        </span>
        <span className="font-tight text-[13px] font-extrabold tracking-tighter text-primary -ml-[1px]">
          D
        </span>
      </span>

      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground/90 group-hover:text-foreground transition-colors whitespace-nowrap">
        TRIKAM DEVASI
      </span>
    </span>
  );
};

export default Logo;
