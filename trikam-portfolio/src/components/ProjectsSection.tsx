"use client";

import { useState, useMemo } from "react";
import { Search, X, Layers, Filter } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import ProjectCard from "./ProjectCard";
import ProjectChamberModal from "./ProjectChamberModal";
import { VERIFIED_PROJECTS } from "@/data/portfolioData";

const categories = [
  { id: "all", label: "All Projects" },
  { id: "full-stack", label: "Full-Stack" },
  { id: "ai-systems", label: "AI Systems" },
  { id: "realtime", label: "Real-Time" },
  { id: "mobile", label: "Mobile (Expo)" },
] as const;

type CategoryId = (typeof categories)[number]["id"];

const POPULAR_TECHS = ["Next.js", "React", "React Native", "TypeScript", "Node.js", "Express", "MongoDB", "Redis", "Socket.io"];

const ProjectsSection = () => {
  const [activeFilter, setActiveFilter] = useState<CategoryId>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  const openDetailsFor = (id: string) => {
    const idx = VERIFIED_PROJECTS.findIndex((p) => p.id === id);
    if (idx !== -1) setModalIndex(idx);
  };

  const filteredProjects = useMemo(() => {
    return VERIFIED_PROJECTS.filter((p) => {
      const matchesCategory = activeFilter === "all" || p.category === activeFilter;
      if (!matchesCategory) return false;

      if (selectedTech && !p.technologies.includes(selectedTech)) {
        return false;
      }

      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        return (
          p.name.toLowerCase().includes(query) ||
          p.tagline.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.technologies.some((t) => t.toLowerCase().includes(query))
        );
      }

      return true;
    });
  }, [activeFilter, selectedTech, searchQuery]);

  const handleClearFilters = () => {
    setActiveFilter("all");
    setSearchQuery("");
    setSelectedTech(null);
  };

  const isFiltering = activeFilter !== "all" || searchQuery.trim() !== "" || selectedTech !== null;

  return (
    <SectionWrapper
      id="projects"
      title="Selected Projects"
      subtitle="Verified full-stack, multi-agent AI, and WebSocket applications linked directly to live GitHub repositories"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Sticky Left Filter Rail */}
        <aside className="lg:col-span-4 lg:sticky lg:top-28 flex flex-col items-start gap-6">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-primary font-bold block mb-1">
              Engineering Showcase
            </span>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Every card below links directly to its inspected GitHub repository and documented architecture.
            </p>
          </div>

          <div className="w-full relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Filter projects"
              placeholder="Search by tech, project name..."
              className="w-full pl-9 pr-8 py-2 rounded-lg bg-surface border border-border text-xs text-foreground placeholder:text-subtle-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-mono"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-0.5"
                aria-label="Clear search"
              >
                <X size={13} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap lg:flex-col gap-2 w-full">
            {categories.map((cat) => {
              const count =
                cat.id === "all"
                  ? VERIFIED_PROJECTS.length
                  : VERIFIED_PROJECTS.filter((p) => p.category === cat.id).length;
              const isActive = activeFilter === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveFilter(cat.id)}
                  aria-pressed={isActive}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-mono transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-foreground text-background font-bold shadow-hard-sm"
                      : "bg-surface border border-border text-muted-foreground hover:text-foreground hover:border-foreground"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "bg-surface-elevated text-muted-foreground"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="w-full pt-4 border-t border-border/50">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-muted-foreground block mb-2.5">
              Filter by Technology
            </span>
            <div className="flex flex-wrap gap-1.5">
              {POPULAR_TECHS.map((tech) => {
                const isSelected = selectedTech === tech;
                return (
                  <button
                    key={tech}
                    type="button"
                    onClick={() => setSelectedTech((prev) => (prev === tech ? null : tech))}
                    className={`text-[10px] font-mono px-2.5 py-1 rounded-full border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-primary text-primary-foreground border-primary font-bold"
                        : "bg-surface border-border text-muted-foreground hover:text-foreground hover:border-foreground"
                    }`}
                  >
                    {tech}
                  </button>
                );
              })}
            </div>
          </div>

          {isFiltering && (
            <button
              type="button"
              onClick={handleClearFilters}
              className="text-xs font-mono text-primary hover:underline flex items-center gap-1 cursor-pointer"
            >
              <X size={12} />
              Clear filters ({filteredProjects.length} shown)
            </button>
          )}
        </aside>

        {/* Project Cards Column */}
        <div className="lg:col-span-8 w-full">
          {filteredProjects.length > 0 ? (
            !isFiltering ? (
              <div className="space-y-10">
                {/* Featured Tier 1 Showcase */}
                <div className="space-y-6">
                  <div className="flex items-center gap-2">
                    <Layers size={14} className="text-primary" />
                    <span className="text-xs font-mono font-bold uppercase tracking-widest text-primary">
                      Featured Production Builds
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-6">
                    {filteredProjects
                      .filter((p) => p.tier === 1)
                      .map((project) => (
                        <ProjectCard
                          key={project.id}
                          project={project}
                          onOpenDetails={() => openDetailsFor(project.id)}
                        />
                      ))}
                  </div>
                </div>

                {/* Tier 2 Compact Cards */}
                <div className="space-y-4">
                  <span className="text-xs font-mono font-bold uppercase tracking-widest text-muted-foreground block">
                    Storefronts, Real-Time Servers &amp; Companion Apps
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {filteredProjects
                      .filter((p) => p.tier === 2)
                      .map((project) => (
                        <ProjectCard
                          key={project.id}
                          project={project}
                          onOpenDetails={() => openDetailsFor(project.id)}
                        />
                      ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6">
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onOpenDetails={() => openDetailsFor(project.id)}
                  />
                ))}
              </div>
            )
          ) : (
            <div className="py-16 text-center w-full bg-surface-elevated/40 rounded-xl border border-border p-6">
              <p className="text-foreground font-semibold text-sm mb-1">
                No matching projects found
              </p>
              <p className="text-muted-foreground font-mono text-xs mb-4">
                Try clearing your search query or selecting another category.
              </p>
              <button
                type="button"
                onClick={handleClearFilters}
                className="px-4 py-2 rounded-lg bg-surface border border-border text-xs font-mono text-primary hover:border-foreground transition-colors inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Filter size={12} />
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </div>

      <ProjectChamberModal
        projects={VERIFIED_PROJECTS}
        activeIndex={modalIndex}
        onClose={() => setModalIndex(null)}
        onSelectIndex={(idx) => setModalIndex(idx)}
      />
    </SectionWrapper>
  );
};

export default ProjectsSection;
