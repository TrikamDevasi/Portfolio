# Portfolio Research & Architecture Report

**Subject:** Comprehensive Audit of `trikam-portfolio` & Reference Study of `emmabostian/developer-portfolios`  
**Prepared:** December 21, 2026  
**Target:** https://trikam-portfolio.vercel.app/  
**Author Scope:** Trikam Devasi — B.Tech Computer Science & Engineering Student, Full-Stack Developer

---

## 1. Existing Portfolio Audit

### 1.1 Architecture & Dependencies
- **Framework:** Next.js `14.2.35` (App Router) with React `18.3.1` and strict TypeScript (`"strict": true`).
- **Styling:** Tailwind CSS `3.4.17`, CSS custom properties in `src/index.css`, and self-hosted local variable WOFF2 fonts (`Inter`, `Inter Tight`, `Instrument Serif`, `JetBrains Mono`, `Sacramento`) via `next/font/local`.
- **Animation & UI:** `framer-motion` `^12.38.0`, `lucide-react` `^0.462.0`, `cmdk`, `sonner`, `@radix-ui/react-dialog`, `@radix-ui/react-tooltip`, `next-themes`.
- **Backend / API Routes:** `/api/health`, `/api/projects`, `/api/projects/[slug]`, and `/api/contact` (input validation + honeypot + IP rate limit + `@emailjs/browser`).
- **Testing:** Vitest (`portfolio.test.ts`, `routes.test.tsx`), Playwright (`@playwright/test`), ESLint 9.

### 1.2 Color System & Typography
- **Current Palette:** Espresso × Celadon × Sand with full `light` (`#F2ECE1` background, `#E8DDCA` sand surface, `#29231F` espresso text, `#4F5D40` olive/celadon primary) and `dark` (`#1D1916` background, `#27221E` surface, `#EFE7D8` sand text, `#A8B9A0` sage primary) support via `next-themes`.
- **Typography:** Strong base pairing (`Inter Tight` display, `Inter` body, `Instrument Serif` editorial accent, `JetBrains Mono` technical metadata), though `Sacramento` script font adds subtle visual noise where editorial serif suffices.

### 1.3 Key Audit Findings & Gaps vs. Target Spec
1. **Fragmented Homepage Discovery (`src/views/HomePage.tsx`):** Landing on `/` currently renders only `HeroSection`, `KineticMarquee`, and 6 directory link cards pointing to separate pages (`Projects`, `API Lab`, `Case Studies`, `Workspace`, `Decisions`, `About`). A recruiter scrolling `/` does **not** see `About`, `Featured Projects` with screenshots, `Skills`, `Development Journey`, `GitHub Activity`, or `Contact` directly on the main page.
2. **Primary Navbar Mismatch (`src/components/Navbar.tsx`):** Current top links are `Home`, `Projects`, `API Lab`, `Workspace`, `About`, `Contact` instead of the clearer recruiter-focused sequence: **`Home`, `About`, `Projects`, `Skills`, `Journey`, `Contact`** with active section/route indicators and smooth scrolling.
3. **Missing Verified Projects (`NaturePulse` & `SmartFieldSurvey`):** GitHub API verification of `@TrikamDevasi` (`47` public repos) confirmed:
   - `TrikamDevasi/HACKATHON--2-` is **NaturePulse** (AI-powered nature relationship & Green Watch platform built for ORGENHACKS 2026 with React 19, Vite 7, Tailwind CSS 4, Three.js, Supabase, Gemini API, Node/Express, MongoDB, Cloudinary).
   - `TrikamDevasi/react-native_assignment` (`master` branch) is **SmartFieldSurvey** (offline-capable Expo SDK `~54.0.0` + Expo Router `~6.0.24` + React Native `0.81.5` field survey app with `expo-camera`, `expo-location`, `expo-contacts`, `expo-clipboard`).
   - `TrikamDevasi/ReserveX` contains only the unmodified `create-next-app` starter template (`Edit page.tsx`) and must remain excluded.
   - `AgriHub` does not exist in any public `@TrikamDevasi` repository and must remain excluded.
