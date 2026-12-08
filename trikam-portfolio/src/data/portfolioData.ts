import type { Project } from "@/components/ProjectCard";

export interface XRayComponentNode {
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

export interface EnrichedProject extends Project {
  slug: string;
  problem: string;
  intendedUsers: string;
  mainFunctionality: string;
  xrayNodes: XRayComponentNode[];
  requestJourney: RequestJourneyStage[];
  engineeringDecisions: EngineeringDecision[];
}

export const PROFILE = {
  brand: "TRIKAM.DEV",
  concept: "THE ENGINEERING UNIVERSE",
  name: "Trikam Devasi",
  role: "Full-Stack Developer | Software Engineering Enthusiast",
  tagline: "Building ideas into systems. Turning problems into products.",
  statement: "I turn complex problems into simple, functional software.",
  supporting: "Exploring the intersection of engineering, creativity, and technology.",
  location: "Ahmedabad, Gujarat, India",
  timezone: "IST (UTC+5:30)",
  education: {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Swaminarayan University, Kalol",
    period: "2025 — 2029",
    status: "First-Year Undergraduate",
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
};

export const VERIFIED_PROJECTS: EnrichedProject[] = [
  {
    slug: "skillsense-ai",
    name: "SkillSense AI",
    tagline: "AI-Assisted Skill Assessment & Career Intelligence Platform",
    category: "full-stack",
    tier: 1,
    status: "Active Development · 3rd Place SU Hackathon 2026",
    hackathonName: "SU Hackathon 2026",
    badgeText: "3rd Place Overall",
    live: "https://skillsense-ai-seven.vercel.app/",
    github: "https://github.com/TrikamDevasi/SkillSense_AI",
    tech: ["Next.js", "Node.js", "Express", "MongoDB", "Redis", "OpenAI API", "TypeScript"],
    description:
      "Full-stack career assessment platform that conducts automated technical diagnostic tests and synthesizes multi-dimensional skill evaluations via LLM pipelines.",
    problem:
      "Students and early-career engineers struggle to get structured, objective diagnostic feedback on their technical readiness without synchronous bottlenecks.",
    intendedUsers: "Computer Science students, hackathon builders, and self-taught developers benchmarking their skills.",
    mainFunctionality:
      "Conducts timed diagnostic assessments, queues multi-stage LLM evaluation jobs asynchronously via Redis, and stores structured skill reports in MongoDB.",
    keyFeatures: [
      "Asynchronous background task processing via Redis queue architecture",
      "Dynamic prompt engineering with structured JSON schema outputs",
      "JWT-based secure session management and profile progress tracking",
      "Awarded 3rd Place at SU Hackathon 2026 (50+ teams)",
    ],
    architectureDetails: [
      "Next.js Interactive Client",
      "↓ RESTful Endpoints",
      "Node.js & Express API Gateway",
      "↓ Redis Message Broker",
      "LLM Evaluation Worker Pipeline",
      "↓ MongoDB Atlas Storage",
      "Structured Report Synthesis",
    ],
    deploymentNote:
      "Node.js backend with async Redis queuing to prevent HTTP request timeouts during multi-stage LLM evaluation.",
    xrayNodes: [
      {
        id: "client",
        label: "Next.js Interactive Client",
        layer: "Client",
        role: "Renders diagnostic quiz UI, manages assessment timers, and polls/renders structured skill reports.",
        whyItExists: "Provides a fast, type-safe React interface for multi-step assessment flows.",
        communicatesWith: "Sends authenticated REST requests to the Node.js & Express API Gateway.",
        tech: ["Next.js", "TypeScript", "Tailwind CSS"],
        implementation: "Submits assessment payloads and renders structured JSON evaluation breakdowns.",
      },
      {
        id: "gateway",
        label: "Node.js & Express API Gateway",
        layer: "Gateway",
        role: "Validates JWT sessions, sanitizes assessment submissions, and enqueues evaluation jobs.",
        whyItExists: "Decouples client HTTP lifecycles from slow LLM API calls so requests return immediately.",
        communicatesWith: "Pushes evaluation jobs to Redis and reads completed reports from MongoDB.",
        tech: ["Node.js", "Express", "JWT"],
        implementation: "Returns a job/assessment reference immediately while background workers process prompts.",
      },
      {
        id: "redis",
        label: "Redis Message Broker",
        layer: "Middleware",
        role: "Buffers assessment evaluation tasks in an asynchronous queue.",
        whyItExists: "Prevents serverless/HTTP request timeouts when OpenAI evaluation takes several seconds.",
        communicatesWith: "Bridges Express API Gateway and the LLM Evaluation Worker Pipeline.",
        tech: ["Redis"],
        implementation: "Holds queued evaluation jobs and status transitions until worker completion.",
      },
      {
        id: "worker",
        label: "LLM Evaluation Worker Pipeline",
        layer: "Worker / Logic",
        role: "Executes structured prompt templates against OpenAI API and validates JSON schema outputs.",
        whyItExists: "Transforms raw user answers into deterministic, multi-dimensional skill scores.",
        communicatesWith: "Consumes jobs from Redis and writes synthesized reports to MongoDB Atlas.",
        tech: ["OpenAI API", "Node.js", "TypeScript"],
        implementation: "Enforces structured JSON output schemas for reliable frontend rendering.",
      },
      {
        id: "db",
        label: "MongoDB Atlas Storage",
        layer: "Database",
        role: "Persists user profiles, assessment attempts, and generated skill reports.",
        whyItExists: "Flexible document model fits nested skill-dimension evaluation reports naturally.",
        communicatesWith: "Queried by Express API Gateway and updated by the Worker Pipeline.",
        tech: ["MongoDB"],
        implementation: "Stores user history and structured diagnostic report documents.",
      },
    ],
    requestJourney: [
      {
        step: 1,
        title: "User Submits Assessment",
        actor: "Next.js Client",
        payload: "POST /api/assessments/submit { answers, track }",
        detail: "User completes diagnostic questions and clicks Submit; client attaches JWT token.",
      },
      {
        step: 2,
        title: "Auth & Input Validation",
        actor: "Express Middleware",
        payload: "JWT verified · Schema checked",
        detail: "Express validates user identity and ensures all required answer fields are present.",
      },
      {
        step: 3,
        title: "Async Job Enqueued",
        actor: "Redis Broker",
        payload: "LPUSH eval_queue { assessmentId, answers }",
        detail: "Gateway pushes the job to Redis and returns 202 Accepted without blocking.",
      },
      {
        step: 4,
        title: "LLM Synthesis",
        actor: "Evaluation Worker",
        payload: "OpenAI Structured JSON Response",
        detail: "Worker consumes the queued job, scores answers, and validates JSON output.",
      },
      {
        step: 5,
        title: "Report Persisted & Rendered",
        actor: "MongoDB → Next.js UI",
        payload: "200 OK { strengths, gaps, score }",
        detail: "Report is saved in MongoDB Atlas and rendered on the user's dashboard.",
      },
    ],
    engineeringDecisions: [
      {
        question: "Why introduce a Redis queue instead of calling OpenAI directly inside the POST handler?",
        choice: "Asynchronous Redis job queue",
        rationale: "Multi-stage LLM evaluations can exceed standard HTTP/serverless timeout thresholds and block Node's request flow.",
        alternatives: "Direct synchronous HTTP call or client-side polling without a broker.",
        limitationOrNext: "Adds operational dependency on Redis; next version would add WebSocket/SSE push notifications on job completion.",
      },
      {
        question: "Why MongoDB for SkillSense AI?",
        choice: "MongoDB document storage",
        rationale: "Skill evaluation reports contain nested, variable-length arrays of recommendations and competency scores that map cleanly to JSON documents.",
        alternatives: "PostgreSQL with JSONB columns.",
        limitationOrNext: "Requires application-level schema validation to keep report shapes consistent.",
      },
    ],
  },
  {
    slug: "game-hub",
    name: "Game Hub",
    tagline: "Real-Time Multiplayer Gaming Portal & WebSocket Room Engine",
    category: "games",
    tier: 1,
    status: "Live Production · GitHub Pages",
    live: "https://trikamdevasi.github.io/game-portal",
    github: "https://github.com/TrikamDevasi/game-portal",
    tech: ["React", "Node.js", "Socket.io", "Express", "Tailwind CSS"],
    description:
      "Real-time multiplayer browser gaming platform supporting simultaneous player rooms with synchronized state management and low-latency event broadcasting.",
    problem:
      "Browser-based multiplayer games desynchronize easily if clients mutate game state independently without an authoritative server.",
    intendedUsers: "Casual players looking for instant room-based multiplayer browser games with zero installation.",
    mainFunctionality:
      "Creates isolated Socket.io rooms, validates player moves on a server-authoritative state machine, and broadcasts synchronized updates.",
    keyFeatures: [
      "Room-based matchmaking and instant lobby creation",
      "Server-authoritative state machine preventing client-side desync",
      "Responsive interactive game board with real-time turn notifications",
      "Deployed and playable online via GitHub Pages",
    ],
    architectureDetails: [
      "React Client (Browser Canvas)",
      "↓ Socket.io Event Stream",
      "Node.js Socket Gateway",
      "↓ Room-Based Namespacing",
      "Server State Machine",
      "↓ Low-Latency Broadcast",
      "Connected Players (Synchronized)",
    ],
    deploymentNote:
      "Socket.io room architecture maintaining consistent game state across concurrent multiplayer sessions.",
    xrayNodes: [
      {
        id: "client",
        label: "React Game Client",
        layer: "Client",
        role: "Captures player moves, renders board state, and subscribes to Socket.io room events.",
        whyItExists: "Provides instant visual feedback while delegating canonical state to the server.",
        communicatesWith: "Maintains a persistent bidirectional WebSocket connection to Node.js.",
        tech: ["React", "Tailwind CSS", "Socket.io Client"],
        implementation: "Emits move intents and re-renders deterministically on server state broadcasts.",
      },
      {
        id: "gateway",
        label: "Node.js Socket Gateway",
        layer: "Gateway",
        role: "Handles room joins, player disconnects, and routes events to the proper room namespace.",
        whyItExists: "Isolates concurrent games so room A events never leak into room B.",
        communicatesWith: "Passes validated socket events to the Server State Machine.",
        tech: ["Node.js", "Express", "Socket.io"],
        implementation: "Uses Socket.io room IDs (`socket.join(roomId)`) for scoped broadcasts.",
      },
      {
        id: "state",
        label: "Server State Machine",
        layer: "Worker / Logic",
        role: "Validates turn order, move legality, and win/draw conditions.",
        whyItExists: "Prevents race conditions and client-side tampering or state drift.",
        communicatesWith: "Emits authoritative state snapshots back through Socket.io.",
        tech: ["Node.js"],
        implementation: "Rejects out-of-turn moves before broadcasting the next board state.",
      },
    ],
    requestJourney: [
      {
        step: 1,
        title: "Player Emits Move",
        actor: "React Client",
        payload: "socket.emit('makeMove', { roomId, cell })",
        detail: "Player clicks a board cell; client sends intent over WebSocket.",
      },
      {
        step: 2,
        title: "Room Routing",
        actor: "Socket.io Gateway",
        payload: "Room #A4F2 · Player 1",
        detail: "Server identifies the player's room and active turn state.",
      },
      {
        step: 3,
        title: "Authoritative Validation",
        actor: "Server State Machine",
        payload: "Turn valid · Cell empty · Update board",
        detail: "State machine applies the move and checks win/draw conditions.",
      },
      {
        step: 4,
        title: "Room Broadcast",
        actor: "Connected Clients",
        payload: "io.to(roomId).emit('stateUpdate', board)",
        detail: "All players in the room receive the identical updated board simultaneously.",
      },
    ],
    engineeringDecisions: [
      {
        question: "Why Socket.io instead of HTTP polling?",
        choice: "Bidirectional WebSockets via Socket.io",
        rationale: "Multiplayer turn-based games require instant push updates to all room participants without polling overhead.",
        alternatives: "Short-interval REST polling or raw WebSocket without room abstractions.",
        limitationOrNext: "In-memory room state resets on server restart; v2 would persist active rooms in Redis.",
      },
    ],
  },
  {
    slug: "cinephiles-watch",
    name: "Cinephiles Watch",
    tagline: "Movie Discovery & Cinematic Exploration Web App",
    category: "frontend",
    tier: 2,
    status: "Live Production · Render",
    live: "https://cinephiles-watch-react-js.onrender.com/",
    github: "https://github.com/TrikamDevasi/cinephiles-watch-react.js-.git",
    figma: "https://www.figma.com/proto/ZRRy0ASHhexMkGPwNhUDQK/Untitled?page-id=0%3A1&team_id=1583156995664834349&node-id=1003-43&t=m9PW1ljhrDRXTmxL-1",
    tech: ["React", "Tailwind CSS", "TMDB API", "React Router", "Figma"],
    description:
      "Feature-packed movie exploration platform integrating TMDB API to deliver fast movie discovery, category browsing, and trailer details.",
    problem:
      "Finding movies by genre, rating, and trailer previews often requires navigating cluttered, slow media portals.",
    intendedUsers: "Film enthusiasts browsing trending releases, ratings, and trailers.",
    mainFunctionality:
      "Debounced real-time TMDB search, genre/rating filtering, and responsive Figma-to-React interface.",
    keyFeatures: [
      "Debounced real-time search with instant query results",
      "Dynamic genre and rating filtering across thousands of titles",
      "Fully responsive mobile-friendly UI crafted from custom Figma designs",
      "Live deployment hosted on Render",
    ],
    xrayNodes: [
      {
        id: "ui",
        label: "React + Figma Design System",
        layer: "Client",
        role: "Renders responsive movie grids, detail views, and debounced search bar.",
        whyItExists: "Translates custom Figma layouts into fast reusable React components.",
        communicatesWith: "Triggers debounced TMDB API fetches via React Router params.",
        tech: ["React", "Tailwind CSS", "Figma"],
        implementation: "Uses debounced search input to avoid redundant API calls per keystroke.",
      },
      {
        id: "tmdb",
        label: "TMDB REST Integration",
        layer: "Network",
        role: "Fetches movie metadata, posters, genres, and trailer keys.",
        whyItExists: "Provides up-to-date catalog data without maintaining a custom media database.",
        communicatesWith: "Returns JSON movie payloads to React state.",
        tech: ["TMDB API", "React Router"],
        implementation: "Handles loading states and missing poster fallbacks cleanly.",
      },
    ],
    requestJourney: [
      { step: 1, title: "User Types Query", actor: "Search Input", payload: "query = 'Interstellar'", detail: "Debounce timer waits before firing network request." },
      { step: 2, title: "TMDB Fetch", actor: "TMDB API", payload: "GET /search/movie?query=...", detail: "Retrieves matching titles, ratings, and poster paths." },
      { step: 3, title: "Grid Render", actor: "React UI", payload: "Filtered Movie Cards", detail: "Updates responsive grid with trailer and detail links." },
    ],
    engineeringDecisions: [
      {
        question: "Why debounce search queries?",
        choice: "Input debouncing",
        rationale: "Prevents firing an external TMDB request on every single keystroke and avoids out-of-order response races.",
        alternatives: "Submit-only search button.",
        limitationOrNext: "Next version would add client-side query caching with TanStack Query.",
      },
    ],
  },
  {
    slug: "expense-manager",
    name: "Expense Manager",
    tagline: "Full-Stack Financial Dashboard & Budget Tracking Application",
    category: "full-stack",
    tier: 2,
    status: "Live Production · Netlify",
    live: "https://expense-management-odoo.netlify.app/",
    github: "https://github.com/Trikamcg/expense_management/tree/main/project",
    tech: ["Node.js", "Express", "MongoDB", "JWT", "JavaScript", "CSS3"],
    description:
      "Secure budget management system with category-wise expenditure analytics, MongoDB persistence, and responsive transaction logging.",
    problem:
      "Tracking daily expenses across categories without aggregation makes monthly budgeting error-prone.",
    intendedUsers: "Students and individuals tracking personal income and category spending.",
    mainFunctionality:
      "JWT-protected expense CRUD, MongoDB aggregation pipelines for category totals, and visual spending summaries.",
    keyFeatures: [
      "JWT authentication with protected RESTful API routes",
      "MongoDB aggregation pipeline for category summaries and historical analysis",
      "Interactive data visualizations for spending breakdown",
      "Live production deployment on Netlify",
    ],
    xrayNodes: [
      {
        id: "auth",
        label: "JWT Auth Middleware",
        layer: "Middleware",
        role: "Verifies bearer tokens before allowing access to user expense records.",
        whyItExists: "Ensures each user can only read and mutate their own financial entries.",
        communicatesWith: "Attaches decoded user ID to Express request context.",
        tech: ["JWT", "Express"],
        implementation: "Rejects unauthenticated or malformed tokens with 401 status.",
      },
      {
        id: "agg",
        label: "MongoDB Aggregation Pipeline",
        layer: "Database",
        role: "Groups transactions by category and date range on the database server.",
        whyItExists: "Avoids transferring every raw transaction just to compute totals in the browser.",
        communicatesWith: "Returns summarized category totals to Express controllers.",
        tech: ["MongoDB", "Node.js"],
        implementation: "Uses `$match` and `$group` stages scoped by authenticated userId.",
      },
    ],
    requestJourney: [
      { step: 1, title: "Log Expense", actor: "Dashboard Client", payload: "POST /api/expenses { amount, category }", detail: "User submits new expense with JWT header." },
      { step: 2, title: "Token & Payload Check", actor: "Express Middleware", payload: "userId verified", detail: "Middleware validates token and numeric amount." },
      { step: 3, title: "Persist & Aggregate", actor: "MongoDB", payload: "Insert + $group summary", detail: "Stores entry and returns updated category totals." },
    ],
    engineeringDecisions: [
      {
        question: "Why compute category summaries in MongoDB aggregation?",
        choice: "Database-side aggregation",
        rationale: "Keeps API payloads small and offloads grouping math from the browser.",
        alternatives: "Fetching all records and reducing in JavaScript.",
        limitationOrNext: "Would add CSV export and recurring-expense rules in v2.",
      },
    ],
  },
  {
    slug: "tic-tech-toe",
    name: "Tic Tech Toe (E-Commerce)",
    tagline: "Full-Stack Tech Storefront with PostgreSQL & Docker",
    category: "full-stack",
    tier: 2,
    status: "Containerized Full-Stack · GitHub",
    github: "https://github.com/TrikamDevasi/tic_tech_toe-ecommerce-website-.git",
    tech: ["React", "PostgreSQL", "Express", "Docker", "Node.js"],
    description:
      "Comprehensive e-commerce application featuring product catalog indexing, cart operations, user authentication, and containerized Docker setup.",
    problem:
      "E-commerce carts, users, and orders have strict relational integrity requirements that break easily without foreign keys.",
    intendedUsers: "Shoppers browsing tech products and developers running reproducible local stacks.",
    mainFunctionality:
      "Relational PostgreSQL schema for products/orders, Google OAuth 2.0 sign-in, and Docker Compose orchestration.",
    keyFeatures: [
      "Relational PostgreSQL database schema design for products and orders",
      "Google OAuth 2.0 social sign-in integration",
      "Docker Compose containerization for isolated development and deployment",
      "Modular REST backend architecture with Express",
    ],
    xrayNodes: [
      {
        id: "docker",
        label: "Docker Compose Stack",
        layer: "Gateway",
        role: "Orchestrates Express API and PostgreSQL containers with reproducible env setup.",
        whyItExists: "Eliminates 'works on my machine' database version mismatches.",
        communicatesWith: "Connects backend service to isolated PostgreSQL volume.",
        tech: ["Docker", "Node.js"],
        implementation: "Multi-service compose configuration for backend + database.",
      },
      {
        id: "pg",
        label: "PostgreSQL Relational Schema",
        layer: "Database",
        role: "Enforces foreign-key relationships between users, products, carts, and orders.",
        whyItExists: "Financial/order data requires ACID transactions and relational consistency.",
        communicatesWith: "Queried by Express REST controllers.",
        tech: ["PostgreSQL"],
        implementation: "Normalized tables for catalog items, cart line items, and orders.",
      },
    ],
    requestJourney: [
      { step: 1, title: "OAuth Sign-In", actor: "React + Google OAuth 2.0", payload: "OAuth Callback Token", detail: "User authenticates without managing a separate password." },
      { step: 2, title: "Cart & Order Mutation", actor: "Express REST API", payload: "POST /api/orders", detail: "Validates stock and user session." },
      { step: 3, title: "Relational Commit", actor: "PostgreSQL", payload: "Order + Line Items committed", detail: "Persists relational order records atomically." },
    ],
    engineeringDecisions: [
      {
        question: "Why PostgreSQL over MongoDB for Tic Tech Toe?",
        choice: "PostgreSQL",
        rationale: "Orders, line items, and user accounts have clear relational constraints where ACID guarantees matter.",
        alternatives: "MongoDB with embedded order arrays.",
        limitationOrNext: "Would add Stripe/Razorpay webhook verification for live checkout.",
      },
    ],
  },
  {
    slug: "netflix-interface",
    name: "Netflix Web Interface",
    tagline: "UI Recreation with Dynamic Previews & TMDB Data",
    category: "other",
    tier: 3,
    status: "Live Demo · Netlify",
    github: "https://github.com/TrikamDevasi/netflix-clone",
    live: "https://trikam-netflix-clone.netlify.app/",
    tech: ["React", "Firebase", "TMDB API", "Tailwind CSS"],
    description:
      "Frontend recreation of the Netflix streaming interface focusing on cinematic layouts, trailer modals, and TMDB media feeds.",
    problem: "Practicing complex horizontal carousel layouts, backdrop gradients, and auth state.",
    intendedUsers: "Frontend showcase visitors.",
    mainFunctionality: "Dynamic banner backdrops, category carousels, Firebase auth, and trailer modals.",
    keyFeatures: [
      "Dynamic banner backdrop and row-based movie carousels",
      "Trailer preview integration and responsive video modals",
      "State persistence with Firebase and React Hooks",
    ],
    xrayNodes: [
      {
        id: "ui",
        label: "React Carousel & Modal UI",
        layer: "Client",
        role: "Renders horizontal media rows and trailer preview modals.",
        whyItExists: "Demonstrates responsive media-heavy layout engineering.",
        communicatesWith: "Fetches TMDB categories and syncs auth with Firebase.",
        tech: ["React", "Tailwind CSS", "Firebase"],
        implementation: "Custom row components parameterized by TMDB endpoint.",
      },
    ],
    requestJourney: [
      { step: 1, title: "Load Category Feeds", actor: "React Client", payload: "TMDB Genre Endpoints", detail: "Fetches trending and genre rows in parallel." },
      { step: 2, title: "Open Trailer Modal", actor: "Modal Player", payload: "YouTube Trailer Key", detail: "Renders embedded preview on card click." },
    ],
    engineeringDecisions: [
      {
        question: "Why parameterize row components by TMDB endpoint?",
        choice: "Reusable Row component",
        rationale: "Avoids duplicating fetch and scroll logic across 6+ media categories.",
        alternatives: "Separate components per genre.",
        limitationOrNext: "Built as a UI recreation exercise; no video streaming backend.",
      },
    ],
  },
  {
    slug: "amazon-storefront",
    name: "Amazon Storefront UI",
    tagline: "E-Commerce Shopping Cart & Checkout Interface",
    category: "other",
    tier: 3,
    status: "Live Demo · Netlify",
    github: "https://github.com/TrikamDevasi/amazon-clone",
    live: "https://trikam-amazon-clone.netlify.app/",
    tech: ["React", "Firebase", "Context API", "CSS Grid"],
    description:
      "Frontend store implementation simulating the Amazon shopping flow, user authentication state, and cart subtotal calculation.",
    problem: "Managing global cart state and subtotal calculations cleanly across product grids and checkout.",
    intendedUsers: "Frontend showcase visitors.",
    mainFunctionality: "React Context API cart reducer, Firebase auth, and responsive product grid.",
    keyFeatures: [
      "Cart state management using React Context API",
      "Firebase authentication and user profile session handling",
      "Responsive product grid with pricing calculations",
    ],
    xrayNodes: [
      {
        id: "ctx",
        label: "React Context Cart Reducer",
        layer: "Client",
        role: "Manages add/remove/quantity actions and computes live cart subtotals.",
        whyItExists: "Keeps navbar badge and checkout summary synchronized without prop drilling.",
        communicatesWith: "Dispatches actions from product cards and checkout page.",
        tech: ["React", "Context API", "Firebase"],
        implementation: "Reducer-backed Context provider wrapping storefront routes.",
      },
    ],
    requestJourney: [
      { step: 1, title: "Add to Cart", actor: "Product Card", payload: "ADD_TO_BASKET", detail: "Dispatches item to Context reducer." },
      { step: 2, title: "Recalculate Subtotal", actor: "Cart Selector", payload: "Updated count & total", detail: "Updates header badge and checkout summary." },
    ],
    engineeringDecisions: [
      {
        question: "Why React Context + Reducer?",
        choice: "Context API",
        rationale: "Lightweight built-in state management sufficient for cart and auth without extra bundle overhead.",
        alternatives: "Redux Toolkit.",
        limitationOrNext: "Frontend simulation without live payment processing.",
      },
    ],
  },
];

export interface TechItem {
  name: string;
  category: "Frontend" | "Backend" | "Database" | "Tools";
  purpose: string;
  usedIn: string[];
  example: string;
}

export const VERIFIED_TECH_STACK: TechItem[] = [
  { name: "HTML5 & CSS3", category: "Frontend", purpose: "Semantic markup, responsive layouts, CSS Grid & custom properties.", usedIn: ["Cinephiles Watch", "Expense Manager", "Portfolio"], example: "Grid-based editorial layouts & accessible landmarks." },
  { name: "JavaScript (ES6+)", category: "Frontend", purpose: "Async/await flows, DOM events, debouncing, and client state.", usedIn: ["Expense Manager", "Cinephiles Watch", "All Web Projects"], example: "Debounced search & Fetch API error handling." },
  { name: "React", category: "Frontend", purpose: "Component architecture, hooks, Context state, and SPA routing.", usedIn: ["Game Hub", "Cinephiles Watch", "Tic Tech Toe", "Portfolio"], example: "Reducer-backed state & custom React hooks." },
  { name: "Next.js", category: "Frontend", purpose: "Production React framework for full-stack AI web apps.", usedIn: ["SkillSense AI"], example: "Interactive diagnostic assessment client." },
  { name: "TypeScript", category: "Frontend", purpose: "Static type safety for API contracts, props, and data models.", usedIn: ["SkillSense AI", "Portfolio"], example: "Typed project schemas and strict component interfaces." },
  { name: "Tailwind CSS", category: "Frontend", purpose: "Utility-first design tokens and responsive styling.", usedIn: ["SkillSense AI", "Game Hub", "Cinephiles Watch", "Portfolio"], example: "Design token theming & responsive breakpoints." },
  { name: "Node.js", category: "Backend", purpose: "Non-blocking JavaScript runtime for REST gateways and WebSockets.", usedIn: ["SkillSense AI", "Game Hub", "Expense Manager", "Tic Tech Toe"], example: "Event-driven API & socket servers." },
  { name: "Express.js", category: "Backend", purpose: "Middleware pipelines, JWT auth guards, and REST controllers.", usedIn: ["SkillSense AI", "Expense Manager", "Tic Tech Toe"], example: "Structured route handlers with validation middleware." },
  { name: "Socket.io", category: "Backend", purpose: "Real-time bidirectional WebSocket rooms and state broadcasts.", usedIn: ["Game Hub"], example: "Room-scoped move validation & turn broadcasting." },
  { name: "REST APIs", category: "Backend", purpose: "Resource-oriented HTTP endpoints with validation and status codes.", usedIn: ["SkillSense AI", "Expense Manager", "Cinephiles Watch"], example: "Clean JSON contracts and error responses." },
  { name: "MongoDB", category: "Database", purpose: "Document persistence and server-side aggregation pipelines.", usedIn: ["SkillSense AI", "Expense Manager"], example: "$match/$group category expense summaries." },
  { name: "PostgreSQL", category: "Database", purpose: "Relational schemas, foreign keys, and ACID transactions.", usedIn: ["Tic Tech Toe (E-Commerce)"], example: "Normalized users, products, and orders tables." },
  { name: "Redis", category: "Database", purpose: "Async job queuing and message brokering.", usedIn: ["SkillSense AI"], example: "Decoupling slow LLM evaluation from HTTP requests." },
  { name: "Git & GitHub", category: "Tools", purpose: "Version control, branching, and open-source collaboration.", usedIn: ["40+ Repositories"], example: "Feature commits and multi-repo management." },
  { name: "Docker", category: "Tools", purpose: "Containerized multi-service local and deployment environments.", usedIn: ["Tic Tech Toe (E-Commerce)"], example: "Docker Compose for Express + PostgreSQL." },
  { name: "Figma", category: "Tools", purpose: "UI/UX wireframing, component prototyping, and design handoff.", usedIn: ["Cinephiles Watch", "UI/UX Lab"], example: "Interactive prototypes translated into React." },
  { name: "VS Code & Postman", category: "Tools", purpose: "Primary IDE workflow and REST endpoint testing.", usedIn: ["All Backend Projects"], example: "API contract verification before frontend integration." },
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
    code: "INC-001",
    title: "HTTP Request Timeouts During Multi-Stage LLM Evaluation",
    project: "SkillSense AI",
    severity: "HIGH",
    date: "Jan 2026 · SU Hackathon",
    problem:
      "Submitting a technical diagnostic assessment blocked the HTTP POST handler while waiting for multi-stage OpenAI evaluation, risking gateway timeouts.",
    investigation:
      "Measured response duration across multi-prompt evaluation chains and observed that waiting synchronously inside the Express route held the connection open for several seconds.",
    rootCause:
      "Tight coupling between the user-facing HTTP request lifecycle and long-running external LLM inference calls.",
    fix:
      "Introduced a Redis message broker queue so the Express gateway enqueues the evaluation job and returns immediately, while a background worker processes the LLM pipeline and writes to MongoDB.",
    lesson:
      "Never tie user-facing HTTP latency to unpredictable third-party LLM inference times—decouple with a queue.",
    beforeCode: `// Synchronous route (blocks until LLM finishes)\napp.post("/api/evaluate", async (req, res) => {\n  const report = await runMultiStageLLM(req.body);\n  await Report.create(report);\n  res.json(report);\n});`,
    afterCode: `// Async queue decoupling with Redis\napp.post("/api/evaluate", async (req, res) => {\n  const jobId = await evalQueue.enqueue(req.body);\n  res.status(202).json({ jobId, status: "queued" });\n});`,
  },
  {
    id: "inc-02",
    code: "INC-002",
    title: "Multiplayer Board State Desync Across Concurrent Players",
    project: "Game Hub",
    severity: "HIGH",
    date: "2025",
    problem:
      "When two players clicked rapidly or had different network latencies, client-side board updates diverged from each other.",
    investigation:
      "Traced Socket.io event logs across two browser tabs and noticed clients were updating local React state optimistically before validating turn order.",
    rootCause:
      "Clients treated local clicks as authoritative state instead of waiting for a single canonical state transition.",
    fix:
      "Moved turn validation and board mutation into a server-authoritative state machine inside the Node.js Socket.io room handler, broadcasting canonical snapshots to all room members.",
    lesson:
      "In multiplayer systems, clients should emit intents—only the server owns state transitions.",
    beforeCode: `// Client mutates state optimistically\nconst handleMove = (cell) => {\n  setBoard(applyMove(board, cell));\n  socket.emit("move", { cell });\n};`,
    afterCode: `// Client emits intent; server broadcasts canonical state\nconst handleMove = (cell) => {\n  socket.emit("makeMove", { roomId, cell });\n};\nsocket.on("stateUpdate", (nextBoard) => setBoard(nextBoard));`,
  },
  {
    id: "inc-03",
    code: "INC-003",
    title: "Direct Sub-Route Visits Returning 404 on Vercel Static Hosting",
    project: "trikam-portfolio",
    severity: "MEDIUM",
    date: "2026",
    problem:
      "Refreshing or directly visiting /projects or /about on Vercel returned a 404 because no physical HTML file existed at those paths.",
    investigation:
      "Checked Vercel routing behavior for client-side React Router SPA routes versus static assets like robots.txt and profile images.",
    rootCause:
      "Static hosting serves exact file paths unless non-asset routes are rewritten to /index.html.",
    fix:
      "Configured regex-based rewrites in vercel.json that route application paths to /index.html while preserving static files, verification HTML, and sitemap.xml.",
    lesson:
      "Client-side routers always need explicit server/CDN rewrite rules that exclude static assets.",
    beforeCode: `// Missing rewrite rule:\n// GET /projects -> 404 Not Found on refresh`,
    afterCode: `// vercel.json SPA rewrite\n{\n  "source": "/((?!google[a-zA-Z0-9]+\\\\.html|robots\\\\.txt|sitemap\\\\.xml|.*\\\\.[\\\\w]+$).*)",\n  "destination": "/index.html"\n}`,
  },
  {
    id: "inc-04",
    code: "INC-004",
    title: "React Hook & AudioContext Initialization Guards",
    project: "Portfolio Audio Engine",
    severity: "MEDIUM",
    date: "2026",
    problem:
      "Browser autoplay policies block Web Audio contexts created before a user gesture, and SSR/test environments lack window.AudioContext.",
    investigation:
      "Inspected Vitest jsdom test runs and browser console warnings around AudioContext lifecycle.",
    rootCause:
      "Assuming AudioContext exists globally and is unlocked without checking mute state or environment.",
    fix:
      "Guarded audio synthesis behind explicit user interaction handlers, environment checks, and persistent mute state verified by Vitest unit tests.",
    lesson:
      "Browser APIs like Web Audio must degrade gracefully in headless/test environments and respect user preferences.",
    beforeCode: `const ctx = new AudioContext(); // Fails in jsdom / before gesture`,
    afterCode: `if (typeof window === "undefined" || getAudioMuted()) return;\nconst AudioCtx = window.AudioContext;\nif (!AudioCtx) return;`,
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
    date: "2026 · Q1",
    tag: "HACKATHON",
    title: "3rd Place Overall at SU Hackathon 2026",
    detail: "Built SkillSense AI in 36 hours with Team Quantum Coders among 50+ teams using Next.js, Express, Redis queues, and OpenAI API.",
  },
  {
    date: "2026",
    tag: "HACKATHON",
    title: "ArtPark CodeForge (IISc Bangalore) & FINAGENT (IIT Bombay)",
    detail: "Prototyped AI onboarding and financial workflow agent concepts in national collegiate hackathons.",
  },
  {
    date: "2025 — 2029",
    tag: "LEARNING",
    title: "Started B.Tech CSE at Swaminarayan University, Kalol",
    detail: "Studying Data Structures & Algorithms, OOP in C++, DBMS, and Software Engineering fundamentals.",
  },
  {
    date: "2024 — Present",
    tag: "MILESTONE",
    title: "250+ Algorithmic Problems Solved on LeetCode",
    detail: "Focused on Arrays, Two Pointers, Trees, Dynamic Programming, and Graph Traversals in C++.",
  },
  {
    date: "2024 — 2025",
    tag: "PROJECT",
    title: "Shipped Game Hub, Cinephiles Watch, Expense Manager & Tic Tech Toe",
    detail: "Built and deployed real-time Socket.io rooms, TMDB React discovery, MongoDB aggregation dashboards, and Dockerized PostgreSQL e-commerce.",
  },
  {
    date: "2023 — 2024",
    tag: "LEARNING",
    title: "Programming Foundations & Sololearn Certifications",
    detail: "Completed foundational tracks in C++, Python Core, JavaScript, and HTML5/CSS3.",
  },
];
