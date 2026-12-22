export interface ProjectArchitectureNode {
  id: string;
  label: string;
  layer: "Client" | "Network" | "Gateway" | "Middleware" | "Worker / Logic" | "Database" | "Response";
  role: string;
  whyItExists: string;
  communicatesWith: string;
  tech: string[];
  implementation: string;
}

export interface RequestJourneyStage {
  step: number;
  title: string;
  actor: string;
  payload: string;
  detail: string;
}

export interface EngineeringDecision {
  question: string;
  choice: string;
  rationale: string;
  alternatives: string;
  limitationOrNext: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface VerifiedProject {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  technologies: string[];
  category: "full-stack" | "ai-systems" | "realtime" | "mobile";
  githubUrl: string;
  liveUrl?: string;
  screenshots: ProjectScreenshot[];
  architecture: string[];
  status: string;
  featured: boolean;
  tier: 1 | 2;
  badgeText?: string;
  hackathonName?: string;
  deploymentNote?: string;
  challenges?: string;
  whatILearned?: string;
  xrayNodes: ProjectArchitectureNode[];
  requestJourney: RequestJourneyStage[];
  engineeringDecisions: EngineeringDecision[];
}

export const PROFILE = {
  brand: "TRIKAM.DEV",
  name: "Trikam Devasi",
  role: "Full-Stack Developer & B.Tech CSE Student",
  tagline: "Designing full-stack systems cleanly from database schema to user interface.",
  statement: "I build practical web applications, real-time multiplayer servers, and AI-assisted developer tools.",
  supporting: "Computer Science Engineering undergraduate focused on clean TypeScript architecture, REST/WebSocket backends, and verifiable code.",
  location: "Ahmedabad, Gujarat, India",
  timezone: "IST (UTC+5:30)",
  education: {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Swaminarayan University, Kalol",
    period: "2025 — 2029",
    status: "Undergraduate Student",
  },
  email: "trikam.devasi.cg@gmail.com",
  availability: "Open to Software Engineering Internships · 2026",
  socials: {
    github: "https://github.com/TrikamDevasi",
    linkedin: "https://www.linkedin.com/in/trikam-devasi/",
    leetcode: "https://leetcode.com/u/TrikamDevasi/",
    x: "https://x.com/TrikamDevasi16",
    youtube: "https://youtube.com/@trikamdevasi16?si=erOHjEcrcvh1mS6Z",
  },
} as const;

export const VERIFIED_PROJECTS: VerifiedProject[] = [
  {
    id: "priceiq",
    slug: "priceiq",
    name: "PriceIQ",
    tagline: "Real-Time Dynamic Pricing & Session-Aware Personalization Engine",
    description:
      "Full-stack commerce telemetry platform built for Tic-Tech-Toe Hackathon (PS3), combining session event ingestion, rule-bounded dynamic pricing, and PyTorch ML recommendations.",
    problem:
      "Static e-commerce pricing ignores real-time inventory scarcity, velocity spikes, and session engagement signals.",
    solution:
      "Split high-frequency storefront event tracking, Express/Redis/MongoDB pricing rules, and a FastAPI + PyTorch recommendation microservice.",
    features: [
      "Deterministic MRP floor/ceiling pricing guardrails driven by stock velocity",
      "Express REST gateway paired with ioredis telemetry caching and MongoDB persistence",
      "Dedicated FastAPI + PyTorch Python microservice for demand scoring",
      "Google OAuth 2.0 + JWT session handling via Passport",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Redis",
      "FastAPI",
      "PyTorch",
      "Groq SDK",
    ],
    category: "full-stack",
    githubUrl: "https://github.com/TrikamDevasi/tic_tech_toe-ecommerce-website-",
    liveUrl: "https://tic-tech-toe-ecommerce-website.vercel.app/",
    screenshots: [
      {
        src: "/projects/priceiq.jpg",
        alt: "PriceIQ live dashboard showing real-time dynamic pricing trajectory and telemetry",
        width: 1280,
        height: 800,
      },
    ],
    architecture: [
      "React + TypeScript Client",
      "↓ Telemetry & Catalog API",
      "Express + Passport Backend",
      "↓ ioredis Cache / Mongoose",
      "FastAPI + PyTorch ML Service",
    ],
    status: "Live on Vercel",
    featured: true,
    tier: 1,
    hackathonName: "Tic-Tech-Toe Hackathon · PS3",
    badgeText: "Live Production",
    deploymentNote:
      "React + TypeScript frontend (`frontend/`), Node/Express/Redis/MongoDB backend (`backend/`), and FastAPI ML scoring service (`ml-service/`).",
    challenges:
      "Coordinating real-time telemetry updates between the Express API, ioredis cache, and the separate FastAPI PyTorch scoring service without introducing race conditions.",
    whatILearned:
      "How to isolate ML inference latency behind an explicit service boundary while keeping deterministic pricing guardrails synchronously enforced on the Node API.",
    xrayNodes: [
      {
        id: "client",
        label: "React + TypeScript Client",
        layer: "Client",
        role: "Renders interactive storefront telemetry, pricing rules inspector, and real-time trajectory charts.",
        whyItExists: "Visualizes how inventory depletion and session interactions translate into bounded prices.",
        communicatesWith: "Calls Express API routes and renders live telemetry states.",
        tech: ["React", "TypeScript", "Tailwind CSS", "TanStack Query"],
        implementation: "Workspace directory `frontend/` built with React 18, Vite, and Recharts.",
      },
      {
        id: "gateway",
        label: "Express + Passport Backend",
        layer: "Gateway",
        role: "Ingests catalog/session events, enforces Google OAuth + JWT auth, and coordinates pricing calculations.",
        whyItExists: "Keeps pricing guardrails and auth enforcement strictly on the server.",
        communicatesWith: "Reads/writes MongoDB via Mongoose, caches hot items in ioredis, and calls `ml-service/`.",
        tech: ["Node.js", "Express", "Mongoose", "ioredis", "Passport"],
        implementation: "Implemented in `backend/` with Groq SDK and JWT middleware.",
      },
      {
        id: "ml",
        label: "FastAPI + PyTorch ML Service",
        layer: "Worker / Logic",
        role: "Computes personalized product affinity and demand elasticity scores.",
        whyItExists: "Separates Python inference dependencies from the Node.js API lifecycle.",
        communicatesWith: "Exposes scoring endpoints consumed by the Express backend.",
        tech: ["FastAPI", "PyTorch", "Python"],
        implementation: "Maintained in `ml-service/` inside the monorepo.",
      },
    ],
    requestJourney: [
      {
        step: 1,
        title: "Session Event Recorded",
        actor: "React Client",
        payload: "GET /api/price?id=trailpack-28l",
        detail: "Client records product view velocity and queries the recommended bounded price.",
      },
      {
        step: 2,
        title: "Cache & Inventory Guardrail",
        actor: "Express + ioredis",
        payload: "Stock: 2 units · Bounded within [Floor, MRP]",
        detail: "Backend checks stock scarcity and clamps price adjustments within configured MRP bounds.",
      },
      {
        step: 3,
        title: "Decision Logged & Rendered",
        actor: "MongoDB → UI",
        payload: "200 OK · Audit rule logged",
        detail: "Frontend renders updated price alongside the triggered rule explanation.",
      },
    ],
    engineeringDecisions: [
      {
        question: "Why keep ML inference in FastAPI separately from Express?",
        choice: "Separate Python FastAPI microservice",
        rationale: "PyTorch model execution runs natively in Python without blocking the Express event loop.",
        alternatives: "Executing JavaScript heuristics solely inside Node.js.",
        limitationOrNext: "Requires running both Node and Python services when full ML inference is enabled.",
      },
    ],
  },
  {
    id: "ryyvora-ai",
    slug: "ryyvora-ai",
    name: "Ryyvora AI",
    tagline: "Workforce Outcome Intelligence Platform (SIH 2026)",
    description:
      "Full-stack Next.js and Express platform built with Team Quantum Coders for Smart India Hackathon 2026 (PS SIH26135) to track vocational skilling outcomes and Skill Passports.",
    problem:
      "Vocational training institutes stop tracking students after course completion, leaving skill directorates without longitudinal employment or wage data.",
    solution:
      "Structured Next.js + Express + MongoDB + ioredis pipeline issuing verifiable Skill Passports and cohort analytics.",
    features: [
      "Full-stack monorepo with Next.js (`frontend/`) and Express 5 (`backend/`)",
      "CSV batch parsing (`csv-parse`), document extraction (`mammoth`), and Cloudinary media uploads",
      "Rate-limited Express API using `helmet`, `jsonwebtoken`, `zod`, and `ioredis`",
      "Groq SDK workflows for skill matching and cohort summaries",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Zustand",
      "Express",
      "MongoDB",
      "Redis",
      "Groq SDK",
    ],
    category: "ai-systems",
    githubUrl: "https://github.com/TrikamDevasi/RyyvoraAi",
    liveUrl: "https://ryyvora-ai.vercel.app/",
    screenshots: [
      {
        src: "/projects/ryyvora-ai.jpg",
        alt: "Ryyvora AI Workforce Outcome Intelligence homepage",
        width: 1280,
        height: 800,
      },
    ],
    architecture: [
      "Next.js App Router + Zustand",
      "↓ Secured REST API",
      "Express 5 + Helmet + JWT",
      "↓ ioredis + Groq SDK",
      "MongoDB + Cloudinary",
    ],
    status: "Live on Vercel",
    featured: true,
    tier: 1,
    hackathonName: "Smart India Hackathon 2026 · SIH26135",
    badgeText: "Live Production",
    deploymentNote:
      "Evolved with Team Quantum Coders (`TEAM_QUANTUM_CODERS-SU-`) into a full-stack Next.js + Express 5 + MongoDB + Redis system.",
    challenges:
      "Validating bulk CSV trainee ingestion cleanly and enforcing role-based separation between institute uploads and public credential verification.",
    whatILearned:
      "Combining route-level Zod schema checks with MongoDB Mongoose models, Helmet security headers, and rate limiting in an Express 5 codebase.",
    xrayNodes: [
      {
        id: "client",
        label: "Next.js + Zustand Client",
        layer: "Client",
        role: "Delivers role-based dashboards, Skill Passport verification views, and analytics.",
        whyItExists: "Supports multi-stakeholder workflows (trainees, institutes, directorates).",
        communicatesWith: "Consumes validated REST endpoints on Express 5.",
        tech: ["Next.js", "React", "TypeScript", "Zustand", "Recharts"],
        implementation: "Located in `frontend/` using React 19 and Next.js App Router.",
      },
      {
        id: "backend",
        label: "Express 5 + Security Middleware",
        layer: "Gateway",
        role: "Enforces JWT sessions, request validation (`zod`), security headers (`helmet`), and rate limiting.",
        whyItExists: "Protects multi-role training records and verification hashes.",
        communicatesWith: "Connects to MongoDB via Mongoose, ioredis, Cloudinary, and Groq SDK.",
        tech: ["Express", "Mongoose", "ioredis", "Groq SDK", "Zod"],
        implementation: "Implemented in `backend/` with CSV/DOCX ingestion routes.",
      },
    ],
    requestJourney: [
      {
        step: 1,
        title: "Verify Skill Passport",
        actor: "Next.js Client",
        payload: "GET /api/passports/verify/:hash",
        detail: "Public verifier queries credential hash and trainee outcome record.",
      },
      {
        step: 2,
        title: "Cache Lookup & DB Verification",
        actor: "Express + ioredis + MongoDB",
        payload: "Passport record + NSQF alignment",
        detail: "Backend checks Redis cache / MongoDB and returns signed metadata.",
      },
    ],
    engineeringDecisions: [
      {
        question: "Why combine Mongoose with explicit Zod validation?",
        choice: "Schema validation at HTTP boundary (`zod`) + DB layer (`mongoose`)",
        rationale: "Rejects malformed CSV/form payloads before database writes or LLM calls.",
        alternatives: "Relying solely on Mongoose errors.",
        limitationOrNext: "Requires keeping frontend and backend TypeScript DTOs aligned.",
      },
    ],
  },
  {
    id: "agenttrio",
    slug: "agenttrio",
    name: "AgentTrio",
    tagline: "Multi-Agent Event Planner with Deterministic Validation Loop",
    description:
      "TypeScript multi-agent event planning system coordinating three distinct roles—Mastermind, Workhorse, and Devil's Advocate—with deterministic schedule & budget auditing.",
    problem:
      "Single-prompt LLM event plans commonly hallucinate overlapping schedules, arithmetic budget errors, and missing contingency steps.",
    solution:
      "Chained three specialized agent passes (`@google/genai`) through deterministic TypeScript math/clash validators and a Round 2 revision loop.",
    features: [
      "Three-role agent architecture: Mastermind, Workhorse, Devil's Advocate",
      "Deterministic TypeScript clash and budget sum validators",
      "Express backend + Supabase persistence + React UI",
      "Interactive command palette & live agent workflow tracer",
    ],
    technologies: ["React", "TypeScript", "Express", "Google GenAI", "Supabase", "Tailwind CSS"],
    category: "ai-systems",
    githubUrl: "https://github.com/TrikamDevasi/AgentTrio",
    liveUrl: "https://agenttrio.vercel.app/",
    screenshots: [
      {
        src: "/projects/agenttrio.jpg",
        alt: "AgentTrio multi-agent event planner workflow overview",
        width: 1280,
        height: 800,
      },
    ],
    architecture: [
      "React + TypeScript Client",
      "↓ Express Orchestrator",
      "Mastermind → Workhorse",
      "↓ Deterministic Validator",
      "Devil's Advocate Re-Audit → Supabase",
    ],
    status: "Live on Vercel",
    featured: true,
    tier: 1,
    badgeText: "Live Production",
    deploymentNote:
      "Deployed on Vercel with Google GenAI orchestration, deterministic TS guardrails, and Supabase persistence.",
    challenges:
      "Preventing LLM schedule overlaps and miscalculated line-item budgets when events contain conflicting constraints.",
    whatILearned:
      "Structured multi-pass AI orchestration becomes significantly more reliable when paired with deterministic TypeScript assertion checks.",
    xrayNodes: [
      {
        id: "agents",
        label: "3-Agent Pipeline + Validator",
        layer: "Worker / Logic",
        role: "Generates draft schedule/budget, audits clashes, and forces bounded Round 2 fixes.",
        whyItExists: "Prevents unchecked single-shot AI arithmetic or timeline hallucinations.",
        communicatesWith: "Stores verified plans in Supabase.",
        tech: ["TypeScript", "Google GenAI", "Express", "Supabase"],
        implementation: "Deterministic validation checks run between Workhorse output and Devil's Advocate review.",
      },
    ],
    requestJourney: [
      {
        step: 1,
        title: "Generate Draft Plan",
        actor: "Mastermind + Workhorse",
        payload: "Schedule blocks + budget breakdown",
        detail: "Agents draft event timeline and itemized allocations.",
      },
      {
        step: 2,
        title: "Audit & Revise",
        actor: "Devil's Advocate + Validator",
        payload: "Zero timing clashes · Math verified",
        detail: "Deterministic validator flags errors and triggers Round 2 correction before approval.",
      },
    ],
    engineeringDecisions: [
      {
        question: "Why add deterministic validators alongside an LLM critic?",
        choice: "Deterministic TypeScript checks + bounded re-audit loop",
        rationale: "LLMs still miss arithmetic errors reliably caught by TypeScript assertions.",
        alternatives: "Trusting raw LLM JSON output.",
        limitationOrNext: "Multi-pass loops increase total generation latency vs. a single prompt.",
      },
    ],
  },
  {
    id: "kanso-market",
    slug: "kanso-market",
    name: "Kanso Market",
    tagline: "Full-Stack Next.js E-Commerce Storefront & Inventory Console",
    description:
      "Editorial Next.js App Router e-commerce platform backed by MongoDB/Mongoose, signed HS256 JWT HttpOnly cookies (`jose`), and atomic checkout stock decrements.",
    problem:
      "Basic storefront tutorials trust client-supplied cart totals and lack concurrency-safe inventory updates at checkout.",
    solution:
      "Server-authoritative checkout computing totals from MongoDB catalog prices with atomic `$gte` stock decrements and `jose` JWT sessions.",
    features: [
      "Signed HS256 JWT auth stored in `HttpOnly`, `SameSite=Lax` cookies via `jose`",
      "Full-text search, category filtering, price bounds, and multi-criteria sorting",
      "Atomic MongoDB `$gte` stock decrements and pending-order cancellation stock restore",
      "Server-persisted wishlist and localStorage guest cart hydration (`useSyncExternalStore`)",
    ],
    technologies: ["Next.js", "TypeScript", "React", "MongoDB", "Mongoose", "JWT (jose)", "Zod"],
    category: "full-stack",
    githubUrl: "https://github.com/TrikamDevasi/e-commerce-nextJs-",
    liveUrl: "https://e-commerce-theta-one-51.vercel.app/",
    screenshots: [
      {
        src: "/projects/kanso-market.jpg",
        alt: "Kanso Market editorial e-commerce homepage",
        width: 1280,
        height: 800,
      },
    ],
    architecture: [
      "Next.js App Router UI",
      "↓ Route Handlers + Zod",
      "JWT (`jose`) HttpOnly Auth",
      "↓ Authoritative Checkout",
      "MongoDB + Atomic Stock Guards",
    ],
    status: "Live on Vercel",
    featured: true,
    tier: 2,
    deploymentNote:
      "Built with Next.js App Router, TypeScript, Tailwind CSS, Mongoose, jose, bcryptjs, and Zod.",
    challenges:
      "Ensuring cart guest-to-user state sync and preventing concurrent checkout requests from overselling limited inventory.",
    whatILearned:
      "Server-computed order totals combined with atomic conditional `$gte` MongoDB updates eliminate client price tampering and negative stock bugs.",
    xrayNodes: [
      {
        id: "checkout",
        label: "Server Checkout + Atomic Stock",
        layer: "Database",
        role: "Recalculates prices from DB and executes `$gte` stock decrements atomically.",
        whyItExists: "Prevents overselling and client-side price tampering.",
        communicatesWith: "Authenticated via `jose` HttpOnly JWT cookies.",
        tech: ["Next.js", "MongoDB", "Mongoose", "Zod"],
        implementation: "Rejects order creation if any item stock falls below requested quantity.",
      },
    ],
    requestJourney: [
      {
        step: 1,
        title: "Submit Order",
        actor: "Checkout Form",
        payload: "POST /api/orders (items, shipping)",
        detail: "Client submits cart item IDs and quantities with session cookie.",
      },
      {
        step: 2,
        title: "Price Lookup & Atomic Decrement",
        actor: "Route Handler + MongoDB",
        payload: "Authoritative DB total · Stock decremented",
        detail: "Server verifies prices and commits order atomically.",
      },
    ],
    engineeringDecisions: [
      {
        question: "Why use `jose` HttpOnly cookies instead of `localStorage` JWTs?",
        choice: "Signed HS256 JWT in `HttpOnly`, `SameSite=Lax` cookies",
        rationale: "Mitigates XSS token theft and works seamlessly in Next.js Server Components.",
        alternatives: "Client `localStorage` tokens.",
        limitationOrNext: "Simulated checkout state for portfolio demonstration (no live payment gateway).",
      },
    ],
  },
  {
    id: "chess-multiplayer",
    slug: "chess-multiplayer",
    name: "Chess Online Multiplayer",
    tagline: "WebSocket Multiplayer Server with Server-Side Move Validation",
    description:
      "Real-time two-player chess application built on Node.js, Express, Socket.io, and `chess.js` with room IDs, full legal-move enforcement, and spectator mode.",
    problem:
      "Browser games that validate moves only on the client easily desync between tabs or permit illegal moves.",
    solution:
      "Centralized move validation using `chess.js` on the Node.js Socket.io server before broadcasting authoritative board state to each room.",
    features: [
      "Full chess rule enforcement via `chess.js` (castling, en passant, promotion)",
      "Socket.io room IDs with spectator mode when a match is full",
      "Check, checkmate, stalemate detection, and move history tracking",
      "Documented with `API.md`, `SECURITY.md`, and `CONTRIBUTING.md`",
    ],
    technologies: ["Node.js", "Express", "Socket.io", "chess.js", "JavaScript"],
    category: "realtime",
    githubUrl: "https://github.com/TrikamDevasi/chess-multiplayer",
    screenshots: [],
    architecture: [
      "Browser Chess UI",
      "↓ Socket.io Room Events",
      "Node.js + Express Server",
      "↓ Server-Authoritative Rules",
      "chess.js Validation & Room Broadcast",
    ],
    status: "Source Verified · Local Node Server",
    featured: false,
    tier: 2,
    deploymentNote:
      "Designed to run locally via `npm start` (`localhost:3000`); source, API docs, and room logic verified on GitHub.",
    challenges:
      "Preventing client tabs from diverging on illegal moves, en passant, or castling edge cases under network delay.",
    whatILearned:
      "Keep WebSocket clients thin—emit move intents and let the Node.js + `chess.js` server broadcast authoritative board state.",
    xrayNodes: [
      {
        id: "server",
        label: "Socket.io + chess.js Server",
        layer: "Worker / Logic",
        role: "Validates every move intent against `chess.js` rules and manages room spectators.",
        whyItExists: "Prevents illegal state mutations and keeps both boards strictly synchronized.",
        communicatesWith: "Broadcasts canonical moves to players and spectators inside each room.",
        tech: ["Node.js", "Express", "Socket.io", "chess.js"],
        implementation: "Server rejects invalid moves and detects checkmate/stalemate transitions.",
      },
    ],
    requestJourney: [
      {
        step: 1,
        title: "Emit Move Intent",
        actor: "Player Client",
        payload: "Socket event { roomId, from, to }",
        detail: "Client sends piece move intent over Socket.io.",
      },
      {
        step: 2,
        title: "Validate & Broadcast",
        actor: "Node + chess.js",
        payload: "Legal move verified → Room update",
        detail: "Server updates FEN state and emits to room participants and spectators.",
      },
    ],
    engineeringDecisions: [
      {
        question: "Why run `chess.js` on the Node.js server instead of only on the client?",
        choice: "Server-authoritative `chess.js` validation",
        rationale: "Single source of truth guarantees two browsers never disagree on legal moves or draws.",
        alternatives: "Client-side validation only.",
        limitationOrNext: "Rooms reside in server memory and reset when the Node process restarts.",
      },
    ],
  },
  {
    id: "cinephiles-watch",
    slug: "cinephiles-watch",
    name: "Cinephiles Watch",
    tagline: "Next.js Movie & TV Companion with MongoDB & Multi-AI Discovery",
    description:
      "Next.js 14 App Router media platform integrating TMDB discovery, HLS playback, MongoDB reviews, NextAuth sessions, Upstash Redis rate limiting, and AI recommendations.",
    problem:
      "Movie discovery sites fragment watch-provider availability, community reviews, and personalized recommendations across slow pages.",
    solution:
      "Unified Next.js 14 App Router application with MongoDB models, NextAuth auth, Upstash Redis ratelimiting, and multi-provider AI endpoints.",
    features: [
      "Next.js 14 App Router (`app/`, `middleware.js`, `models/`) with NextAuth sessions",
      "MongoDB + Mongoose persistence for community reviews and user watchlists",
      "Upstash Redis rate limiting protecting AI breakdown & mood-wizard routes",
      "HLS video streaming (`hls.js`) and Zustand state management",
    ],
    technologies: ["Next.js", "MongoDB", "Mongoose", "NextAuth", "Upstash Redis", "Zustand", "HLS.js"],
    category: "full-stack",
    githubUrl: "https://github.com/TrikamDevasi/cinephiles-watch-react.js-",
    screenshots: [],
    architecture: [
      "Next.js 14 App Router UI",
      "↓ middleware.js + NextAuth",
      "API Routes + Upstash Rate Limit",
      "↓ Mongoose Models",
      "MongoDB + TMDB / AI Providers",
    ],
    status: "Demo Unavailable · Source on GitHub",
    featured: false,
    tier: 2,
    deploymentNote:
      "Live free-tier deployment timed out during verification; source code (`app/`, `models/`, `package.json`) is publicly available on GitHub.",
    challenges:
      "Managing third-party TMDB latency and protecting AI route handlers on free serverless hosting tiers.",
    whatILearned:
      "Why serverless route throttling requires HTTP-backed rate limiters (Upstash Redis) rather than in-memory JS maps.",
    xrayNodes: [
      {
        id: "nextjs",
        label: "Next.js 14 + Upstash Ratelimit",
        layer: "Middleware",
        role: "Protects API routes with NextAuth session checks and Upstash sliding-window rate limits.",
        whyItExists: "Prevents quota abuse on multi-provider AI endpoints (Groq, Gemini, OpenAI).",
        communicatesWith: "Reads/writes user reviews and watchlists via Mongoose.",
        tech: ["Next.js", "NextAuth", "Upstash Redis", "Mongoose"],
        implementation: "Verified in `package.json`, `middleware.js`, and `models/`.",
      },
    ],
    requestJourney: [
      {
        step: 1,
        title: "Middleware & Auth Guard",
        actor: "NextAuth + middleware.js",
        payload: "Session check",
        detail: "Verifies authenticated user before mutating reviews or invoking AI wizards.",
      },
      {
        step: 2,
        title: "Rate-Limited Response",
        actor: "Upstash Redis + MongoDB",
        payload: "200 OK JSON",
        detail: "Returns throttled AI breakdown or stored watchlist entries.",
      },
    ],
    engineeringDecisions: [
      {
        question: "Why use Upstash Redis on Next.js API routes?",
        choice: "HTTP-based Upstash Redis rate limiting",
        rationale: "Works across stateless Next.js serverless invocations where in-memory maps fail.",
        alternatives: "In-memory JS counters.",
        limitationOrNext: "Public free-tier hosting deployment needs migration off sleeping dynos.",
      },
    ],
  },
  {
    id: "naturepulse",
    slug: "naturepulse",
    name: "NaturePulse",
    tagline: "AI-Powered Nature Relationship & Environmental Reporting Platform",
    description:
      "Dual-app ORGENHACKS 2026 prototype uniting a React 19 + Vite + Supabase + Gemini frontend with the Green Watch Express + MongoDB civic reporting backend.",
    problem:
      "Urban residents rarely notice or document local biodiversity, while automated ID tools often hallucinate exact species names or leak sensitive GPS coordinates.",
    solution:
      "Built an honest, hedged Gemini visual identification flow paired with journal logging and an authenticated Green Watch REST API for civic reporting.",
    features: [
      "Hedged Gemini vision flow that avoids inventing unsupported species classifications",
      "React 19 + Vite 7 + Tailwind CSS 4 + Supabase Auth/Postgres client (`frontend/`)",
      "Express + MongoDB + JWT + Cloudinary Green Watch API (`backend/`) with Helmet & rate limits",
      "Curated habitat explorer, nature journal, and civic issue resolution tracking",
    ],
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Supabase",
      "Google Gemini",
    ],
    category: "ai-systems",
    githubUrl: "https://github.com/TrikamDevasi/HACKATHON--2-",
    screenshots: [],
    architecture: [
      "React 19 + Vite 7 UI",
      "↓ Supabase Auth + Gemini API",
      "Green Watch Express API",
      "↓ Helmet · CORS · Rate Limit",
      "MongoDB + Cloudinary",
    ],
    status: "Hackathon Prototype · Deploy Pending",
    featured: false,
    tier: 2,
    hackathonName: "ORGENHACKS 2026",
    deploymentNote:
      "Verified source monorepo (`frontend/` React 19 + Vite 7 + Supabase and `backend/` Express + MongoDB + Cloudinary); hosted deployment links are marked coming soon.",
    challenges:
      "Coordinating Supabase Postgres auth/storage alongside a separate Express + MongoDB civic reporting API while keeping media upload limits safe.",
    whatILearned:
      "Designing hedged AI responses so uncertain model confidence is surfaced transparently to users rather than masked with guesses.",
    xrayNodes: [
      {
        id: "np-frontend",
        label: "NaturePulse React 19 Client",
        layer: "Client",
        role: "Handles Nature Lens photo captures, journal entries, and habitat exploration.",
        whyItExists: "Provides an interactive workflow for logging everyday observations.",
        communicatesWith: "Supabase Postgres/Auth and Gemini API + Green Watch REST endpoints.",
        tech: ["React 19", "Vite 7", "Tailwind CSS 4", "Supabase"],
        implementation: "Located in `frontend/src/` with dedicated pages, contexts, and services.",
      },
      {
        id: "np-backend",
        label: "Green Watch Express API",
        layer: "Gateway",
        role: "Manages environmental incident submissions, Cloudinary image uploads (<=5MB), and JWT role checks.",
        whyItExists: "Separates moderation and civic reporting workflows cleanly from client state.",
        communicatesWith: "Persists reports in MongoDB via Mongoose.",
        tech: ["Express", "MongoDB", "Cloudinary", "Helmet"],
        implementation: "Located in `backend/src/` with controllers, validators, and rate limiting.",
      },
    ],
    requestJourney: [
      {
        step: 1,
        title: "Capture & Analyze Observation",
        actor: "NaturePulse UI",
        payload: "POST /api/lens (photo payload)",
        detail: "User captures a plant or bird photo for hedged Gemini identification.",
      },
      {
        step: 2,
        title: "Log Community Report",
        actor: "Green Watch API",
        payload: "Express Validator → Cloudinary → MongoDB",
        detail: "Optional civic environmental issue is validated and persisted with role-guarded status.",
      },
    ],
    engineeringDecisions: [
      {
        question: "Why enforce hedged Gemini prompts instead of forced species taxonomy?",
        choice: "Explicit confidence-hedged identification",
        rationale: "Unverified wildlife tools erode trust by fabricating exact species from blurry mobile photos.",
        alternatives: "Single forced taxonomy label output.",
        limitationOrNext: "Public frontend/backend hosting links remain pending final environment setup.",
      },
    ],
  },
  {
    id: "smartfieldsurvey",
    slug: "smartfieldsurvey",
    name: "SmartFieldSurvey",
    tagline: "Offline-Capable React Native & Expo Field Data Collection App",
    description:
      "Cross-platform mobile field-survey application built with Expo SDK 54, Expo Router 6, and React Native 0.81 combining camera capture, GPS tagging, contacts linking, and clipboard utilities.",
    problem:
      "Manual paper field forms separate captured photos, GPS coordinates, and surveyor contacts across disconnected tools.",
    solution:
      "Built a unified Expo Router mobile workspace integrating camera, location, contacts, and clipboard native APIs cleanly under Drawer and Bottom Tab navigation.",
    features: [
      "Expo Router (`~6.0.24`) file-based Drawer + Bottom Tab navigation architecture",
      "Native photo capture (`expo-camera`) and GPS coordinate tagging (`expo-location`)",
      "Device address book contact linking (`expo-contacts`) and quick copy utilities (`expo-clipboard`)",
      "Structured survey dashboard, creation flow, and searchable history preview",
    ],
    technologies: ["React Native", "Expo", "Expo Router", "JavaScript", "React"],
    category: "mobile",
    githubUrl: "https://github.com/TrikamDevasi/react-native_assignment",
    screenshots: [],
    architecture: [
      "Expo Router Tabs & Drawer UI",
      "↓ Expo SDK ~54 Native Bridge",
      "Camera · Location · Contacts",
      "↓ Local Survey State",
      "History & Preview Screens",
    ],
    status: "Mobile App · Expo Go Source",
    featured: false,
    tier: 2,
    deploymentNote:
      "Verified on `master` branch (`package.json`, `app/(tabs)`, `camera.jsx`, `location.jsx`, `contacts.jsx`, `survey-preview.jsx`); runs locally via `npx expo start`.",
    challenges:
      "Handling device runtime permission prompts cleanly across camera, GPS location, and contacts within file-based Expo Router nested navigators.",
    whatILearned:
      "Structuring mobile navigation hierarchies (`_layout.jsx`, Drawer + Tabs) and bridging native Expo hardware APIs in React Native.",
    xrayNodes: [
      {
        id: "rn-nav",
        label: "Expo Router Dual Navigation",
        layer: "Client",
        role: "Coordinates Bottom Tabs (Dashboard, New Survey, History, Profile) and Drawer utilities.",
        whyItExists: "Keeps core field entry reachable in one tap while isolating device settings.",
        communicatesWith: "Triggers native hardware modules across Expo SDK screens.",
        tech: ["Expo Router", "React Navigation Drawer", "Reanimated"],
        implementation: "Defined in `app/_layout.jsx` and `app/(tabs)/`.",
      },
      {
        id: "rn-native",
        label: "Native Device SDK Modules",
        layer: "Worker / Logic",
        role: "Captures field photos (`expo-camera`), coordinates (`expo-location`), and contacts.",
        whyItExists: "Unifies field evidence inside each survey entry.",
        communicatesWith: "Populates `survey-preview.jsx` reports directly.",
        tech: ["expo-camera", "expo-location", "expo-contacts", "expo-clipboard"],
        implementation: "Implemented across `app/camera.jsx`, `location.jsx`, `contacts.jsx`, and `clipboard.jsx`.",
      },
    ],
    requestJourney: [
      {
        step: 1,
        title: "Attach Location & Photo",
        actor: "Expo Native Modules",
        payload: "GPS { lat, lng } + Photo URI",
        detail: "Permission-checked Expo Location and Camera hooks capture field metadata.",
      },
      {
        step: 2,
        title: "Preview Field Report",
        actor: "Survey Preview Screen",
        payload: "Combined survey entry ready for export/copy",
        detail: "Renders unified report card with linked contact and clipboard copy action.",
      },
    ],
    engineeringDecisions: [
      {
        question: "Why adopt Expo Router with both Tabs and Drawer navigators?",
        choice: "Managed Expo SDK 54 + Expo Router file-based routing",
        rationale: "Mirrors Next.js file routing mental model while exposing camera, location, and contacts APIs cleanly.",
        alternatives: "Bare React Native CLI setup.",
        limitationOrNext: "Designed as an academic mobile engineering build (`Expo Go` / local run) rather than a cloud-synced multi-tenant app.",
      },
    ],
  },
];

