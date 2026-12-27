export type ProjectCategory =
  | "Backend & AI"
  | "Full-Stack"
  | "Distributed & Systems"
  | "QA & Testing";

export type ProjectStatus = "Completed" | "In Progress" | "Experimental";

export interface ProjectItem {
  id: string;
  title: string;
  shortDesc: string;
  problem: string;
  features: string[];
  technologies: string[];
  role: string;
  projectType: "Personal" | "Academic Group";
  status: ProjectStatus;
  statusDetail: string;
  category: ProjectCategory;
  featured: boolean;
  repoUrl: string;
  secondaryRepoUrl?: { label: string; url: string };
  liveUrl?: string;
  image: string;
  imageAlt: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "ai-job-interview-simulator",
    title: "AI Job Interview Simulator",
    shortDesc:
      "Personalized mock interview platform built from candidate CVs, GitHub profiles, portfolio pages, and target job descriptions.",
    problem:
      "Generic interview prep tools ignore a candidate's real repositories and CV details, making practice questions feel disconnected from actual job requirements.",
    features: [
      "Resume upload (PDF/DOCX/TXT) with AI-assisted extraction and user-approved profile updates",
      "SSRF-hardened GitHub & portfolio fetching with explainable job-to-candidate matching",
      "Text-based AI mock interviews with adaptive follow-up questions, scoring, and evaluation reports",
      "JWT + HttpOnly refresh cookie auth, rate limiting, and optional OpenAI-compatible AI provider",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "Alembic",
      "PostgreSQL",
      "React",
      "TypeScript",
      "Vite",
      "Docker Compose",
      "pytest",
    ],
    role: "Sole Developer (Phases 1–7 implemented; voice, RAG/memory, S3, Redis, and email delivery remain planned)",
    projectType: "Personal",
    status: "In Progress",
    statusDetail: "Phases 1–7 Implemented",
    category: "Backend & AI",
    featured: true,
    repoUrl: "https://github.com/PraveenSanjaya/AI_Job_Interview_Simulator",
    image: "/images/projects/interview-sim.svg",
    imageAlt: "AI Job Interview Simulator architecture and interview matching overview",
  },
  {
    id: "ai-srs-generator-memory",
    title: "AI SRS Generator with Memory",
    shortDesc:
      "Converts messy transcripts and notes into traceable 16-section Software Requirements Specifications with conflict detection and decision memory.",
    problem:
      "Requirements gathered across scattered meetings often contradict earlier decisions and lose traceability back to the original stakeholder text.",
    features: [
      "Extracts categorized requirements (FR/NFR/IR/DR/CON) with source evidence quotes and revision history",
      "Detects requirement contradictions and duplicates against approved project decisions",
      "Versioned decision memory with pgvector semantic + keyword retrieval and DOCX/PDF export",
      "Deterministic mock AI/GitHub modes by default; prepared Azure Container Apps Bicep IaC",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Celery",
      "Redis",
      "React",
      "TypeScript",
      "Docker Compose",
      "Azure Bicep",
      "pytest",
      "Playwright",
    ],
    role: "Sole Developer (Full-stack architecture, retrieval pipeline, tests, and prepared Bicep templates)",
    projectType: "Personal",
    status: "Completed",
    statusDetail: "Mock AI / Bicep IaC",
    category: "Backend & AI",
    featured: true,
    repoUrl: "https://github.com/PraveenSanjaya/AI_SRS_Generator_with_Memory",
    image: "/images/projects/srs-memory.svg",
    imageAlt: "AI SRS Generator with Memory conflict detection and retrieval workflow diagram",
  },
  {
    id: "cinnamon-bistro",
    title: "Cinnamon Bistro – Smart Restaurant System & QA Pipeline",
    shortDesc:
      "Distributed restaurant reservation, ordering, kitchen workflow, and billing microservices paired with a decoupled 8-job GitHub Actions QA pipeline.",
    problem:
      "Validating distributed ASP.NET Core microservices and a React frontend reliably without flaky shared-database test runs or intrusive test code.",
    features: [
      "4-microservice CSP design (Identity, Reservation, Order, Billing & Report) with MySQL 8 and Apache Kafka",
      "204 standalone xUnit + Moq unit tests isolating repository and Kafka publisher dependencies",
      "Unified 8-job GitHub Actions workflow running ESLint gates, xUnit, Playwright E2E, live MySQL tests, and k6 load tests",
      "Dual-source Coverlet coverage reporting and downloadable CI artifact bundles",
    ],
    technologies: [
      "C# (.NET 10)",
      "ASP.NET Core Web API",
      "ADO.NET",
      "MySQL 8",
      "Apache Kafka",
      "React 19",
      "xUnit",
      "Moq",
      "Playwright",
      "k6",
      "Docker",
      "GitHub Actions",
    ],
    role: "Unit Testing & Mocking Lead (Area 3 in SE3112: authored 204 standalone xUnit + Moq tests; collaborated on SE3022 microservices)",
    projectType: "Academic Group",
    status: "Completed",
    statusDetail: "CI Verified (8-Job Pipeline)",
    category: "QA & Testing",
    featured: true,
    repoUrl: "https://github.com/Smart-Restaurant-Management-System1/Cinnamon-Bistro-SE3112-Test-Automation",
    secondaryRepoUrl: {
      label: "CSP Repo Fork",
      url: "https://github.com/PraveenSanjaya/Smart-Restaurant-Management-System",
    },
    image: "/images/projects/cinnamon-bistro.svg",
    imageAlt: "Cinnamon Bistro 8-job GitHub Actions CI and microservice test architecture",
  },
  {
    id: "distributed-file-storage",
    title: "Distributed File Storage System",
    shortDesc:
      "Multi-node Go + React distributed storage cluster implementing Raft consensus, primary-backup replication, time sync, and fault tolerance.",
    problem:
      "Single-node file servers become single points of failure and cannot preserve consistency or detect corrupted files across node crashes.",
    features: [
      "Raft leader election and automatic failover with heartbeat failure detection (kill/heal node simulation)",
      "Primary-backup file replication and Write-Ahead Logging (WAL)",
      "Berkeley/Cristian time synchronization across cluster nodes",
      "SHA-256 checksum integrity verification and React cluster monitoring dashboard",
    ],
    technologies: [
      "Go",
      "React 18",
      "HTTP/REST",
      "Raft Consensus",
      "WAL",
      "SHA-256",
    ],
    role: "Group Member (SE2062 Distributed Systems Group 3 project)",
    projectType: "Academic Group",
    status: "Completed",
    statusDetail: "SE2062",
    category: "Distributed & Systems",
    featured: true,
    repoUrl: "https://github.com/WattBhanu/DistributedFileStorage_Group3",
    image: "/images/projects/distributed-fs.svg",
    imageAlt: "Distributed File Storage cluster topology with Raft leader and backup nodes",
  },
  {
    id: "ai-study-detective",
    title: "AI Study Detective – Focus Tracking & Study Planning Studio",
    shortDesc:
      "Privacy-first focus tracking, Pomodoro study-break automation, and analytics studio with local browser MediaPipe presence verification.",
    problem:
      "Online study trackers often upload webcam feeds or rely on client-side timers that lose accuracy across refreshes and tabs.",
    features: [
      "100% in-browser MediaPipe face/body/pitch verification — zero video frames uploaded to the server",
      "Event-sourced FastAPI session reducer validating state transitions, multi-tab leases, and automatic 40m/10m study-break cycles",
      "Smart Pomodoro schedule generator, analytics charts, and CSV/JSON exports",
      "Optional Google Calendar OAuth sync via Celery + Redis and OpenTelemetry hooks",
    ],
    technologies: [
      "FastAPI",
      "Python",
      "SQLAlchemy",
      "Alembic",
      "PostgreSQL",
      "SQLite",
      "Celery",
      "Redis",
      "React 19",
      "TypeScript",
      "MediaPipe",
      "pytest",
      "Vitest",
    ],
    role: "Sole Developer (Full-stack architecture, event-sourced reducer, MediaPipe loop, and tests)",
    projectType: "Personal",
    status: "Completed",
    statusDetail: "Full-Stack",
    category: "Full-Stack",
    featured: true,
    repoUrl: "https://github.com/PraveenSanjaya/self-study-delective-AI",
    image: "/images/projects/study-detective.svg",
    imageAlt: "AI Study Detective local MediaPipe verification and event-sourced timer state machine",
  },
  {
    id: "ai-healthcare-platform",
    title: "AI Healthcare Platform (ClinicAssist)",
    shortDesc:
      "Vetted AI prompt-template workspace for medical centers with live & server-side PHI safeguards, human review gating, and audit logs.",
    problem:
      "Medical clinic staff using general AI tools risk pasting patient personally identifiable/health data (PHI) or publishing unreviewed drafts.",
    features: [
      "24 vetted templates across 6 clinic categories with versioned admin template editor",
      "Browser + authoritative server PHI detection (NIC, phone, email, DOB, addresses) blocking generation until redacted",
      "Human-in-the-loop review checkbox gating export/copy (Markdown, DOCX, PDF) and append-only audit logs",
      "400+ Vitest unit tests, Playwright E2E + axe-core accessibility tests, Docker, and GitHub Actions CI",
    ],
    technologies: [
      "Next.js 16",
      "TypeScript",
      "React 19",
      "Tailwind CSS 4",
      "Auth.js v5",
      "Prisma 7",
      "PostgreSQL 16",
      "Recharts",
      "Vitest",
      "Playwright",
      "Docker",
      "GitHub Actions",
    ],
    role: "Sole Developer (Full-stack implementation, PHI safety layer, RBAC, and test suites)",
    projectType: "Personal",
    status: "Completed",
    statusDetail: "Local & Docker CI",
    category: "Full-Stack",
    featured: true,
    repoUrl: "https://github.com/PraveenSanjaya/AI-Healthcare-Platform",
    image: "/images/projects/healthcare-platform.svg",
    imageAlt: "ClinicAssist PHI safeguard pipeline and RBAC template workflow",
  },
  {
    id: "ai-education-platform",
    title: "AI Education Platform – English for Sinhala",
    shortDesc:
      "Adaptive English vocabulary and grammar learning web app tailored for Sinhala-speaking learners with cached translation lookup.",
    problem:
      "Sinhala-speaking learners often lack adaptive vocabulary spaced-review tools and bilingual grammar explanations in one accessible app.",
    features: [
      "Auto-translated English-to-Sinhala word lookup using a local dictionary plus cached Google Cloud Translation fallback",
      "4 vocabulary test modes (EN→SI, SI→EN, Spelling, Mistakes review) weighted by word mastery strength",
      "9-lesson unlockable grammar path with Sinhala notes, Easy/Hard challenge modes, and daily streak tracking",
      "Verified with Vitest, Jest + mongodb-memory-server, and Playwright tests; Render blueprint ready",
    ],
    technologies: [
      "React 18",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Zod",
      "JWT",
      "Google Cloud Translation API",
      "Vitest",
      "Jest",
      "Playwright",
    ],
    role: "Sole Developer (MERN full-stack architecture, adaptive rules, bilingual UI, and tests)",
    projectType: "Personal",
    status: "Completed",
    statusDetail: "Render Configured",
    category: "Full-Stack",
    featured: true,
    repoUrl: "https://github.com/PraveenSanjaya/ai-education-platform",
    image: "/images/projects/ai-education-dashboard.png",
    imageAlt: "AI Education Platform dark theme learner dashboard screenshot",
  },
  {
    id: "ai-powered-tech-pm",
    title: "AI-Powered Tech Project Manager",
    shortDesc:
      "Technical project manager assistant combining deterministic sprint risk rules, evidence-backed summaries, and human-approved actions.",
    problem:
      "Engineering leads spend hours cross-checking sprint boards and PRs for blockers while needing strict approval before external actions fire.",
    features: [
      "Deterministic risk rule engine with confidence labels and evidence links",
      "Multi-role assistant workflow (coordinator → collector → analyst → writer → planner) with citation checks",
      "Immutable-hash action approval state machine, Argon2/HttpOnly sessions, CSRF protection, and workspace RBAC",
      "Stage 1 end-to-end demo mode with Docker Compose (live Jira/GitHub/Slack connectors not yet implemented)",
    ],
    technologies: [
      "Python 3.13",
      "FastAPI",
      "SQLAlchemy",
      "Alembic",
      "Celery",
      "PostgreSQL 16",
      "Redis 7",
      "Next.js",
      "TypeScript",
      "TanStack Query",
      "Recharts",
      "Docker Compose",
    ],
    role: "Sole Developer (Stage 1 architecture, risk engine, approval workflow, and Next.js frontend)",
    projectType: "Personal",
    status: "In Progress",
    statusDetail: "Stage 1 Working Demo",
    category: "Backend & AI",
    featured: true,
    repoUrl: "https://github.com/PraveenSanjaya/AI-Powered-Tech-PM",
    image: "/images/projects/tech-pm.svg",
    imageAlt: "AI-Powered Tech PM sprint risk analysis and approval state machine",
  },
  {
    id: "thalahena-library",
    title: "Thalahena Public Library Management System",
    shortDesc:
      "Spring Boot & React library operations system with JWT auth, Email OTP password reset, circulation fines, and PayHere verification.",
    problem:
      "Replacing manual book circulation, member tracking, and overdue fine calculation for a public library with role-based digital workflows.",
    features: [
      "JWT authentication with Email OTP password reset and 3-tier RBAC (Admin, Staff, Member)",
      "Book catalog CRUD with cover uploads, issue/return circulation, and automated late-fine calculation",
      "PayHere payment signature verification service and Chart.js operational dashboards",
      "JUnit 5, Mockito, MockMvc controller/service tests, and Selenium browser tests",
    ],
    technologies: [
      "Java 17",
      "Spring Boot 3.2",
      "Spring Security",
      "Spring Data JPA",
      "MySQL",
      "JWT",
      "PayHere",
      "React 18",
      "Chart.js",
      "JUnit 5",
      "Mockito",
      "MockMvc",
      "Selenium",
      "Maven",
    ],
    role: "Group Member (Backend & Full-Stack development, JWT/OTP flows, and automated test suites)",
    projectType: "Academic Group",
    status: "Completed",
    statusDetail: "Spring Boot 3",
    category: "Full-Stack",
    featured: true,
    repoUrl: "https://github.com/PraveenSanjaya/Thalahena-Public-Library-Management-System",
    image: "/images/projects/thalahena-library-hero.png",
    imageAlt: "Thalahena Public Library Management System interface preview",
  },
  {
    id: "lumberyard-management",
    title: "Lumberyard Management System – Wood Moon Enterprises",
    shortDesc:
      "Enterprise inventory, multi-stage timber production, chemical treatment, worker attendance/payroll, and P&L platform.",
    problem:
      "Digitizing raw log/timber inventory deductions, chemical treatment tracking, labor payroll, and financial reporting for a lumberyard business.",
    features: [
      "Automatic stock deduction & cancellation refunds across timber, logs, and treatment chemicals",
      "Multi-stage production pipeline (Started → Sawing → Planing → Assembly → Finished)",
      "Worker attendance tracking, automated salary calculation, P&L statements, and 4-role RBAC",
      "Spring Boot 4 + Hibernate backend configured for MySQL / TiDB Cloud, Render, and Netlify",
    ],
    technologies: [
      "Java 21",
      "Spring Boot 4",
      "Spring Security",
      "Spring Data JPA",
      "Hibernate",
      "MySQL",
      "TiDB Cloud",
      "React 19",
      "Tailwind CSS",
      "Jest",
      "Maven",
    ],
    role: "Group Member (4-member team — backend & full-stack module development)",
    projectType: "Academic Group",
    status: "Completed",
    statusDetail: "Spring Boot 4",
    category: "Full-Stack",
    featured: true,
    repoUrl: "https://github.com/WattBhanu/LumberyardManagement",
    image: "/images/projects/lumberyard.svg",
    imageAlt: "Lumberyard Management System 4-role RBAC and layered Spring Boot architecture",
  },
  {
    id: "facility-breach",
    title: "Facility Breach – Interactive 3D Tactical Shooting Game",
    shortDesc:
      "Joint Graphics & Visualization (SE3032) and Intelligent Systems (SE3062) 3D Unity 6 game with custom Blender models and tactical AI agents.",
    problem:
      "Integrating procedural indoor facility generation, physics interactions, and coordinated sensory enemy AI inside a 3D tactical environment.",
    features: [
      "Procedural facility & NavMesh generation, interactive doors, pushable barricades, and klaxon alert sequences",
      "Custom Blender (.blend/.fbx) weapon and enemy assets with Finite State Machine visual state cues",
      "4 distinct AI agent roles: Cover Defender, Patrol Guard, Sound Hunter, and Flanker",
    ],
    technologies: [
      "Unity 6 (6000.6.2f1)",
      "C#",
      "Blender",
      "NavMesh",
      "Finite State Machines",
    ],
    role: "Part 3 Core Developer (core gameplay loop, weapon mechanics, ballistics, damage system) & proposed Sound Hunter IS agent",
    projectType: "Academic Group",
    status: "In Progress",
    statusDetail: "Active Development (SE3032 / SE3062)",
    category: "Distributed & Systems",
    featured: false,
    repoUrl: "https://github.com/Kunchana-Wijesinghe/Interactive-3D-Shooting-Game-GV-IS",
    image: "/images/projects/facility-breach.svg",
    imageAlt: "Facility Breach 3D tactical systems and AI agent architecture",
  },
];
