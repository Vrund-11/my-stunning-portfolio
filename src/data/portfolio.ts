export const profile = {
  name: "Vrund Upadhyay",
  firstName: "Vrund",
  role: "Backend Developer",
  tagline:
    "I design production-grade APIs, normalized PostgreSQL schemas, Redis caching layers and hardened auth systems.",
  location: "Ahmedabad, IN",
  email: "vrundupadhyay1103@gmail.com",
  phone: "99788 03941",
  linkedin: "https://www.linkedin.com/in/vrund-upadhyay",
  github: "https://github.com/Vrund-11",
  about:
    "Backend Developer with two active internships building production-grade systems from scratch. At Canovet: Node.js/Express 5/PostgreSQL/Redis backend with weighted matchmaking, Razorpay payments, and Redis sub-millisecond caching. At Hubbl: sole architect of an Express 5 backend with RBAC auth, an automated event scraper, and SHA-256 deduplication. Strong focus on schema design, API architecture, caching strategies, and security hardening.",
};

export const services = [
  {
    title: "API Architecture",
    description:
      "REST APIs on Node.js, Express 5 and Hono.js with MVC / Service / Repository layering.",
  },
  {
    title: "Database Design",
    description:
      "Normalized PostgreSQL schemas, Prisma ORM, atomic transactions and composite constraints.",
  },
  {
    title: "Caching & Real-time",
    description: "Redis sub-millisecond lookups, rate limiting and custom SSE pub/sub transports.",
  },
  {
    title: "Auth & Security",
    description:
      "JWT refresh rotation, RBAC, bcrypt + pepper, OTP flows and binary payload validation.",
  },
];

export const skillGroups = [
  {
    title: "Core Backend",
    items: [
      "Node.js",
      "Express.js v5",
      "Hono.js",
      "TypeScript",
      "REST API Design",
      "MVC / Service / Repository",
    ],
  },
  {
    title: "Databases",
    items: [
      "PostgreSQL",
      "Prisma ORM",
      "Atomic transactions",
      "Composite constraints",
      "MongoDB",
      "Redis",
      "Supabase",
    ],
  },
  {
    title: "Auth & Security",
    items: [
      "JWT refresh rotation",
      "Server-side revocation",
      "OTP systems",
      "RBAC",
      "bcryptjs (12 rounds + pepper)",
      "SHA-256 hashing",
      "Helmet",
      "CORS",
    ],
  },
  {
    title: "Payments & Storage",
    items: [
      "Razorpay orders & webhooks",
      "Payment state machines",
      "Cloudflare R2",
      "Magic byte validation",
    ],
  },
  {
    title: "Real-time & Jobs",
    items: ["SSE in-memory pub/sub", "node-cron scheduling", "Resend transactional email"],
  },
  {
    title: "Tools",
    items: ["Turborepo", "Prisma Studio", "Postman", "Git", "Render", "Vercel", "ts-node"],
  },
];

export const experiences = [
  {
    title: "Backend Developer Intern",
    company: "Canovet",
    period: "Jan 2026 – Present",
    location: "Ahmedabad, IN",
    accent: "primary" as const,
    points: [
      "Architecting a production-grade backend: Node.js, Express 5, TypeScript, PostgreSQL (Prisma ORM v7.5) — 5-package monorepo, 34 REST endpoints across 10 routing domains, MVC/Service/Repository architecture.",
      "Designed a 17-table normalized PostgreSQL schema: composite unique constraints, cascading deletes, dual relational associations on Booking, geospatial coordinates in 3 tables.",
      "Built a 4-stage partner matchmaking engine with Haversine geo-radius filter and weighted scoring (Distance×1 + ActiveBookings×2 + DailyCompletions×1); double-booking prevention via Prisma timestamp overlap queries.",
      "Implemented Redis caching for <1ms lookups: OTP SETEX (5-min TTL), SHA-256 JWT session hashing (vs 5–20ms PostgreSQL), dual-window rate limiter (1/min + 5/24h), fail-safe passthrough on Redis outage.",
      "Integrated Razorpay: order creation, webhook event capture (payment.captured), booking state machine (6+ transitions), partial/full refund logic with an 8-hour cancellation window.",
      "Engineered a platform-agnostic Axios client factory with silent refresh token rotation and Redis DEL session revocation — dual support for cookie-based web and keychain mobile auth.",
      "Built a multilingual regex complaint classifier (EN/HI/GU) + DistilBERT architecture ready for production; atomic rescheduling via prisma.$transaction. Mentoring 3 junior developers.",
    ],
  },
  {
    title: "Backend Lead Engineer",
    company: "Hubbl",
    period: "2025 – Present",
    location: "Remote",
    accent: "accent" as const,
    points: [
      "Sole architect of Hubbl's backend: Express 5 REST API (22 endpoints, 6 modular controllers) with PostgreSQL + Prisma ORM 7 on Supabase — MVC architecture with authGuard + roleGuard middleware chains.",
      "Built a 4-role RBAC system with salted + peppered bcryptjs (12 rounds), HTTP-only JWT cookies (sameSite: strict), isTemp flag for forced password reset on first login, and an auto-provisioning pipeline creating Speaker/Leader DB entities on admin approval.",
      "Engineered bi-directional speaker matchmaking REST endpoints with a PENDING→ACCEPTED/DECLINED state machine and automated transactional email dispatch via the Resend SDK.",
      "Built an automated Bevy platform event scraper: multi-source RSS/REST ingestion (GDG, Tableau, Databricks), 19-keyword Indian city filter, SHA-256 fingerprint deduplication (title|url|date) — scheduled via node-cron every 3 days with startup backfill.",
      "Designed an 11-table normalized PostgreSQL schema: polymorphic profile association (Enabler/Leader/Speaker → Profile via 1-to-1 FK cascade), community→event (1-to-many), and a multi-status application lifecycle (PENDING→UNDER_REVIEW→APPROVED/REJECTED).",
    ],
  },
  {
    title: "Co-Founder & Backend Developer",
    company: "EaseTech4 (Freelance Studio)",
    period: "Jun – Nov 2025",
    location: "Ahmedabad, IN",
    accent: "secondary" as const,
    points: [
      "Co-founded EaseTech4; built Node.js backends and React admin dashboards for real estate and gymnasium client websites — contact form pipelines and lead management deployed on Render + Vercel.",
      "Delivered 3 revenue-generating subscription Windows apps (.NET WebView UI + Gemini API) — coordinated UI delivery, build updates and release timelines. Managed 2 interns.",
    ],
  },
];