4. **Skills Presentation (`src/components/SkillsSection.tsx`):** Shows 4 category cards with clickable highlights and residual `playClickSound` calls, but omits **C**, **React Native**, and clear distinction between **Strong Practical Experience**, **Comfortable Using**, and **Currently Learning** as requested. Also imports `src/lib/audio.ts` Web Audio synth effects across `SkillsSection.tsx`, `ContactSection.tsx`, and `NotebookMenu.tsx`.
5. **Motion & Utility Bloat:** Multiple decorative effects (`KineticMarquee` scrolling strips, synthetic Web Audio `playClickSound` triggers, hover `MagneticButton` shifts, `AnimatedCounter` animations) add distraction without helping usability.
6. **GitHub Activity (`src/components/GitHubStatsSection.tsx`):** Currently displays only summary text and two profile links rather than displaying real recent public repositories (`language`, `stars`, `updated` timestamps) fetched safely from GitHub API with neutral fallback.

---

## 2. Inspiration Repository Analysis (`developer-portfolios`)

Inspected `inspirations/developer-portfolios/README.md` (`2,146` listed developer portfolios) and `feed.json` (`2,145` structured entries).

### 2.1 Corpus Distribution (`feed.json`)
| Role / Category Keyword | Entries Matching |
|---|---:|
| Full-Stack / MERN | 632 |
| AI / ML / Data Science / GenAI | 309 |
| Frontend / React / Next.js / Vue | 187 |
| Backend / Systems / Node / Java / Rust / Go | 160 |
| DevOps / Cloud / SRE / Platform | 77 |
| UI/UX / Design / Creative | 69 |
| CS Student / Undergrad / B.Tech | 67 |
| Mobile / Flutter / React Native | 60 |
| Untagged entries | 858 |

*(Categories overlap when developers list multiple roles.)*

### 2.2 Shortlist of 30 Inspected References

Live browser inspection (`Playwright Chrome`, `1440×900`) tested **30** candidate portfolios filtered across CS undergraduates, full-stack engineers, and custom-domain developer portfolios: **24 were accessible (`HTTP 200`)** and **6 were inaccessible** (timeouts / `403`).

#### Accessible Reference Portfolios (24 Sites Inspected)

