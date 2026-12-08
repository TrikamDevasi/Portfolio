import { useState, useMemo } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Search, X, Sparkles, Filter } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import ProjectCard, { type Project } from "./ProjectCard";
import ProjectChamberModal from "./ProjectChamberModal";
import { playClickSound } from "@/lib/audio";

const projects: Project[] = [
  /* ─── TIER 1: Deep Technical Projects ─── */
  {
    name: "SkillSense AI",
    tagline: "AI-Assisted Skill Assessment & Career Intelligence Platform",
    category: "full-stack",
    tier: 1,
    architectureDetails: [
      "Next.js Interactive Client",
      "↓ RESTful Endpoints",
      "Node.js & Express API Gateway",
      "↓ Redis Message Broker",
      "LLM Evaluation Worker Pipeline",
      "↓ MongoDB Atlas Storage",
      "Structured Report Synthesis",
    ],
    deploymentNote: "Node.js backend with async Redis queuing to prevent request timeouts during multi-stage LLM evaluation.",
    description: "Full-stack career assessment platform that conducts automated technical diagnostic tests and synthesizes multi-dimensional skill evaluations via LLM pipelines.",
    keyFeatures: [
      "Asynchronous background task processing via Redis queue architecture",
      "Dynamic prompt engineering with structured JSON schema outputs",
      "JWT-based secure session management and profile progress tracking",
      "Awarded 3rd Place at SU Hackathon 2026 (50+ teams)",
    ],
    tech: ["Next.js", "Node.js", "Express", "MongoDB", "Redis", "OpenAI API", "TypeScript"],
    status: "Active Development · Hackathon Winner",
    live: "https://skillsense-ai-seven.vercel.app/",
    github: "https://github.com/TrikamDevasi/SkillSense_AI",
  },
  {
    name: "Game Hub",
    tagline: "Real-Time Multiplayer Gaming Portal & WebSocket Room Engine",
    category: "games",
    tier: 1,
    architectureDetails: [
      "React Client (Browser Canvas)",
      "↓ Socket.io Event Stream",
      "Node.js Socket Gateway",
      "↓ Room-Based Namespacing",
      "Server State Machine",
      "↓ Low-Latency Broadcast",
      "Connected Players (Synchronized)",
    ],
    deploymentNote: "Socket.io room architecture maintaining consistent game state across concurrent multiplayer sessions.",
    description: "Real-time multiplayer browser gaming platform supporting simultaneous player rooms with synchronized state management and sub-50ms event latency.",
    keyFeatures: [
      "Room-based matchmaking and instant lobby creation",
      "Server-authoritative state machine preventing client-side desync",
      "Responsive interactive game board with real-time turn notifications",
      "Deployed and playable online via GitHub Pages",
    ],
    tech: ["React", "Node.js", "Socket.io", "Express", "Tailwind CSS"],
    live: "https://trikamdevasi.github.io/game-portal",
    github: "https://github.com/TrikamDevasi/game-portal",
  },

  /* ─── TIER 2: Full-Stack & Frontend Applications ─── */
  {
    name: "Cinephiles Watch",
    tagline: "Movie Discovery & Cinematic Exploration Web App",
    category: "frontend",
    tier: 2,
    description: "Feature-packed movie exploration platform integrating TMDB API to deliver fast movie discovery, category browsing, and trailer details.",
    keyFeatures: [
      "Debounced real-time search with instant query results",
      "Dynamic genre and rating filtering across thousands of titles",
      "Fully responsive mobile-friendly UI crafted from custom Figma designs",
      "Live deployment hosted on Render",
    ],
    tech: ["React", "Tailwind CSS", "TMDB API", "React Router", "Figma"],
    live: "https://cinephiles-watch-react-js.onrender.com/",
    github: "https://github.com/TrikamDevasi/cinephiles-watch-react.js-.git",
    figma: "https://www.figma.com/proto/ZRRy0ASHhexMkGPwNhUDQK/Untitled?page-id=0%3A1&team_id=1583156995664834349&node-id=1003-43&t=m9PW1ljhrDRXTmxL-1",
  },
  {
    name: "Expense Manager",
    tagline: "Full-Stack Financial Dashboard & Budget Tracking Application",
    category: "full-stack",
    tier: 2,
    description: "Secure budget management system with category-wise expenditure analytics, MongoDB persistence, and responsive transaction logging.",
    keyFeatures: [
      "JWT authentication with protected RESTful API routes",
      "MongoDB aggregation pipeline for category summaries and historical analysis",
      "Interactive data visualizations for spending breakdown",
      "Live production deployment on Netlify",
    ],
    tech: ["Node.js", "Express", "MongoDB", "JWT", "JavaScript", "CSS3"],
    live: "https://expense-management-odoo.netlify.app/",
    github: "https://github.com/Trikamcg/expense_management/tree/main/project",
  },
  {
    name: "Tic Tech Toe (E-Commerce)",
    tagline: "Full-Stack Tech Storefront with PostgreSQL & Docker",
    category: "full-stack",
    tier: 2,
    description: "Comprehensive e-commerce application featuring product catalog indexing, cart operations, user authentication, and containerized Docker setup.",
    keyFeatures: [
      "Relational PostgreSQL database schema design for products and orders",
      "Google OAuth 2.0 social sign-in integration",
      "Docker Compose containerization for isolated development and deployment",
      "Modular REST backend architecture with Express",
    ],
    tech: ["React", "PostgreSQL", "Express", "Docker", "Node.js"],
    github: "https://github.com/TrikamDevasi/tic_tech_toe-ecommerce-website-.git",
  },

  /* ─── TIER 3: UI Recreations & Practice ─── */
  {
    name: "Netflix Web Interface",
    tagline: "UI Recreation with Dynamic Previews & TMDB Data",
    category: "other",
    tier: 3,
    description: "Frontend recreation of the Netflix streaming interface focusing on cinematic layouts, trailer modals, and TMDB media feeds.",
    keyFeatures: [
      "Dynamic banner backdrop and row-based movie carousels",
      "Trailer preview integration and responsive video modals",
      "State persistence with Firebase and React Hooks",
    ],
    tech: ["React", "Firebase", "TMDB API", "Tailwind CSS"],
    github: "https://github.com/TrikamDevasi/netflix-clone",
    live: "https://trikam-netflix-clone.netlify.app/",
  },
  {
    name: "Amazon Storefront UI",
    tagline: "E-Commerce Shopping Cart & Checkout Interface",
    category: "other",
    tier: 3,
    description: "Frontend store implementation simulating the Amazon shopping flow, user authentication state, and cart subtotal calculation.",
    keyFeatures: [
      "Cart state management using React Context API",
      "Firebase authentication and user profile session handling",
      "Responsive product grid with pricing calculations",
    ],
    tech: ["React", "Firebase", "Context API", "CSS Grid"],
    github: "https://github.com/TrikamDevasi/amazon-clone",
    live: "https://trikam-amazon-clone.netlify.app/",
  },
];

