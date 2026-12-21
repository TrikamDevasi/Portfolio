"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Github, Linkedin, Youtube, Twitter, Code2, Mail, ArrowUpRight } from "lucide-react";
import { playClickSound } from "@/lib/audio";

const socialLinks = [
  { icon: Github, href: "https://github.com/TrikamDevasi", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/trikam-devasi/", label: "LinkedIn" },
  { icon: Code2, href: "https://leetcode.com/u/TrikamDevasi/", label: "LeetCode" },
  { icon: Twitter, href: "https://x.com/TrikamDevasi16", label: "Twitter" },
  { icon: Youtube, href: "https://youtube.com/@trikamdevasi16?si=erOHjEcrcvh1mS6Z", label: "YouTube" },
  { icon: Mail, href: "mailto:trikam.devasi.cg@gmail.com", label: "Email" },
];

const footerRoutes = [
  { label: "Project X-Ray", to: "/projects" },
  { label: "API Lab", to: "/api-lab" },
  { label: "Incident Room", to: "/incidents" },
  { label: "Digital Workspace", to: "/workspace" },
  { label: "Decision Engine", to: "/decisions" },
  { label: "Recruiter Mode", to: "/recruiter" },
  { label: "Admin Studio", to: "/admin" },
];

const Footer = () => {
  const [istTime, setIstTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      try {
        setIstTime(
          new Intl.DateTimeFormat("en-IN", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
          }).format(new Date())
        );
      } catch {
        setIstTime("IST");
      }
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="pt-14 pb-24 xl:pb-10 px-6 md:px-12 bg-surface border-t border-border relative z-10">
      <div className="w-full mx-auto max-w-[1400px]">
        {/* Oversized Editorial Masthead */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 mb-8 border-b border-border">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary font-bold block mb-2">
              TRIKAM.DEV // THE ENGINEERING UNIVERSE
            </span>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-tight font-extrabold tracking-[-0.04em] text-foreground leading-none">
              TRIKAM{" "}
              <span className="font-serif italic font-normal text-primary">
                Devasi.
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground font-mono mt-3">
              Building ideas into systems. Turning problems into products.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-4">
            <div className="px-3.5 py-2 rounded-xl bg-surface-elevated border border-border font-mono text-xs text-foreground">
              <span className="text-muted-foreground mr-2">AHMEDABAD · IST</span>
              <span className="text-primary font-bold tabular-nums">{istTime}</span>
            </div>

            <div className="flex items-center gap-2">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit Trikam Devasi on ${label}`}
                  title={label}
                  className="p-2.5 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-foreground hover:-translate-y-0.5 hover:shadow-hard-sm bg-surface-hover active:scale-95 transition-all duration-200 cursor-pointer"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Universe Directory */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pb-8 mb-6 border-b border-border/60">
          {footerRoutes.map((r) => (
            <Link
              key={r.to}
              href={r.to}
              onClick={() => playClickSound(950, 0.03)}
              className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              <span>{r.label}</span>
              <ArrowUpRight size={11} />
            </Link>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-muted-foreground font-mono">
            © {new Date().getFullYear()} Trikam Devasi. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground font-mono">
            Next.js · TypeScript · Tailwind CSS · Vercel
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