| # | Developer | URL | Role / Focus | Stack Hint | Observed Pattern Highlights |
|---|---|---|---|---|---|
| 1 | **Ayush Yadav** | https://ayush-yadav.com | Software / Data / ML | Custom | Warm cream paper (`rgb(251, 243, 231)`), editorial `Newsreader` serif, sticky numbered chapter nav (`¶ 01`), honest *"prototype, told honestly"* project labels, light/dark toggle |
| 2 | **Andriy Kozoriz** | https://kozoriz.com | Senior Fullstack Dev | Astro | Warm paper split-rail (`rgb(251, 245, 239)`), `Geist` sans, restrained 4-item nav (`About`, `Experience`, `Skills`, `Contact Me`), authentic portrait + crisp visual hierarchy |
| 3 | **Falak Gala** | https://falakgala.dev | AI & Next.js Engineer | Next.js | Crisp minimal high-contrast palette, `GeistSans`, concise nav (`projects`, `writing`, `about`, `contact`), writing + shipped product integration, theme toggle |
| 4 | **Luke Liukonen** | https://liukonen.dev | Senior Full Stack & Infra | Custom | Dark charcoal (`rgb(15, 16, 18)`), `IBM Plex Sans`, problem-first case studies (*"One Contract, Two Engines, Zero Risk"*), clean separation of case studies & OSS |
| 5 | **Ricky Serrano** | https://rickyserrano.dev | Next.js / Full Stack | Next.js | Neutral light sage-gray (`rgb(214, 216, 215)`), `Space Grotesk`, standard 6-link nav (`Home`, `About`, `Experience`, `Skills`, `Projects`, `Contact`), live GitHub activity, dark toggle |
| 6 | **Nikhila Koneru** | https://nikhilakoneru.com | CS Grad & Full-Stack | Next.js | Clean 6-link sticky nav, clear skill categorization (`Programming Languages`, `Frontend`, `Backend & Databases`), problem-solution cards, theme switch |
| 7 | **Aahana Surya** | https://aahana-surya.github.io | CS Undergrad (AI/Robotics) | Custom | `Inter Tight` typography, focused single-page scroll (`About`, `Projects`, `Reports`, `Experience`, `Skills`), clean technical readability |
| 8 | **Aakarsh Bibhaw** | https://aakarsh-devhq.vercel.app | CS Undergrad Full-Stack | Custom | Clear student engineering structure (`About`, `Experience`, `Projects`, `Skills`, `Certs`, `Contact`), dark theme toggle |
| 9 | **Aakash Gugilla** | https://aakashgugilla.is-a.dev | CS Undergrad Full-Stack | Next.js | Problem-driven heading (*"Projects that solve real problems"*), clear `Home`, `About`, `Projects`, `Skills`, `Contact` navigation |
| 10 | **Aarab Nishchal** | https://aarab.vercel.app | Engineering Student | Next.js | `Manrope` type, concise personal storytelling (*"A Little About Me"*, *"Things I Know"*, *"Things I've Built"*), prominent Resume link |
| 11 | **Anav Chand** | https://www.anav.dev | SE Student | Astro | High-speed minimalist Astro layout, `Geist Sans`, direct top projects + skills + experience scannability |
| 12 | **Asad Amad Sheikh** | https://asadamadsh.me | Full-Stack Engineer | Next.js | `Instrument Sans`, *"Five products. Honest labels."* honesty pattern, backend/API clarity |
| 13 | **Devanshu Chicholikar** | https://devanshuchicholikar.com | Full-Stack & AI Engineer | Next.js | Ultraminimal 4-item header (`About`, `Projects`, `Resume`, `Writing`), `Geist`, crisp vertical rhythm |
| 14 | **Guillermo Navarro** | https://gnavarro.dev | Full Stack Software Eng | Custom | *"Selected work"* + *"Behind the products"* storytelling structure explaining engineering rationale |
| 15 | **Ignazio Crocchiolo** | https://grithat.dev | CS Student (C/C++) | Astro | `Space Grotesk`, numbered nav (`01 Work`, `02 Lab`, `03 About`), crisp systems project presentation |
| 16 | **Jithin Vijayan** | https://jithin.dev | Lead Full Stack | Next.js | Standard 6-link nav (`HOME`, `ABOUT`, `SKILLS`, `EXPERIENCE`, `PROJECTS`, `CONTACT`), `Sora` font, theme toggle |
| 17 | **Kaushal Satam** | https://kaushal.dev | Full Stack Developer | Next.js | Deep warm espresso dark background (`rgb(22, 14, 15)`), `Mona Sans`, restrained single headline (*"Thinking in systems. Building with code."*), clean CTAs |
| 18 | **Matheus Manuel** | https://matheusmanuel.com | Full Stack Developer | Next.js | Explicit Frontend / Backend / Infra stack separation, CV button directly in header |
| 19 | **Mufida Andi** | https://heymufi.com | Full Stack Developer | Next.js | `DM Sans`, clear `{ Frontend }` / `{ Backend }` categorized skills with dark/light mode |
| 20 | **Satish Jhanwer** | https://satishjhanwer.dev | Frontend Architect | Custom | Dual theme, compact section navigation (`about`, `skills`, `projects`, `credentials`, `contact`) |
| 21 | **Shawn Osborne** | https://shawnosborne.dev | Full Stack Developer | Custom | Simple, readable education + contact structure free of flashy gimmicks |
| 22 | **Yagyaraj Lodhi** | https://yagyaraj.com | Full Stack AI Dev | Next.js | Clean white editorial canvas (`Geist`), minimal footer attribution, dark toggle |
| 23 | **Carlos Gutierrez** | https://cargdev.io | Senior Full Stack | Custom | Client-rendered canvas (`Lato` typography; relies heavily on JS hydration for headings) |
| 24 | **Varun Ragunathan** | https://varunr.dev | Staff Software Engineer | Custom | Editorial dark/light (`Outfit`), app-style header bar |

#### Inaccessible References (6 Sites — Not Inspected Beyond HTTP/Timeout)

| # | Developer | URL | Failure Observed |
|---|---|---|---|
| 1 | **Aaweł Szostak** | https://pawelszostak.vercel.app | `Timeout 9000ms exceeded` |
| 2 | **Aahana Bobade** | https://aahanabobade.com | `Timeout 9000ms exceeded` |
| 3 | **Abhinav Jaiswal** | https://iabhinav.me | `Timeout 9000ms exceeded` |
| 4 | **Akli Massinissa Sadek** | https://sadoukas.com | `Timeout 9000ms exceeded` |
| 5 | **Prakash Jha** | https://prakashjha.com | `HTTP 403` |
| 6 | **Swarnava Dutta** | https://swarnava.dev | `Timeout 9000ms exceeded` |

