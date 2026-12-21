"use client";

import { useState } from "react";
import { Database, Shield, Boxes } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import PageTransition from "@/components/PageTransition";
import PagePager from "@/components/PagePager";
import SectionWrapper from "@/components/SectionWrapper";
import { playClickSound } from "@/lib/audio";

interface OptionSpec {
  id: string;
  label: string;
  summary: string;
  metrics: { label: string; value: string }[];
  bestFor: string;
  tradeoff: string;
}

interface SimulatorTopic {
  id: string;
  title: string;
  question: string;
  icon: typeof Database;
  options: OptionSpec[];
}

const TOPICS: SimulatorTopic[] = [
  {
    id: "database",
    title: "Database Selection",
    question: "What database would you choose for this application?",
    icon: Database,
    options: [
      {
        id: "mongodb",
        label: "MongoDB",
        summary: "Document-oriented NoSQL store ideal for evolving, nested JSON payloads.",
        metrics: [
          { label: "Data Relationships", value: "Embedded documents & references" },
          { label: "Schema", value: "Flexible (app-level validation)" },
          { label: "Query Patterns", value: "Document lookup & aggregation pipelines" },
          { label: "Scaling", value: "Horizontal sharding native" },
        ],
        bestFor: "Ryyvora AI Skill Passports, PriceIQ telemetry, and Kanso Market catalogs.",
        tradeoff: "Multi-document joins are less ergonomic than SQL foreign keys.",
      },
      {
        id: "postgresql",
        label: "PostgreSQL",
        summary: "Advanced relational database with strict ACID guarantees and rich SQL + JSONB.",
        metrics: [
          { label: "Data Relationships", value: "Strict foreign keys & joins" },
          { label: "Schema", value: "Enforced relational schema" },
          { label: "Query Patterns", value: "Complex relational queries & transactions" },
          { label: "Scaling", value: "Vertical + read replicas" },
        ],
        bestFor: "E-commerce carts, inventory ledgers, and structured Supabase persistence (AgentTrio).",
        tradeoff: "Schema migrations require deliberate planning as data models evolve.",
      },
      {
        id: "mysql",
        label: "MySQL",
        summary: "Battle-tested relational database optimized for straightforward read-heavy web apps.",
        metrics: [
          { label: "Data Relationships", value: "Foreign keys & normalized tables" },
          { label: "Schema", value: "Structured relational tables" },
          { label: "Query Patterns", value: "Fast indexed CRUD & joins" },
          { label: "Scaling", value: "Replication & clustering" },
        ],
        bestFor: "Traditional CRUD web applications with predictable relational schemas.",
        tradeoff: "Fewer advanced analytical/JSONB features out of the box compared to PostgreSQL.",
      },
    ],
  },
  {
    id: "auth",
    title: "Authentication Design",
    question: "Session-based vs JWT-based authentication?",
    icon: Shield,
    options: [
      {
        id: "session",
        label: "Session-Based Auth",
        summary: "Server stores session state (e.g. Redis) and issues an HTTP-only session cookie.",
        metrics: [
          { label: "Revocation", value: "Instant (delete session on server)" },
          { label: "Storage", value: "Server/Redis memory + HttpOnly cookie" },
          { label: "Security", value: "Minimal client token exposure; needs CSRF protection" },
          { label: "Lookup Cost", value: "Session store lookup per request" },
        ],
        bestFor: "Server-rendered apps or dashboards requiring immediate session invalidation.",
        tradeoff: "Requires shared session store (like Redis) across multiple backend instances.",
      },
      {
        id: "jwt",
        label: "JWT-Based Auth",
        summary: "Stateless signed token carrying claims verified cryptographically by the API.",
        metrics: [
          { label: "Revocation", value: "Harder before expiry (needs short TTL / blocklist)" },
          { label: "Storage", value: "HttpOnly cookie or Authorization header" },
          { label: "Security", value: "Must protect signing secret & keep payload non-sensitive" },
          { label: "Lookup Cost", value: "Zero DB lookup for signature verification" },
        ],
        bestFor: "Stateless Express APIs (PriceIQ, Ryyvora AI) and decoupled SPAs.",
        tradeoff: "Cannot easily revoke a leaked token before expiration without a Redis denylist.",
      },
    ],
  },
  {
    id: "architecture",
    title: "Application Architecture",
    question: "How should the backend services be structured?",
    icon: Boxes,
    options: [
      {
        id: "monolith",
        label: "Monolithic",
        summary: "Single deployable codebase handling routing, business logic, and persistence.",
        metrics: [
          { label: "Deployment", value: "Single artifact, fast iteration" },
          { label: "Network Latency", value: "In-process function calls" },
          { label: "Complexity", value: "Low operational overhead" },
          { label: "Best Stage", value: "MVPs, hackathons, small teams" },
        ],
        bestFor: "36-hour hackathon builds and early-stage full-stack apps.",
        tradeoff: "Tightly coupled modules can slow down as the team and codebase grow.",
      },
      {
        id: "modular",
        label: "Modular Monolith",
        summary: "Single deployment with strict internal domain boundaries and decoupled workers.",
        metrics: [
          { label: "Deployment", value: "Single unit + optional async worker" },
          { label: "Boundaries", value: "Clear module interfaces" },
          { label: "Complexity", value: "Balanced — clean without distributed chaos" },
          { label: "Best Stage", value: "Growing products (like Ryyvora AI + ioredis)" },
        ],
        bestFor: "Most production apps needing clean separation without microservice overhead.",
        tradeoff: "Requires discipline to keep module boundaries clean.",
      },
      {
        id: "microservices",
        label: "Microservices",
        summary: "Independently deployed services communicating over HTTP, gRPC, or message brokers.",
        metrics: [
          { label: "Deployment", value: "Independent per service" },
          { label: "Network Latency", value: "RPC / network hops & partial failures" },
          { label: "Complexity", value: "High (observability, CI/CD, distributed data)" },
          { label: "Best Stage", value: "Large multi-team organizations" },
        ],
        bestFor: "High-scale orgs needing independent team velocity and service scaling.",
        tradeoff: "Over-engineering for student/small-team apps; introduces distributed system failure modes.",
      },
    ],
  },
];

