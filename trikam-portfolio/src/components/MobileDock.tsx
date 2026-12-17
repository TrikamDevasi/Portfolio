"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Cpu, Terminal, Wrench, Mail } from "lucide-react";
import { playClickSound } from "@/lib/audio";

const DOCK_ITEMS = [
  { label: "Home", to: "/", icon: Home },
  { label: "X-Ray", to: "/projects", icon: Cpu },
  { label: "API Lab", to: "/api-lab", icon: Terminal },
  { label: "Workspace", to: "/workspace", icon: Wrench },
  { label: "Contact", to: "/contact", icon: Mail },
];

const MobileDock = () => {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile Quick Navigation"
      className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 xl:hidden w-[calc(100%-24px)] max-w-md"
    >
      <div className="grid grid-cols-5 gap-1 p-1.5 rounded-full bg-surface/95 backdrop-blur-xl border border-border shadow-hard-sm">
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.to;
          return (
            <Link
              key={item.to}
              href={item.to}
              onClick={() => playClickSound(950, 0.03)}
              className={`flex flex-col items-center justify-center py-1.5 rounded-full transition-colors ${
                isActive
                  ? "bg-primary text-primary-foreground font-bold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon size={15} />
              <span className="font-mono text-[9px] uppercase tracking-wider mt-0.5">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileDock;
