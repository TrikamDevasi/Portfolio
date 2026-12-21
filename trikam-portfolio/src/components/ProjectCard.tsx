"use client";

import Image from "next/image";
import { Github, ExternalLink, Trophy, CheckCircle, ArrowUpRight, Layers } from "lucide-react";
import type { VerifiedProject } from "@/data/portfolioData";

interface ProjectCardProps {
  project: VerifiedProject;
  onOpenDetails?: () => void;
}

const ProjectCard = ({ project, onOpenDetails }: ProjectCardProps) => {
  const isFeatured = project.tier === 1;
  const primaryShot = project.screenshots[0];

  return (
    <article
      className={`relative editorial-card flex flex-col group h-full overflow-hidden p-5 sm:p-6 ${
        isFeatured ? "lg:grid lg:grid-cols-12 lg:gap-7 md:p-7" : ""
      }`}
    >
      {/* Content Column */}
      <div className={`flex flex-col flex-1 ${isFeatured ? "lg:col-span-7" : ""}`}>
        {/* Title & Status */}
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h3 className="text-xl font-bold text-foreground tracking-tight">
                {project.name}
              </h3>
              {project.badgeText && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-surface-elevated border border-border text-[10px] font-mono font-semibold text-primary uppercase tracking-wider">
                  <Trophy size={10} />
                  {project.badgeText}
                </span>
              )}
            </div>
            <p className="text-xs text-muted-foreground font-mono">{project.tagline}</p>
            {project.hackathonName && (
              <p className="text-[11px] font-mono text-primary mt-1 uppercase tracking-wider">
                {project.hackathonName}
              </p>
            )}
          </div>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.name} source code on GitHub`}
            className="p-2 rounded-lg border border-border bg-surface-elevated text-muted-foreground hover:text-foreground hover:border-foreground transition-colors shrink-0"
            title="GitHub Repository"
          >
            <Github size={15} />
          </a>
        </div>

        {/* Status Indicator */}
        <div className="mb-3">
          <span
            className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded border text-[10px] font-mono font-medium uppercase tracking-wider ${
              project.liveUrl
                ? "bg-primary/10 border-primary/30 text-primary"
                : "bg-surface-elevated border-border text-muted-foreground"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                project.liveUrl ? "bg-primary" : "bg-muted-foreground"
              }`}
              aria-hidden="true"
            />
            {project.status}
          </span>
        </div>

        {/* Problem & Solution */}
        <p className="text-xs text-foreground/90 leading-relaxed mb-2.5 pl-3 border-l-2 border-primary">
          <span className="font-mono text-[10px] uppercase tracking-wider text-primary font-bold mr-1.5">
            Problem:
          </span>
          {project.problem}
        </p>

        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Tier 2 inline visual preview (when screenshot exists on non-featured card) */}
        {!isFeatured && primaryShot && (
          <div className="relative w-full aspect-[16/10] mb-4 rounded-lg overflow-hidden border border-border bg-surface-elevated">
            <Image
              src={primaryShot.src}
              alt={primaryShot.alt}
              fill
              sizes="(max-width: 768px) 100vw, 420px"
              className="object-cover object-top"
            />
          </div>
        )}

        {/* Key Highlights */}
        {project.features.length > 0 && (
          <div className="mb-5 space-y-1.5 bg-surface-elevated p-3.5 rounded-lg border border-border">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-muted-foreground block mb-2">
              Implemented Capabilities
            </span>
            {(isFeatured ? project.features : project.features.slice(0, 3)).map((feat, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-muted-foreground leading-snug">
                <CheckCircle size={12} className="text-primary mt-0.5 shrink-0" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="mt-auto pt-2 mb-4 flex flex-wrap items-center gap-2">
          {onOpenDetails && (
            <button
              type="button"
              onClick={onOpenDetails}
              className="flex-1 min-w-[130px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-foreground text-background hover:shadow-hard-sm hover:-translate-x-0.5 hover:-translate-y-0.5 text-xs font-mono font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer"
            >
              <span>View Project</span>
              <ArrowUpRight size={14} />
            </button>
          )}
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[120px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-border bg-surface-elevated text-foreground hover:border-foreground text-xs font-mono font-semibold uppercase tracking-wider transition-all duration-200"
            >
              <ExternalLink size={14} />
              <span>Live Demo</span>
            </a>
          ) : (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[120px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-border bg-surface-elevated text-foreground hover:border-foreground text-xs font-mono font-semibold uppercase tracking-wider transition-all duration-200"
            >
              <Github size={14} />
              <span>Source Code</span>
            </a>
          )}
        </div>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border/50">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-surface-hover text-muted-foreground border border-border"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Tier 1 Visual + Architecture Column */}
      {isFeatured && (
        <div className="lg:col-span-5 flex flex-col justify-between gap-4 mt-6 lg:mt-0">
          {primaryShot ? (
            <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-border bg-surface-elevated shadow-sm">
              <Image
                src={primaryShot.src}
                alt={primaryShot.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 460px"
                className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
          ) : (
            <div className="arch-diagram flex flex-col gap-1 items-center">
              <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-muted-foreground mb-2 w-full text-center border-b border-border pb-2 flex items-center justify-center gap-1.5">
                <Layers size={12} className="text-primary" />
                System Architecture
              </div>
              {project.architecture.map((node, i) =>
                node.startsWith("↓") ? (
                  <div key={`conn-${i}`} className="arch-connector my-0.5" />
                ) : (
                  <div key={`node-${i}`} className="arch-node w-full max-w-[240px]">
                    {node}
                  </div>
                )
              )}
            </div>
          )}

          {/* Compact System Flow Legend under Screenshot */}
          <div className="p-3.5 rounded-xl bg-surface-elevated border border-border space-y-2">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-muted-foreground border-b border-border pb-1.5">
              <span>Architecture Flow</span>
              <Layers size={11} className="text-primary" />
            </div>
            <p className="text-[11px] font-mono text-foreground leading-relaxed">
              {project.architecture.filter((n) => !n.startsWith("↓")).join(" → ")}
            </p>
            {project.deploymentNote && (
              <p className="text-[11px] text-muted-foreground leading-relaxed pt-1 border-t border-border/50">
                {project.deploymentNote}
              </p>
            )}
          </div>
        </div>
      )}
    </article>
  );
};

export default ProjectCard;