// Alias kept for existing X-Ray modal consumers
export type EnrichedProject = VerifiedProject;

export interface TechItem {
  name: string;
  category: "Frontend" | "Backend" | "Database" | "Tools";
  purpose: string;
  usedIn: string[];
  example: string;
}

export interface SkillProficiencyTier {
  level: "Strong Practical Experience" | "Comfortable Using" | "Currently Learning";
  summary: string;
  items: string[];
}

export const SKILL_PROFICIENCY_TIERS: SkillProficiencyTier[] = [
  {
    level: "Strong Practical Experience",
    summary: "Used repeatedly across complete full-stack builds, hackathons, and deployed applications.",
    items: ["HTML5", "CSS3", "JavaScript", "React", "Node.js", "Express.js", "MongoDB", "Git", "GitHub"],
  },
  {
    level: "Comfortable Using",
    summary: "Applied across recent TypeScript projects, App Router apps, algorithmic practice, and UI handoff.",
    items: ["TypeScript", "Next.js", "Tailwind CSS", "C++", "Figma", "Postman", "VS Code"],
  },
  {
    level: "Currently Learning",
    summary: "Actively deepening knowledge through mobile prototypes, SQL coursework, systems C, and caching patterns.",
    items: ["React Native", "PostgreSQL", "C", "Redis"],
  },
];