*(Plus `falakgala.dev` and `liukonen.dev` succeeded under `domcontentloaded` HTML/DOM extraction but timed out waiting for full `networkidle` on subsequent screenshot capture.)*

---

## 3. Repeating High-Signal Patterns & Anti-Patterns

### Patterns to Adopt
1. **Single-Scroll Recruiter Readiness (`/`):** Top portfolios let recruiters scan **Hero → About → Featured Projects → Skills → Journey/Experience → GitHub → Contact** without hunting through hidden menus.
2. **Restrained 5–6 Item Sticky Header (`Home`, `About`, `Projects`, `Skills`, `Journey`, `Contact`):** Every strong student and full-stack reference keeps navigation predictable, sticky, and keyboard-accessible, with clear active-state indicators.
3. **Editorial Dual-Theme Palette & Generous Whitespace (`ayush-yadav.com`, `kozoriz.com`, `kaushal.dev`):** Warm off-white cream (`#F2ECE1`) + deep espresso (`#1D1916` / `#29231F`) + subtle sage/celadon accents stand apart cleanly from neon cyberpunk templates.
4. **Honest Project Labeling & Architecture Explanations (`asadamadsh.me`, `ayush-yadav.com`, `liukonen.dev`):** Explain *Problem → Solution → Architecture → Engineering Decisions → Challenges → Status* honestly—distinguishing live production builds (`PriceIQ`, `Ryyvora AI`, `AgentTrio`, `Kanso Market`), active prototypes (`NaturePulse`, `SmartFieldSurvey`), and local/paused servers (`Chess Online Multiplayer`, `Cinephiles Watch`).
5. **Qualitative Skill Grouping Without Percentages (`nikhilakoneru.com`, `heymufi.com`):** Group technologies clearly by architectural role (`Frontend`, `Backend & Real-Time`, `Databases & Tools`, `Languages`) plus honest readiness tiers (`Strong Practical Experience`, `Comfortable Using`, `Currently Learning`).

### Features to Avoid
1. **Forced Multi-Page Routing Fragmentation for Core Info:** Hiding `About`, `Projects`, `Skills`, `Journey`, and `Contact` behind separate routes/directory cards increases bounce risk for busy recruiters.
2. **Skill Percentage Bars or Unbacked Metrics:** Arbitrary `%` bars undermine engineering credibility.
3. **Audio Effects, Magnetic Jitter, & Infinite Marquees:** `playClickSound` Web Audio clicks and repeating ticker/marquee strips distract from reading and hurt perceived professionalism.
4. **Overlapping Nav Utilities:** Extra buttons like redundant command triggers (`Ctrl+K`), mode-switch banners, and duplicate chapter directories crowd laptop headers (`1024px–1280px`).

---

## 4. Verified Project Lineup & Honest Case Study Plan

| Project | Repo / Verification | Live URL | Honest Status |
|---|---|---|---|
| **PriceIQ** | `TrikamDevasi/tic_tech_toe-ecommerce-website-` (`200`) | https://tic-tech-toe-ecommerce-website.vercel.app/ | Live on Vercel (`priceiq.jpg` screenshot) |
| **Ryyvora AI** | `TrikamDevasi/RyyvoraAi` (`200`) | https://ryyvora-ai.vercel.app/ | Live on Vercel (`ryyvora-ai.jpg` screenshot) |
| **AgentTrio** | `TrikamDevasi/AgentTrio` (`200`) | https://agenttrio.vercel.app/ | Live on Vercel (`agenttrio.jpg` screenshot) |
| **NaturePulse** | `TrikamDevasi/HACKATHON--2-` (`200`, React 19 + Vite + Supabase + Gemini + Express + MongoDB) | None (source verified; deploy TBD) | Hackathon Prototype (ORGENHACKS 2026) |
| **SmartFieldSurvey** | `TrikamDevasi/react-native_assignment` (`master`, Expo `~54` + React Native `0.81.5`) | None (mobile Expo Go project) | Mobile App · Source Verified |
| **Cinephiles Watch** | `TrikamDevasi/cinephiles-watch-react.js-` (`200`, Next.js 14 + MongoDB + NextAuth + Upstash) | None (demo unavailable) | Full-Stack App · Source Verified |
| **Kanso Market** | `TrikamDevasi/e-commerce-nextJs-` (`200`, Next.js + MongoDB + `jose` + Zod) | https://e-commerce-theta-one-51.vercel.app/ | Live on Vercel (`kanso-market.jpg` screenshot) |
| **Chess Online Multiplayer** | `TrikamDevasi/chess-multiplayer` (`200`, Node + Express + Socket.io + `chess.js`) | None (local Node server) | Real-Time Server · Source Verified |