const categories = [
  { id: "all", label: "All Projects" },
  { id: "full-stack", label: "Full-Stack" },
  { id: "games", label: "Real-Time" },
  { id: "frontend", label: "Frontend" },
  { id: "other", label: "UI Recreations" },
] as const;

type CategoryId = typeof categories[number]["id"];

const POPULAR_TECHS = ["React", "Next.js", "Node.js", "Redis", "Socket.io", "MongoDB", "PostgreSQL", "Docker"];

const ProjectsSection = () => {
  const [activeFilter, setActiveFilter] = useState<CategoryId>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [chamberIndex, setChamberIndex] = useState<number | null>(null);

  const openChamberFor = (name: string) => {
    const idx = projects.findIndex((p) => p.name === name);
    if (idx !== -1) {
      playClickSound(1050, 0.04);
      setChamberIndex(idx);
    }
  };

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      // Category check
      const matchesCategory = activeFilter === "all" || p.category === activeFilter;
      if (!matchesCategory) return false;

      // Tech pill filter
      if (selectedTech && !p.tech.includes(selectedTech)) {
        return false;
      }

      // Search query filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesName = p.name.toLowerCase().includes(query);
        const matchesTagline = p.tagline?.toLowerCase().includes(query);
        const matchesDesc = p.description.toLowerCase().includes(query);
        const matchesTech = p.tech.some((t) => t.toLowerCase().includes(query));
        return matchesName || matchesTagline || matchesDesc || matchesTech;
      }

      return true;
    });
  }, [activeFilter, selectedTech, searchQuery]);

  const handleCategoryClick = (id: CategoryId) => {
    playClickSound(900, 0.03);
    setActiveFilter(id);
  };

  const handleTechClick = (tech: string) => {
    playClickSound(1050, 0.03);
    setSelectedTech((prev) => (prev === tech ? null : tech));
  };

  const handleClearFilters = () => {
    playClickSound(800, 0.03);
    setActiveFilter("all");
    setSearchQuery("");
    setSelectedTech(null);
  };

  const isFiltering = activeFilter !== "all" || searchQuery.trim() !== "" || selectedTech !== null;

  return (
    <SectionWrapper
      id="projects"
      title="Selected Work"
      subtitle="Engineering full-stack architectures, real-time multiplayer engines, and AI diagnostic pipelines"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* ── STICKY EDITORIAL LEFT RAIL (Desktop Sticky) ── */}
        <aside className="lg:col-span-4 lg:sticky lg:top-28 flex flex-col items-start gap-6">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-primary font-bold block mb-1">
              Architecture &amp; Code
            </span>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Every project is constructed with strict separation of concerns, resilient data schemas,
              and low-latency event channels.
            </p>
          </div>

          {/* Interactive Search Bar */}
          <div className="w-full relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects by tech, name..."
              className="w-full pl-9 pr-8 py-2 rounded-lg bg-surface border border-border text-xs placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-mono"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-0.5"
                aria-label="Clear search"
              >
                <X size={13} />
              </button>
            )}
          </div>

          {/* Interactive Category Filter Pills */}
          <div className="flex flex-wrap lg:flex-col gap-2 w-full">
            {categories.map((cat) => {
              const count =
                cat.id === "all"
                  ? projects.length
                  : projects.filter((p) => p.category === cat.id).length;
              const isActive = activeFilter === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryClick(cat.id)}
                  aria-pressed={isActive}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-mono transition-all duration-200 active:scale-[0.98] ${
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

          {/* Quick Technology Filter Pills */}
          <div className="w-full pt-4 border-t border-border/40">
            <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground block mb-2 font-semibold">
              Filter by Technology
            </span>
            <div className="flex flex-wrap gap-1.5">
              {POPULAR_TECHS.map((tech) => {
                const isSelected = selectedTech === tech;
                return (
                  <button
                    key={tech}
                    onClick={() => handleTechClick(tech)}
                    className={`text-[10px] font-mono px-2.5 py-1 rounded-full border transition-all active:scale-95 ${
                      isSelected
                        ? "bg-foreground text-background border-foreground font-bold shadow-hard-sm"
                        : "bg-surface border-border text-muted-foreground hover:text-foreground hover:border-foreground"
                    }`}
                  >
                    {tech}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clear Filters Reset Button if active */}
          {isFiltering && (
            <button
              onClick={handleClearFilters}
              className="text-xs font-mono text-primary hover:underline flex items-center gap-1.5"
            >
              <X size={12} />
              Reset all filters
            </button>
          )}

          {/* Factual Supporting Stat */}
          <div className="hidden lg:block pt-4 border-t border-border/40 w-full text-xs font-mono text-muted-foreground/80 space-y-1">
            <p className="flex items-center gap-1.5">
              <Sparkles size={12} className="text-primary" />
              <span>Production Builds: 6 Deployed</span>
            </p>
            <p>Stack: Next.js · Node · Redis · MongoDB</p>
          </div>
        </aside>

        {/* ── RIGHT RAIL: SHOWCASE PROJECT STREAM ── */}
        <div className="lg:col-span-8 space-y-8">
          <LayoutGroup>
            <AnimatePresence mode="popLayout">
              {filteredProjects.length > 0 ? (
                activeFilter === "all" && !searchQuery.trim() && !selectedTech ? (
                  <div className="space-y-8 w-full">
                    {/* Featured Case Study 01 (SkillSense AI) */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-mono font-bold uppercase tracking-widest text-primary flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                          Featured Case Study
                        </span>
                        <span className="text-[10px] font-mono text-muted-foreground uppercase">
                          Tier 1 Architecture
                        </span>
                      </div>
                      <div className="grid grid-cols-1 gap-6">
                        {filteredProjects
                          .filter((p) => p.name === "SkillSense AI")
                          .map((project, i) => (
                            <ProjectCard
                              key={project.name}
                              project={project}
                              index={i}
                              onOpenChamber={() => openChamberFor(project.name)}
                            />
                          ))}
                      </div>
                    </div>

                    {/* Secondary Tier 1 & Full-Stack Stream */}
                    <div>
                      <span className="text-xs font-mono font-bold uppercase tracking-widest text-muted-foreground block mb-3">
                        Real-Time &amp; Distributed Platforms
                      </span>
                      <div className="grid grid-cols-1 gap-6">
                        {filteredProjects
                          .filter((p) => p.name === "Game Hub")
                          .map((project, i) => (
                            <ProjectCard
                              key={project.name}
                              project={project}
                              index={i + 1}
                              onOpenChamber={() => openChamberFor(project.name)}
                            />
                          ))}
                      </div>
                    </div>

                    {/* Full-Stack & Frontend Applications */}
                    <div>
                      <span className="text-xs font-mono font-bold uppercase tracking-widest text-muted-foreground block mb-3">
                        Web Applications &amp; Storefronts
                      </span>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {filteredProjects
                          .filter((p) => p.tier === 2)
                          .map((project, i) => (
                            <ProjectCard
                              key={project.name}
                              project={project}
                              index={i + 2}
                              onOpenChamber={() => openChamberFor(project.name)}
                            />
                          ))}
                      </div>
                    </div>

                    {/* UI Recreations */}
                    <div>
                      <span className="text-xs font-mono font-bold uppercase tracking-widest text-muted-foreground block mb-3">
                        Interface Explorations
                      </span>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {filteredProjects
                          .filter((p) => p.tier === 3)
                          .map((project, i) => (
                            <ProjectCard
                              key={project.name}
                              project={project}
                              index={i + 5}
                              onOpenChamber={() => openChamberFor(project.name)}
                            />
                          ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full">
                    {filteredProjects.map((project, i) => (
                      <ProjectCard
                        key={project.name}
                        project={project}
                        index={i}
                        onOpenChamber={() => openChamberFor(project.name)}
                      />
                    ))}
                  </motion.div>
                )
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="py-16 text-center w-full bg-surface-elevated/30 rounded-xl border border-border p-6"
                >
                  <p className="text-foreground font-semibold text-sm mb-1">
                    No matching projects found
                  </p>
                  <p className="text-muted-foreground font-mono text-xs mb-4">
                    Try clearing your search term or selecting another category.
                  </p>
                  <button
                    onClick={handleClearFilters}
                    className="px-4 py-2 rounded-lg bg-surface border border-border text-xs font-mono text-primary hover:border-border-hover transition-colors inline-flex items-center gap-1.5"
                  >
                    <Filter size={12} />
                    Reset All Filters
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </LayoutGroup>
        </div>
      </div>
      <ProjectChamberModal
        projects={projects}
        activeIndex={chamberIndex}
        onClose={() => setChamberIndex(null)}
        onSelectIndex={(idx) => setChamberIndex(idx)}
      />
    </SectionWrapper>
  );
};

export default ProjectsSection;