export const VERIFIED_TECH_STACK: TechItem[] = [
  { name: "TypeScript", category: "Frontend", purpose: "Strict static typing across UI props, schemas, and backend contracts.", usedIn: ["PriceIQ", "Ryyvora AI", "AgentTrio", "Kanso Market", "Portfolio"], example: "Strictly typed API responses and data structures." },
  { name: "JavaScript (ES6+)", category: "Frontend", purpose: "Async flows, REST/WebSocket event handling, and browser APIs.", usedIn: ["NaturePulse", "SmartFieldSurvey", "Chess Multiplayer", "Cinephiles Watch"], example: "Socket.io room listeners and NextAuth route handlers." },
  { name: "React", category: "Frontend", purpose: "Component composition, hooks, and interactive state synchronization.", usedIn: ["PriceIQ", "Ryyvora AI", "AgentTrio", "NaturePulse", "Kanso Market"], example: "Accessible modals, filters, and live telemetry views." },
  { name: "Next.js", category: "Frontend", purpose: "App Router SSR/SSG, route handlers, metadata, and SEO.", usedIn: ["Ryyvora AI", "Kanso Market", "Cinephiles Watch", "Portfolio"], example: "Static/dynamic App Router routes + `/api/*` handlers." },
  { name: "React Native", category: "Frontend", purpose: "Cross-platform mobile apps with Expo Router and device hardware SDKs.", usedIn: ["SmartFieldSurvey", "CineTrip"], example: "Expo Camera, Location, Contacts, and Drawer navigation." },
  { name: "C / C++", category: "Frontend", purpose: "Foundational systems memory model (C) and DSA problem solving (C++).", usedIn: ["250+ LeetCode Solved", "CS Coursework"], example: "Graphs, DP, trees, and STL problem solving in C++." },
  { name: "Tailwind CSS", category: "Frontend", purpose: "Design token styling and responsive breakpoints (`320px–1920px`).", usedIn: ["PriceIQ", "AgentTrio", "NaturePulse", "Kanso Market", "Portfolio"], example: "Espresso × Celadon × Sand light/dark design tokens." },
  { name: "HTML5 & CSS3", category: "Frontend", purpose: "Semantic landmarks, keyboard accessibility, and WCAG AA contrast.", usedIn: ["All Web Projects"], example: "Semantic forms, landmarks, and CSS custom properties." },
  { name: "Node.js", category: "Backend", purpose: "Event-driven JavaScript runtime for REST APIs and WebSocket servers.", usedIn: ["PriceIQ", "Ryyvora AI", "NaturePulse", "Chess Multiplayer"], example: "Concurrent Express gateways and room servers." },
  { name: "Express.js", category: "Backend", purpose: "Middleware pipelines, Helmet/CORS guards, JWT auth, and REST routes.", usedIn: ["PriceIQ", "Ryyvora AI", "AgentTrio", "NaturePulse", "Chess Multiplayer"], example: "Rate-limited validation routers and OAuth callbacks." },
  { name: "Socket.io", category: "Backend", purpose: "Room-scoped bidirectional WebSocket gameplay and state broadcasts.", usedIn: ["Chess Multiplayer"], example: "Authoritative `chess.js` move broadcasting and spectator rooms." },
  { name: "REST APIs", category: "Backend", purpose: "Validated HTTP JSON endpoints with consistent status codes.", usedIn: ["PriceIQ", "Ryyvora AI", "NaturePulse", "Kanso Market"], example: "Server-checked Zod/Mongoose mutations and error responses." },
  { name: "MongoDB", category: "Database", purpose: "Document storage, Mongoose models, and atomic stock updates.", usedIn: ["PriceIQ", "Ryyvora AI", "NaturePulse", "Kanso Market", "Cinephiles Watch"], example: "Atomic `$gte` checkout stock decrements in Kanso Market." },
  { name: "PostgreSQL", category: "Database", purpose: "Relational data modeling and managed Postgres via Supabase.", usedIn: ["AgentTrio", "NaturePulse", "DBMS Coursework"], example: "Structured relational persistence and SQL queries." },
  { name: "Redis", category: "Database", purpose: "Telemetry caching (`ioredis`) and serverless API rate limiting (Upstash).", usedIn: ["PriceIQ", "Ryyvora AI", "Cinephiles Watch"], example: "Fixed-window/sliding-window throttling on AI endpoints." },
  { name: "Git & GitHub", category: "Tools", purpose: "Version control, documentation (`README`, `API.md`), and Vercel CI.", usedIn: ["GitHub (@TrikamDevasi)"], example: "Structured multi-service repos and automated Vercel deploys." },
  { name: "VS Code", category: "Tools", purpose: "Primary development IDE with TypeScript diagnostics, ESLint, and Git integration.", usedIn: ["All Projects"], example: "Type-safe Next.js, Node.js, and Expo workflows." },
  { name: "Figma", category: "Tools", purpose: "Interface wireframing and design-to-code component systems.", usedIn: ["Cinephiles Watch", "Portfolio"], example: "Editorial typography scales translated into Tailwind tokens." },
  { name: "Postman", category: "Tools", purpose: "REST contract inspection and request/response verification.", usedIn: ["Backend APIs"], example: "Testing validation errors and auth headers." },
];