**Explicitly Excluded:**
- **ReserveX:** Verified `create-next-app` starter boilerplate (`src/app/page.tsx` untouched) — excluded.
- **AgriHub:** No repository exists under `@TrikamDevasi` — excluded.

---

## 5. Proposed Information Architecture & Design System

### 5.1 Primary Single-Scroll Landing (`/` -> `#hero`, `#about`, `#projects`, `#skills`, `#journey`, `#github`, `#contact`)
- **Sticky Navigation (`Navbar.tsx`):** `Home`, `About`, `Projects`, `Skills`, `Journey`, `Contact` + Theme Toggle (`next-themes`) + Resume CTA.
  - Smooth scroll across sections on `/` via `/#section` links, active section highlight via `IntersectionObserver` on `/`, seamless navigation back to `/#section` from deep-dive sub-pages, and accessible mobile menu drawer (replacing bottom-dock clutter that obscures mobile content).
- **Sub-Pages Preserved:** `/projects`, `/about`, `/skills`, `/contact`, `/api-lab`, `/incidents`, `/workspace`, `/decisions`, `/hackathons`, `/certifications`, `/github`, `/recruiter`, `/figma`, `/achievements` remain intact and accessible via project/secondary links and Footer without cluttering the primary navbar.

### 5.2 Visual Design System (Espresso × Celadon × Sand)
- Preserve all semantic tokens (`--background`, `--surface`, `--surface-elevated`, `--foreground`, `--muted-foreground`, `--primary`, `--border`, `--shadow-hard-sm`) with WCAG AA contrast across Light and Dark themes.
- Retire unnecessary `playClickSound` calls, remove repetitive `KineticMarquee` strips from `/` and mobile bottom floating dock overlap, tighten typography (`Inter Tight`, `Inter`, `Instrument Serif`, `JetBrains Mono`), and standardize editorial card framing across Hero, About, Projects, Skills, Journey, GitHub, and Contact.

### 5.3 Implementation Priorities
1. **Priority 1 (IA & Navigation):** Rebuild sticky `Navbar.tsx` with `Home`, `About`, `Projects`, `Skills`, `Journey`, `Contact` + `IntersectionObserver` active state + accessible mobile drawer; replace blocking `MobileDock` so mobile viewports have zero covered CTAs.
2. **Priority 2 (Unified Homepage Experience):** Upgrade `HomePage.tsx` to present `Hero → About → Featured Projects → Skills → Development Journey → GitHub Activity → Contact` seamlessly.
3. **Priority 3 (Verified Content & Skills):** Add `NaturePulse` and `SmartFieldSurvey` (with full Problem, Solution, Architecture, Features, Challenges, What I Learned fields) to `VERIFIED_PROJECTS`; differentiate Skills into *Strong Practical Experience*, *Comfortable Using*, and *Currently Learning* covering `C`, `C++`, `JavaScript`, `TypeScript`, `HTML`, `CSS`, `React`, `Next.js`, `React Native`, `Node.js`, `Express.js`, `MongoDB`, `PostgreSQL`, `Git`, `GitHub`, `VS Code`, `Figma`, `Postman`.
4. **Priority 4 (Real GitHub Repo Activity & Clean Motion):** Upgrade `GitHubStatsSection.tsx` to render live public repositories from GitHub REST API with graceful fallback; remove distracting marquee/audio clutter while respecting `prefers-reduced-motion`.
5. **Priority 5 (QA Across All Required Viewports):** Validate `360px`, `390px`, `768px`, `1024px`, `1440px`, `1920px` + TypeScript + ESLint + Vitest + production Next.js build + contact validation + accessibility/SEO metadata, then write `IMPLEMENTATION_REPORT.md`.