export const projects = [
  {
    name: "Postik Aahar",
    period: "2025 – 2026 · Personal Project",
    summary:
      "Multi-tenant SaaS restaurant OS: 3 Next.js 14 apps (customer PWA, staff/KDS dashboard, super-admin portal) plus a Hono.js backend API — Turborepo monorepo, 327 files, ~50K LOC, 172 REST endpoints across 13 modular controllers.",
    highlights: [
      "Lightweight SSE real-time transport engine (replacing Socket.io) for the live Kitchen Display System — custom in-memory pub/sub channel manager for sub-second order ticket streaming.",
      "Gemini 2.0 Flash via zero-SDK native REST fetch (responseMimeType: application/json) — fire-and-forget complaint analysis extracting sentiment, 8-domain categorization, multilingual translation, keywords and 4-tier urgency.",
      "Binary magic byte header validation (Buffer.slice: PNG 0x89504E47, JPEG 0xFFD8FF, WebP RIFF) before Cloudflare R2 uploads, blocking spoofed extension attacks at the API layer.",
      "28-table PostgreSQL schema, 15 custom enums, dual-token auth (JWT + DB-backed refresh across 3 session tables), Zod env validation, RBAC middleware and a centralized Hono error handler.",
    ],
    tags: ["Turborepo", "Hono.js", "Next.js 14", "PostgreSQL", "Prisma", "Gemini 2.0 Flash", "Cloudflare R2", "SSE", "TanStack Query", "Zustand"],
    link: null as string | null,
  },
  {
    name: "Coologs",
    period: "2025 – 2026 · Final Year Project",
    summary:
      "3-tier hybrid log classifier: Regex → BERT (all-MiniLM-L6-v2 + Logistic Regression, >0.5 confidence gate, 8 categories) → Gemini LLM fallback, with lazy model loading to prevent cold-start crashes on Render.",
    highlights: [
      "FastAPI backend paired with a Next.js TypeScript dashboard deployed to Vercel.",
      "Confidence-gated routing keeps cheap regex matches first and escalates only ambiguous logs to the LLM.",
    ],
    tags: ["Python", "FastAPI", "BERT", "scikit-learn", "Gemini API", "Next.js", "TypeScript"],
    link: "https://coologs.vercel.app",
  },
  {
    name: "Talk2Hire",
    period: "Aug – Nov 2025",
    summary:
      "Real-time AI interviewer platform: VAPI voice agents for live speech and Mistral LLM (OpenRouter) for dynamic role-specific question generation via structured prompt pipelines.",
    highlights: [
      "n8n multi-step automation for candidate evaluation and structured report generation.",
      "Supabase for auth and multi-turn conversation state.",
    ],
    tags: ["Next.js", "Supabase", "VAPI", "OpenRouter", "Mistral", "n8n"],
    link: null,
  },
];

export const education = [
  {
    title: "B.Tech — Artificial Intelligence & Machine Learning",
    org: "Silver Oak University, Ahmedabad",
    period: "2022 – 2026",
  },
  {
    title: "Job Ready Full-Stack Development Cohort",
    org: "Sheryians Coding School",
    period: "Sep 2025",
  },
];

export const stats = [
  { value: "228+", label: "REST endpoints shipped" },
  { value: "56", label: "Tables designed" },
  { value: "<1ms", label: "Redis cached lookups" },
  { value: "2", label: "Active internships" },
];