export interface IncidentReport {
  id: string;
  code: string;
  title: string;
  project: string;
  severity: "HIGH" | "MEDIUM";
  date: string;
  problem: string;
  investigation: string;
  rootCause: string;
  fix: string;
  lesson: string;
  beforeCode: string;
  afterCode: string;
}

export const INCIDENTS: IncidentReport[] = [
  {
    id: "inc-01",
    code: "CASE-001",
    title: "Trusting Client Prices & Non-Atomic Stock Updates at Checkout",
    project: "Kanso Market",
    severity: "HIGH",
    date: "Dec 2026",
    problem:
      "Allowing client-submitted totals or non-atomic stock decrements in checkout can cause negative inventory or tampered prices.",
    investigation:
      "Reviewed checkout flow during Kanso Market design and checked concurrent stock update behavior in Mongoose.",
    rootCause:
      "Reading stock first and saving a decremented value in two separate queries creates a race window under concurrent requests.",
    fix:
      "Computed totals server-side from catalog documents and executed conditional atomic `$gte` stock decrements per item.",
    lesson:
      "Always treat the database as the single source of truth for prices and enforce stock invariants atomically.",
    beforeCode: `// Vulnerable: separate read then write\nconst item = await Product.findById(id);\nif (item.stock >= qty) {\n  item.stock -= qty;\n  await item.save();\n}`,
    afterCode: `// Atomic conditional decrement\nconst updated = await Product.findOneAndUpdate(\n  { _id: id, stock: { $gte: qty } },\n  { $inc: { stock: -qty } }\n);`,
  },
  {
    id: "inc-02",
    code: "CASE-002",
    title: "Board State Desync in Browser Multiplayer Games",
    project: "Chess Online Multiplayer",
    severity: "HIGH",
    date: "Feb 2026",
    problem:
      "Client-validated board updates diverge when two browsers have different latency or emit invalid piece moves.",
    investigation:
      "Audited room move propagation between Socket.io clients during Chess Online Multiplayer implementation.",
    rootCause:
      "Letting individual clients execute move logic independently instead of enforcing canonical rules on the server.",
    fix:
      "Moved `chess.js` move validation inside the Node.js Socket.io room handler so only verified moves broadcast to players and spectators.",
    lesson:
      "Multiplayer clients should emit move intents; the server owns canonical rule enforcement.",
    beforeCode: `// Client validates locally\nif (localChess.move(move)) {\n  socket.emit("board", localChess.fen());\n}`,
    afterCode: `// Server validates with chess.js before broadcast\nsocket.on("move", ({ roomId, move }) => {\n  const valid = roomGame.move(move);\n  if (valid) io.to(roomId).emit("state", roomGame.fen());\n});`,
  },
  {
    id: "inc-03",
    code: "CASE-003",
    title: "Single-Prompt LLM Event Plans Producing Schedule Clashes",
    project: "AgentTrio",
    severity: "MEDIUM",
    date: "Dec 2026",
    problem:
      "Single-pass AI event plans often created overlapping time slots and category budgets that exceeded total funds.",
    investigation:
      "Inspected raw LLM JSON schedules against simple arithmetic and interval overlap checks.",
    rootCause:
      "Delegating deterministic constraints (time arithmetic and budget sums) solely to probabilistic LLM generation.",
    fix:
      "Separated planning into three agent roles backed by deterministic TypeScript clash/sum validators and a bounded Round 2 revision loop.",
    lesson:
      "Pair generative AI steps with deterministic TypeScript validators whenever numeric or scheduling invariants matter.",
    beforeCode: `// Unchecked single LLM call\nconst plan = await genai.generate(prompt);\nreturn res.json(plan);`,
    afterCode: `// Agent pipeline + deterministic TS audit loop\nconst draft = await runWorkhorse(mastermindPlan);\nconst issues = auditScheduleAndBudget(draft);\nconst finalPlan = issues.length ? await revisePlan(draft, issues) : draft;`,
  },
];