const DecisionEnginePage = () => {
  const [topicId, setTopicId] = useState<string>("database");
  const [optionId, setOptionId] = useState<string>("mongodb");

  const topic = TOPICS.find((t) => t.id === topicId) || TOPICS[0];
  const option = topic.options.find((o) => o.id === optionId) || topic.options[0];

  const handleSelectTopic = (id: string) => {
    playClickSound(950, 0.03);
    const nextTopic = TOPICS.find((t) => t.id === id) || TOPICS[0];
    setTopicId(id);
    setOptionId(nextTopic.options[0].id);
  };

  return (
    <PageTransition>
      <SectionWrapper
        id="decisions"
        title="Engineering Decision Engine"
        subtitle="Explore real architectural trade-offs across databases, authentication, and system topology"
      >
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Topic Tabs */}
          <div className="flex flex-wrap gap-2.5">
            {TOPICS.map((t) => {
              const Icon = t.icon;
              const isSelected = t.id === topicId;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handleSelectTopic(t.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-mono text-xs uppercase tracking-wider border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-foreground text-background border-foreground font-bold shadow-hard-sm"
                      : "bg-surface border-border text-muted-foreground hover:text-foreground hover:border-foreground"
                  }`}
                >
                  <Icon size={14} />
                  <span>{t.title}</span>
                </button>
              );
            })}
          </div>

          {/* Question & Option Selector */}
          <div className="editorial-card p-6 sm:p-8 space-y-6">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary font-bold block mb-1">
                SIMULATOR QUESTION
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif italic text-foreground">
                {topic.question}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {topic.options.map((opt) => {
                const active = opt.id === option.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      playClickSound(1050, 0.03);
                      setOptionId(opt.id);
                    }}
                    className={`px-4 py-2 rounded-lg font-mono text-xs border transition-all cursor-pointer ${
                      active
                        ? "bg-primary text-primary-foreground border-primary font-bold shadow-hard-sm"
                        : "bg-surface-elevated border-border text-foreground hover:border-foreground"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={option.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-5 pt-4 border-t border-border"
              >
                <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                  {option.summary}
                </p>

                <div className="grid sm:grid-cols-2 gap-3.5">
                  {option.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="p-4 rounded-xl bg-surface-elevated border border-border"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-wider text-primary block mb-1">
                        {m.label}
                      </span>
                      <span className="text-xs sm:text-sm text-foreground font-medium">
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="grid sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-primary/10 border border-primary/30">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-primary font-bold block mb-1">
                      When I Choose This
                    </span>
                    <p className="text-xs sm:text-sm text-foreground/90">{option.bestFor}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-surface-elevated border border-border">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground font-bold block mb-1">
                      Key Trade-Off
                    </span>
                    <p className="text-xs sm:text-sm text-muted-foreground">{option.tradeoff}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </SectionWrapper>
      <PagePager currentPath="/decisions" />
    </PageTransition>
  );
};

export default DecisionEnginePage;
