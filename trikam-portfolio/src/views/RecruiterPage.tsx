"use client";

import { useState } from "react";
import Link from "next/link";
import { FileText, ExternalLink, Github, Linkedin, Mail, Award, Compass } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import ResumeModal from "@/components/ResumeModal";
import { PROFILE, VERIFIED_PROJECTS, VERIFIED_TECH_STACK } from "@/data/portfolioData";
import { playClickSound } from "@/lib/audio";

const RecruiterPage = () => {
  const [resumeOpen, setResumeOpen] = useState(false);

  const topProjects = VERIFIED_PROJECTS.slice(0, 5);

  return (
    <PageTransition>
      <section className="section-padding">
        <div className="w-full max-w-5xl mx-auto space-y-10">
          {/* Mode Banner */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-surface border border-primary/40 shadow-hard-sm">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-wider text-foreground font-semibold">
                RECRUITER MODE · 60-SECOND BRIEFING
              </span>
            </div>
            <Link
              href="/"
              onClick={() => playClickSound(950, 0.03)}
              className="btn-secondary !py-1.5 !px-3.5 !text-[11px]"
            >
              <Compass size={13} />
              <span>Switch to Explorer Mode</span>
            </Link>
          </div>

          {/* Header Summary */}
          <div className="editorial-card p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-primary font-bold">
                {PROFILE.availability}
              </span>
              <h1 className="text-3xl sm:text-4xl font-tight font-extrabold text-foreground">
                {PROFILE.name}
              </h1>
              <p className="text-base font-serif italic text-foreground/90">
                {PROFILE.role} — {PROFILE.education.degree} at {PROFILE.education.institution} ({PROFILE.education.period})
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {PROFILE.statement} Focused on React, Next.js, Node.js, Express, MongoDB, PostgreSQL, Redis queues, and Socket.io real-time systems.
              </p>
            </div>

            <div className="flex flex-col gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  playClickSound(1000, 0.03);
                  setResumeOpen(true);
                }}
                className="btn-primary justify-center"
              >
                <FileText size={14} />
                <span>View Resume PDF</span>
              </button>
              <div className="flex items-center gap-2">
                <a href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer" className="btn-secondary !px-3 !py-2" aria-label="GitHub">
                  <Github size={14} />
                </a>
                <a href={PROFILE.socials.linkedin} target="_blank" rel="noopener noreferrer" className="btn-secondary !px-3 !py-2" aria-label="LinkedIn">
                  <Linkedin size={14} />
                </a>
                <a href={`mailto:${PROFILE.email}`} className="btn-secondary !px-3 !py-2" aria-label="Email">
                  <Mail size={14} />
                </a>
              </div>
            </div>
          </div>

          {/* Verified Highlights */}
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-xl bg-surface border border-border">
              <span className="font-mono text-[10px] uppercase tracking-wider text-primary font-bold flex items-center gap-1.5 mb-1">
                <Award size={12} /> Hackathon
              </span>
              <p className="font-tight font-bold text-lg text-foreground">3rd Place Overall</p>
              <p className="text-xs text-muted-foreground">SU Hackathon 2026 (50+ Teams) — SkillSense AI</p>
            </div>
            <div className="p-5 rounded-xl bg-surface border border-border">
              <span className="font-mono text-[10px] uppercase tracking-wider text-primary font-bold mb-1 block">
                Problem Solving
              </span>
              <p className="font-tight font-bold text-lg text-foreground">250+ LeetCode Solved</p>
              <p className="text-xs text-muted-foreground">C++ · Arrays, Trees, Graphs, Dynamic Programming</p>
            </div>
            <div className="p-5 rounded-xl bg-surface border border-border">
              <span className="font-mono text-[10px] uppercase tracking-wider text-primary font-bold mb-1 block">
                Location &amp; Contact
              </span>
              <p className="font-tight font-bold text-lg text-foreground">Ahmedabad, IN</p>
              <p className="text-xs font-mono text-muted-foreground">{PROFILE.email}</p>
            </div>
          </div>

          {/* Best Projects */}
          <div className="space-y-4">
            <h2 className="text-2xl font-tight font-bold text-foreground">
              Key Shipped Projects
            </h2>
            <div className="divide-y divide-border border border-border rounded-xl overflow-hidden bg-surface">
              {topProjects.map((p) => (
                <div key={p.slug} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-tight font-bold text-base text-foreground">{p.name}</h3>
                      <span className="font-mono text-[10px] text-primary px-2 py-0.5 rounded-full bg-primary/10 border border-primary/30">
                        {p.category}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-muted-foreground">{p.tagline}</p>
                    <p className="font-mono text-[11px] text-muted-foreground/80">
                      {p.tech.join(" · ")}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn-primary !py-1.5 !px-3 !text-[11px]">
                        <ExternalLink size={12} /> Live
                      </a>
                    )}
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn-secondary !py-1.5 !px-3 !text-[11px]">
                        <Github size={12} /> Code
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div className="space-y-3">
            <h2 className="text-2xl font-tight font-bold text-foreground">
              Verified Technical Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {VERIFIED_TECH_STACK.map((t) => (
                <span key={t.name} className="skill-badge">
                  {t.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </PageTransition>
  );
};

export default RecruiterPage;