export interface JournalEntry {
  date: string;
  tag: "PROJECT" | "HACKATHON" | "LEARNING" | "MILESTONE";
  title: string;
  detail: string;
}

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    date: "Dec 2026",
    tag: "PROJECT",
    title: "Shipped Kanso Market & AgentTrio (TypeScript + Next.js)",
    detail: "Built full-stack MongoDB storefront with `jose` HttpOnly JWTs and multi-agent event planner with deterministic TS validators.",
  },
  {
    date: "Sep 2026",
    tag: "HACKATHON",
    title: "Ryyvora AI (SIH 2026) & PriceIQ (Tic-Tech-Toe PS3)",
    detail: "Engineered Express + MongoDB + ioredis backends and PyTorch ML pricing integrations for hackathon problem statements.",
  },
  {
    date: "Mar 2026",
    tag: "HACKATHON",
    title: "3rd Place Overall at SU Hackathon 2026",
    detail: "Placed 3rd among 50+ teams with Team Quantum Coders (`TEAM_QUANTUM_CODERS-SU-`) at Sangam University, Bhilwara.",
  },
  {
    date: "Early 2026",
    tag: "PROJECT",
    title: "Built Chess Online Multiplayer & Cinephiles Watch",
    detail: "Implemented authoritative `Socket.io` + `chess.js` game rooms and Next.js 14 App Router + MongoDB media companion.",
  },
  {
    date: "2025 — 2029",
    tag: "LEARNING",
    title: "B.Tech CSE at Swaminarayan University, Kalol",
    detail: "Studying Data Structures & Algorithms (`250+ LeetCode` in C++), OOP, DBMS, and Operating Systems.",
  },
];
